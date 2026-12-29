/**
 * When two drafts from the same engine run are open at once, publishing the first one makes the
 * second conflict with main in the engine's bookkeeping files (both append to history.json, both
 * rewrite topic-candidates.json, both add to sitemap.xml). Those conflicts have an obvious answer,
 * so the hub resolves them itself: it writes a merge commit (head + main) onto the draft branch,
 * through the Git Data API, and then the squash-merge goes through.
 *
 * Files both sides changed that are not bookkeeping (an article, a backlink in an older article)
 * are left alone: the publish stops and names them.
 */
import { getFile, gh, type PullFile, type PullRequest } from './github';

const HISTORY = 'content-engine/data/history.json';
const CANDIDATES = 'content-engine/data/topic-candidates.json';
const SITEMAP = 'sitemap.xml';
export const BOOKKEEPING = [HISTORY, CANDIDATES, SITEMAP];

type HistoryEntry = { titleEn: string; [key: string]: unknown };

/**
 * Main's entries in main's order (each topped up with keys only the draft has), then the
 * draft's new entries. Statuses don't matter much: the engine re-syncs them from the PRs.
 */
export function mergeHistory(main: HistoryEntry[], head: HistoryEntry[]): HistoryEntry[] {
  const out = main.map((m) => {
    const h = head.find((x) => x.titleEn === m.titleEn);
    const merged: HistoryEntry = { ...m };
    if (h) for (const k of Object.keys(h)) if (!(k in merged)) merged[k] = h[k];
    return merged;
  });
  for (const h of head) if (!out.some((o) => o.titleEn === h.titleEn)) out.push(h);
  return out;
}

const URL_RE = /[ \t]*<url>[\s\S]*?<\/url>\n?/g;
const locOf = (block: string) => block.match(/<loc>([^<]*)<\/loc>/)?.[1] ?? '';

function urlBlocks(xml: string): Map<string, string> {
  return new Map((xml.match(URL_RE) ?? []).map((b) => [locOf(b), b]));
}

/**
 * Three-way merge of sitemap <url> entries, keyed by <loc>: main's entries in main's order,
 * with the draft's version wherever the draft changed an entry, then the draft's new entries
 * (unless main removed them).
 */
export function mergeSitemap(base: string, main: string, head: string): string {
  const b = urlBlocks(base);
  const h = urlBlocks(head);
  const m = urlBlocks(main);
  const blocks: string[] = [];
  for (const [loc, block] of m) {
    const hb = h.get(loc);
    blocks.push(hb !== undefined && hb !== b.get(loc) ? hb : block);
  }
  for (const [loc, block] of h) if (!m.has(loc) && !b.has(loc)) blocks.push(block);

  const first = main.search(URL_RE);
  const tail = main.lastIndexOf('</url>');
  if (first < 0 || tail < 0) return head; // main has no entries to keep: nothing to merge into
  const prefix = main.slice(0, first);
  const suffix = main.slice(main.indexOf('\n', tail) + 1);
  return prefix + blocks.map((x) => (x.endsWith('\n') ? x : `${x}\n`)).join('') + suffix;
}

export class UnresolvableConflict extends Error {
  constructor(public files: string[]) {
    super(`Begge sider har ændret: ${files.join(', ')}`);
  }
}

interface Compare {
  merge_base_commit: { sha: string };
  files?: { filename: string; previous_filename?: string }[];
}

const refPath = (ref: string) => ref.split('/').map(encodeURIComponent).join('/');

type TreeEntry = { path: string; mode: '100644'; type: 'blob'; sha?: string | null; content?: string };

/**
 * Bring the draft branch up to date with its base by writing a merge commit onto it.
 * Returns false when the branch already contains everything on the base.
 */
export async function catchUpWithBase(pr: PullRequest, prFiles: PullFile[]): Promise<boolean> {
  const mainSha = (await gh<{ object: { sha: string } }>(`/git/ref/heads/${refPath(pr.base.ref)}`)).object.sha;
  const mergeBase = (await gh<Compare>(`/compare/${mainSha}...${pr.head.sha}`)).merge_base_commit.sha;
  if (mergeBase === mainSha) return false;

  const mainCmp = await gh<Compare>(`/compare/${mergeBase}...${mainSha}`);
  const onMain = new Set((mainCmp.files ?? []).flatMap((f) => [f.filename, f.previous_filename ?? '']).filter(Boolean));
  const both = prFiles.filter((f) => onMain.has(f.filename) || (f.previous_filename && onMain.has(f.previous_filename)));

  const stuck = both.filter((f) => !BOOKKEEPING.includes(f.filename) || f.status !== 'modified').map((f) => f.filename);
  if (stuck.length) throw new UnresolvableConflict(stuck);

  const tree: TreeEntry[] = [];
  for (const f of prFiles) {
    if (both.includes(f)) continue;
    if (f.previous_filename) tree.push({ path: f.previous_filename, mode: '100644', type: 'blob', sha: null });
    tree.push({ path: f.filename, mode: '100644', type: 'blob', sha: f.status === 'removed' ? null : f.sha });
  }
  for (const f of both) {
    const [main, head] = await Promise.all([getFile(f.filename, mainSha), getFile(f.filename, pr.head.sha)]);
    let content: string;
    if (f.filename === HISTORY) {
      content = `${JSON.stringify(mergeHistory(JSON.parse(main.text), JSON.parse(head.text)), null, 2)}\n`;
    } else if (f.filename === CANDIDATES) {
      content = main.text; // a snapshot of the latest topic scan: main's is as good as the draft's
    } else {
      const base = await getFile(f.filename, mergeBase);
      content = mergeSitemap(base.text, main.text, head.text);
    }
    tree.push({ path: f.filename, mode: '100644', type: 'blob', content });
  }

  const mainTree = (await gh<{ tree: { sha: string } }>(`/git/commits/${mainSha}`)).tree.sha;
  const newTree = await gh<{ sha: string }>('/git/trees', { method: 'POST', json: { base_tree: mainTree, tree } });
  const commit = await gh<{ sha: string }>('/git/commits', {
    method: 'POST',
    json: { message: `Merge ${pr.base.ref} into ${pr.head.ref} (review hub)`, tree: newTree.sha, parents: [pr.head.sha, mainSha] },
  });
  await gh(`/git/refs/heads/${refPath(pr.head.ref)}`, { method: 'PATCH', json: { sha: commit.sha } });
  return true;
}
