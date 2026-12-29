import matter from 'gray-matter';
import { figureOutline } from '@/components/blog/figures/catalog';
import { articleChecks, type PublishedArticle } from './checks';
import { catchUpWithBase, UnresolvableConflict } from './catch-up';
import { getFile, gh, putFile, type PullFile, type PullRequest } from './github';

const ARTICLE_RE = /^content\/blog\/(da|en)\/([a-z0-9-]+)\.md$/;
const REVIEW_RE = /^content-engine\/data\/reviews\/[^/]+\.json$/;
const SITE = 'https://frederikdinesen.com';

export type Lang = 'da' | 'en';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface DraftArticle {
  lang: Lang;
  path: string;
  slug: string;
  sha: string;
  title: string;
  description: string;
  date: string;
  /** frontmatter `updated` (set when a published article is adjusted), '' if never */
  updated: string;
  alternateSlug: string;
  pillar: string;
  faq: FaqItem[];
  body: string;
  liveUrl: string;
}

export interface FactFinding {
  quote: string;
  verdict: string;
  confidence: string;
  explanation: string;
  suggestion?: string;
}

/** Written by the content engine next to each draft (content-engine/data/reviews/*.json). */
export interface ReviewMeta {
  topic?: {
    titleDa?: string;
    titleEn?: string;
    pillar?: string;
    primaryKeywordDa?: string;
    primaryKeywordEn?: string;
    whyNow?: string;
    angle?: string;
    score?: number;
  };
  factCheck?: { fixed: FactFinding[]; toReview: FactFinding[]; error?: string };
  backlinks?: { lang: Lang; file: string; replace: string; reason?: string }[];
  sources?: { title: string; url: string }[];
  videos?: { title: string; url: string; channel?: string }[];
  figures?: {
    applied?: { kind: 'catalog' | 'spec'; id?: string; type?: string; title?: string; section?: string; why?: string }[];
    backlog?: { concept: string; section?: string; why?: string; interaction?: string; suggestion?: string } | null;
    warnings?: string[];
  };
  warnings?: string[];
}

export interface BacklinkChange {
  path: string;
  lang: Lang;
  slug: string;
  added: string[];
  reason?: string;
}

export interface Draft {
  number: number;
  title: string;
  createdAt: string;
  branch: string;
  headSha: string;
  articles: DraftArticle[];
  backlinks: BacklinkChange[];
  review: ReviewMeta | null;
  prBody: string;
  htmlUrl: string;
  /** 'adjust' = changes to an already published article (started from the hub). */
  kind: 'new' | 'adjust';
  /** What Frederik wanted adjusted + the automatic checks, when kind = 'adjust'. */
  adjustNotes: string[];
}

const ADJUST_TITLE = /^Blog-justering:/i;
const ADJUST_META = /<!-- adjust:(.*?) -->/;

export function isDraftPr(pr: Pick<PullRequest, 'title' | 'labels'>): boolean {
  return /^Blog draft:/i.test(pr.title) || ADJUST_TITLE.test(pr.title) || pr.labels.some((l) => l.name === 'content-engine');
}

export const isAdjustment = (pr: Pick<PullRequest, 'title'>) => ADJUST_TITLE.test(pr.title);
const fmDate = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : v ? String(v) : '');

/** Today's date in Denmark, YYYY-MM-DD. */
export function todayDk(): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Copenhagen' }).format(new Date());
}

function parseArticle(lang: Lang, path: string, slug: string, text: string, sha: string): DraftArticle {
  const { data, content } = matter(text);
  const date = fmDate(data.date);
  return {
    lang,
    path,
    slug,
    sha,
    title: String(data.title ?? slug),
    description: String(data.description ?? ''),
    date,
    updated: fmDate(data.updated),
    alternateSlug: String(data.alternateSlug ?? ''),
    pillar: String(data.pillar ?? ''),
    faq: Array.isArray(data.faq) ? data.faq.map((f: FaqItem) => ({ question: String(f.question ?? ''), answer: String(f.answer ?? '') })) : [],
    body: content.replace(/^\n+/, ''),
    liveUrl: `${SITE}${lang === 'da' ? '/blog/' : '/en/blog/'}${slug}`,
  };
}

async function listFiles(n: number): Promise<PullFile[]> {
  return gh<PullFile[]>(`/pulls/${n}/files?per_page=100`);
}

/** Lines added in a unified diff patch (used to show backlink edits when there's no review.json). */
function addedLines(patch = ''): string[] {
  return patch
    .split('\n')
    .filter((l) => l.startsWith('+') && !l.startsWith('+++'))
    .map((l) => l.slice(1).trim())
    .filter(Boolean);
}

export async function getDraft(n: number): Promise<Draft | null> {
  let pr: PullRequest;
  try {
    pr = await gh<PullRequest>(`/pulls/${n}`);
  } catch {
    return null;
  }
  if (!isDraftPr(pr) || pr.state !== 'open') return null;
  const files = await listFiles(n);
  const ref = pr.head.sha;

  const adjust = isAdjustment(pr);
  // New drafts add articles; adjustments modify published ones (and have no backlink edits).
  const articleFiles = files.filter((f) => f.status === (adjust ? 'modified' : 'added') && ARTICLE_RE.test(f.filename));
  const articles = await Promise.all(
    articleFiles.map(async (f) => {
      const [, lang, slug] = f.filename.match(ARTICLE_RE)!;
      const { text, sha } = await getFile(f.filename, ref);
      return parseArticle(lang as Lang, f.filename, slug, text, sha);
    }),
  );
  articles.sort((a, b) => (a.lang === 'da' ? -1 : 1) - (b.lang === 'da' ? -1 : 1));

  const reviewFile = files.find((f) => f.status === 'added' && REVIEW_RE.test(f.filename));
  let review: ReviewMeta | null = null;
  if (reviewFile) {
    try {
      review = JSON.parse((await getFile(reviewFile.filename, ref)).text) as ReviewMeta;
    } catch {
      review = null;
    }
  }

  const backlinks: BacklinkChange[] = files
    .filter((f) => !adjust && f.status === 'modified' && ARTICLE_RE.test(f.filename))
    .map((f) => {
      const [, lang, slug] = f.filename.match(ARTICLE_RE)!;
      const meta = review?.backlinks?.find((b) => b.file === f.filename);
      return { path: f.filename, lang: lang as Lang, slug, added: meta ? [meta.replace] : addedLines(f.patch), reason: meta?.reason };
    });

  let adjustNotes: string[] = [];
  try {
    adjustNotes = adjust ? (JSON.parse((pr.body ?? '').match(ADJUST_META)?.[1] ?? '[]') as string[]) : [];
  } catch {
    adjustNotes = [];
  }

  return {
    kind: adjust ? 'adjust' : 'new',
    adjustNotes,
    number: pr.number,
    title: pr.title.replace(/^Blog draft:\s*|^Blog-justering:\s*/i, ''),
    createdAt: pr.created_at,
    branch: pr.head.ref,
    headSha: pr.head.sha,
    articles,
    backlinks,
    review,
    prBody: pr.body ?? '',
    htmlUrl: pr.html_url,
  };
}

export interface DraftSummary {
  number: number;
  titleDa: string;
  titleEn: string;
  pillar: string;
  createdAt: string;
  toReview: number;
  fixed: number;
  /** Figures in the Danish article (in order). */
  figures: { name: string; ok: boolean }[];
  kind: 'new' | 'adjust';
  words: number;
}

export async function listOpenDrafts(): Promise<DraftSummary[]> {
  const prs = (await gh<PullRequest[]>('/pulls?state=open&per_page=50')).filter(isDraftPr);
  return Promise.all(
    prs.map(async (pr) => {
      const draft = await getDraft(pr.number);
      const da = draft?.articles.find((a) => a.lang === 'da');
      const en = draft?.articles.find((a) => a.lang === 'en');
      return {
        number: pr.number,
        titleDa: da?.title ?? pr.title,
        titleEn: en?.title ?? pr.title.replace(/^Blog draft:\s*/i, ''),
        pillar: da?.pillar ?? '',
        createdAt: pr.created_at,
        toReview: draft?.review?.factCheck?.toReview.length ?? 0,
        fixed: draft?.review?.factCheck?.fixed.length ?? 0,
        figures: da ? figureOutline(da.body).map((f) => ({ name: f.name, ok: f.ok })) : [],
        kind: isAdjustment(pr) ? ('adjust' as const) : ('new' as const),
        words: da ? da.body.trim().split(/\s+/).filter(Boolean).length : 0,
      };
    }),
  );
}

export interface RecentDraft {
  number: number;
  title: string;
  status: 'published' | 'rejected';
  closedAt: string;
}

export async function listRecentDrafts(limit = 8): Promise<RecentDraft[]> {
  const prs = (await gh<PullRequest[]>('/pulls?state=closed&per_page=30&sort=updated&direction=desc')).filter(isDraftPr);
  return prs.slice(0, limit).map((pr) => ({
    number: pr.number,
    title: pr.title.replace(/^Blog draft:\s*|^Blog-justering:\s*/i, '') + (isAdjustment(pr) ? ' (justering)' : ''),
    status: pr.merged_at ? 'published' : 'rejected',
    closedAt: pr.closed_at ?? pr.created_at,
  }));
}

// ---------------------------------------------------------------------------
// Mutations

/** Re-read the PR and make sure `path` is one of its new articles (never trust the client's path). */
async function openDraftFile(n: number, path: string) {
  const pr = await gh<PullRequest>(`/pulls/${n}`);
  if (!isDraftPr(pr) || pr.state !== 'open') throw new Error('Kladden er ikke længere åben.');
  const files = await listFiles(n);
  const file = files.find((f) => f.filename === path);
  if (!file || !ARTICLE_RE.test(path)) throw new Error('Filen hører ikke til denne kladde.');
  return { pr, file };
}

export interface ArticleEdit {
  title: string;
  description: string;
  faq: FaqItem[];
  body: string;
}

export async function saveArticle(n: number, path: string, expectedSha: string, edit: ArticleEdit): Promise<string> {
  const { pr, file } = await openDraftFile(n, path);
  if (file.status !== (isAdjustment(pr) ? 'modified' : 'added')) throw new Error('Kun artiklerne i denne kladde kan redigeres her.');
  const current = await getFile(path, pr.head.ref);
  if (current.sha !== expectedSha) {
    throw new Error('Artiklen er blevet ændret et andet sted, siden du åbnede den. Genindlæs siden og prøv igen.');
  }
  const { data } = matter(current.text);
  const next = matter.stringify(`\n${edit.body.trim()}\n`, {
    ...data,
    title: edit.title.trim(),
    description: edit.description.trim(),
    faq: edit.faq
      .map((f) => ({ question: f.question.trim(), answer: f.answer.trim() }))
      .filter((f) => f.question && f.answer),
  });
  return putFile(path, pr.head.ref, next, current.sha, `Review: ret ${path.split('/').pop()}`);
}

/** Drop a backlink edit in an older article by restoring the version from main. */
export async function revertBacklink(n: number, path: string): Promise<void> {
  const { pr, file } = await openDraftFile(n, path);
  if (file.status !== 'modified') throw new Error('Det er ikke et link i en ældre artikel.');
  const original = await getFile(path, pr.base.ref);
  const current = await getFile(path, pr.head.ref);
  await putFile(path, pr.head.ref, original.text, current.sha, `Review: fjern nyt link i ${path.split('/').pop()}`);
}

/** Publish: set today's date on the new articles (and their sitemap entries), then squash-merge. */
export async function publishDraft(n: number): Promise<{ urls: string[] }> {
  const pr = await gh<PullRequest>(`/pulls/${n}`);
  if (!isDraftPr(pr) || pr.state !== 'open') throw new Error('Kladden er ikke længere åben.');
  const files = await listFiles(n);
  const today = todayDk();
  const urls: string[] = [];
  let changedDates = false;
  const adjust = isAdjustment(pr);

  // New articles get today's publish date; adjusted articles keep their date and get `updated: today`.
  for (const f of files.filter((x) => x.status === (adjust ? 'modified' : 'added') && ARTICLE_RE.test(x.filename))) {
    const [, lang, slug] = f.filename.match(ARTICLE_RE)!;
    urls.push(`${SITE}${lang === 'da' ? '/blog/' : '/en/blog/'}${slug}`);
    const current = await getFile(f.filename, pr.head.ref);
    const key = adjust ? 'updated' : 'date';
    if (fmDate(matter(current.text).data[key]) !== today) {
      const next = setFrontmatter(current.text, key, today);
      if (next !== current.text) {
        await putFile(f.filename, pr.head.ref, next, current.sha, `Review: ${adjust ? 'opdateret' : 'udgivelsesdato'} ${today}`);
        changedDates = true;
      }
    }
  }
  if (changedDates && (adjust || files.some((f) => f.filename === 'sitemap.xml'))) {
    const sitemap = await getFile('sitemap.xml', pr.head.ref);
    let xml = sitemap.text;
    for (const url of urls) {
      const loc = url.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
      xml = xml.replace(new RegExp(`(<loc>${loc}</loc>[\\s\\S]*?<lastmod>)[^<]*(</lastmod>)`), `$1${today}$2`);
    }
    if (xml !== sitemap.text) await putFile('sitemap.xml', pr.head.ref, xml, sitemap.sha, `Review: sitemap ${today}`);
  }

  const merge = (sha?: string) =>
    gh(`/pulls/${n}/merge`, { method: 'PUT', json: { merge_method: 'squash', commit_title: `${pr.title} (#${n})`, ...(sha ? { sha } : {}) } });
  try {
    await merge();
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    if (!/not mergeable|conflict/i.test(msg)) throw e;
    // Typically another draft from the same run was published first. Merge main into this branch
    // (bookkeeping files resolve themselves), then try again.
    const fresh = await gh<PullRequest>(`/pulls/${n}`);
    let caughtUp: boolean;
    try {
      caughtUp = await catchUpWithBase(fresh, await listFiles(n));
    } catch (err) {
      if (!(err instanceof UnresolvableConflict)) throw err;
      throw new Error(
        `Kladden kan ikke udgives automatisk: ${err.files.join(', ')} er også ændret i noget, der er udgivet i mellemtiden. Bed Claude om at løse konflikten.`,
      );
    }
    if (!caughtUp) throw new Error(`Kladden kan ikke udgives automatisk (${msg}). Bed Claude om at kigge på den.`);
    await mergeWhenReady(n, merge);
  }
  return { urls };
}

/** Right after a push GitHub may still be computing mergeability: retry for a few seconds. */
async function mergeWhenReady(n: number, merge: (sha?: string) => Promise<unknown>): Promise<void> {
  for (let attempt = 0; ; attempt++) {
    const { head } = await gh<PullRequest>(`/pulls/${n}`);
    try {
      await merge(head.sha);
      return;
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (attempt >= 5 || !/not mergeable|conflict|modified|405/i.test(msg)) throw e;
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
}

export async function rejectDraft(n: number): Promise<void> {
  const pr = await gh<PullRequest>(`/pulls/${n}`);
  if (!isDraftPr(pr) || pr.state !== 'open') throw new Error('Kladden er ikke længere åben.');
  await gh(`/pulls/${n}`, { method: 'PATCH', json: { state: 'closed' } });
}

/** Set (or add, after `date:`) a top-level frontmatter key without re-serializing the YAML. */
function setFrontmatter(text: string, key: string, value: string): string {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return text;
  let fm = m[1];
  const line = `${key}: "${value}"`;
  const re = new RegExp(`^${key}:.*$`, 'm');
  if (re.test(fm)) fm = fm.replace(re, line);
  else if (/^date:.*$/m.test(fm)) fm = fm.replace(/^(date:.*)$/m, `$1\n${line}`);
  else fm += `\n${line}`;
  return text.replace(m[0], `---\n${fm}\n---`);
}

// ---------------------------------------------------------------------------
// Published articles

/** Every published article on main (DA with its EN pair), with what needs adjusting. */
export async function listPublished(openAdjustments: { slug: string; number: number }[] = []): Promise<PublishedArticle[]> {
  const load = async (lang: Lang) => {
    const dir = await gh<{ name: string; path: string; type: string }[]>(`/contents/content/blog/${lang}?ref=main`);
    return Promise.all(
      dir
        .filter((f) => f.type === 'file' && f.name.endsWith('.md'))
        .map(async (f) => {
          const { text, sha } = await getFile(f.path, 'main');
          return parseArticle(lang, f.path, f.name.replace(/\.md$/, ''), text, sha);
        }),
    );
  };
  const [da, en] = await Promise.all([load('da'), load('en')]);
  return pairPublished(da, en, openAdjustments);
}

/** Pure part of listPublished (also used by the local preview with files from disk). */
export function pairPublished(da: DraftArticle[], en: DraftArticle[], openAdjustments: { slug: string; number: number }[] = []): PublishedArticle[] {
  return da
    .map((a) => {
      const pair = en.find((e) => e.slug === a.alternateSlug || e.alternateSlug === a.slug) ?? null;
      const updated = a.updated || a.date;
      return {
        da: a,
        en: pair,
        updated,
        figures: figureOutline(a.body).map((f) => ({ name: f.name, ok: f.ok })),
        checks: articleChecks(a, pair, updated),
        adjusting: openAdjustments.find((o) => o.slug === a.slug)?.number ?? null,
      };
    })
    .sort((x, y) => (y.da.date > x.da.date ? 1 : -1));
}

/** Open adjustment drafts, keyed by the Danish slug (from the branch name adjust/<slug>-<stamp>). */
export async function openAdjustments(): Promise<{ slug: string; number: number }[]> {
  const prs = (await gh<PullRequest[]>('/pulls?state=open&per_page=50')).filter(isAdjustment);
  return prs.map((pr) => ({ slug: pr.head.ref.replace(/^adjust\//, '').replace(/-\d{12}$/, ''), number: pr.number }));
}

/**
 * Start adjusting a published article: branch off main, mark both language versions as updated
 * and open a "Blog-justering" draft that shows up in the hub like any other draft.
 */
export async function startAdjustment(slug: string, note: string): Promise<number> {
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('Ugyldig artikel.');
  const existing = (await openAdjustments()).find((o) => o.slug === slug);
  if (existing) return existing.number;

  const daPath = `content/blog/da/${slug}.md`;
  const daFile = await getFile(daPath, 'main');
  const da = parseArticle('da', daPath, slug, daFile.text, daFile.sha);
  let en: DraftArticle | null = null;
  if (da.alternateSlug) {
    try {
      const enPath = `content/blog/en/${da.alternateSlug}.md`;
      const enFile = await getFile(enPath, 'main');
      en = parseArticle('en', enPath, da.alternateSlug, enFile.text, enFile.sha);
    } catch {
      en = null;
    }
  }

  const main = await gh<{ object: { sha: string } }>('/git/ref/heads/main');
  const stamp = new Date().toISOString().replace(/\D/g, '').slice(0, 12);
  const branch = `adjust/${slug}-${stamp}`;
  await gh('/git/refs', { method: 'POST', json: { ref: `refs/heads/${branch}`, sha: main.object.sha } });

  const today = todayDk();
  for (const [a, file] of [[da, daFile] as const, ...(en ? [[en, await getFile(en.path, 'main')] as const] : [])]) {
    await putFile(a.path, branch, setFrontmatter(file.text, 'updated', today), file.sha, `Justering: start ${a.path.split('/').pop()}`);
  }

  const checks = articleChecks(da, en, da.updated || da.date).filter((c) => c.level === 'fix').map((c) => c.text);
  const notes = [...(note.trim() ? [note.trim()] : []), ...checks];
  const body = [
    `Justering af ${da.liveUrl}${en ? ` og ${en.liveUrl}` : ''}, startet fra review-hubben.`,
    '',
    '## Skal justeres',
    ...(notes.length ? notes.map((x) => `- ${x}`) : ['- (ingen noter)']),
    '',
    `<!-- adjust:${JSON.stringify(notes).replace(/-->/g, '')} -->`,
  ].join('\n');
  const pr = await gh<PullRequest>('/pulls', {
    method: 'POST',
    json: { title: `Blog-justering: ${da.title}`, head: branch, base: 'main', body },
  });
  return pr.number;
}
