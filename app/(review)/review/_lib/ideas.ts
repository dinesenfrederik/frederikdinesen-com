/**
 * The idea bank: topics Frederik saves in the hub for the weekly article.
 *
 * Ideas live in content-engine/data/ideas.json on main (a commit that only touches this file
 * skips the Vercel build, see vercel.json). The local Claude Code run takes the oldest unused idea
 * on Mondays, or one idea at once when "Skriv den nu" is ticked (a signed webhook to T3 Code).
 * An idea counts as used when a draft PR body carries its marker `<!-- idea:<id> -->`.
 */
import crypto from 'crypto';
import { getFile, gh, putFile, GitHubError, type PullRequest } from './github';
import { isDraftPr } from './drafts';

export const IDEAS_PATH = 'content-engine/data/ideas.json';
const IDEA_MARK = /<!-- idea:([a-z0-9-]+) -->/g;
/** A "now" run that hasn't produced a PR after this long is shown as waiting again. */
const NOW_RUN_HOURS = 3;

export interface Idea {
  id: string;
  topic: string;
  note?: string;
  createdAt: string;
  /** When Frederik asked for it to be written at once (and the webhook accepted). */
  startedAt?: string;
}

export type IdeaStatus =
  | { kind: 'waiting' }
  | { kind: 'writing' }
  | { kind: 'draft'; pr: number }
  | { kind: 'published'; pr: number }
  | { kind: 'rejected'; pr: number };

export interface IdeaRow extends Idea {
  status: IdeaStatus;
}

async function readIdeas(): Promise<{ ideas: Idea[]; sha: string }> {
  const { text, sha } = await getFile(IDEAS_PATH, 'main');
  const parsed = JSON.parse(text) as unknown;
  return { ideas: Array.isArray(parsed) ? (parsed as Idea[]) : [], sha };
}

/** Read-modify-write on main; retries once if the file changed in between. */
async function updateIdeas(change: (ideas: Idea[]) => Idea[], message: string): Promise<void> {
  for (let attempt = 1; ; attempt++) {
    const { ideas, sha } = await readIdeas();
    const next = change(ideas);
    try {
      await putFile(IDEAS_PATH, 'main', JSON.stringify(next, null, 2) + '\n', sha, message);
      return;
    } catch (e) {
      if (attempt >= 2 || !(e instanceof GitHubError) || (e.status !== 409 && e.status !== 422)) throw e;
    }
  }
}

/** Ideas with their status, newest first. Used ideas whose draft was closed are left out. */
export async function listIdeas(): Promise<IdeaRow[]> {
  const [{ ideas }, prs] = await Promise.all([readIdeas(), gh<PullRequest[]>('/pulls?state=all&per_page=100&sort=created&direction=desc')]);
  const byIdea = new Map<string, PullRequest>();
  for (const pr of prs.filter(isDraftPr)) {
    for (const m of (pr.body ?? '').matchAll(IDEA_MARK)) if (!byIdea.has(m[1])) byIdea.set(m[1], pr);
  }
  const now = Date.now();
  return ideas
    .map((idea): IdeaRow => {
      const pr = byIdea.get(idea.id);
      let status: IdeaStatus;
      if (pr) status = pr.state === 'open' ? { kind: 'draft', pr: pr.number } : pr.merged_at ? { kind: 'published', pr: pr.number } : { kind: 'rejected', pr: pr.number };
      else if (idea.startedAt && now - new Date(idea.startedAt).getTime() < NOW_RUN_HOURS * 36e5) status = { kind: 'writing' };
      else status = { kind: 'waiting' };
      return { ...idea, status };
    })
    .filter((r) => r.status.kind !== 'published' && r.status.kind !== 'rejected')
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function addIdea(topic: string, note: string): Promise<Idea> {
  const idea: Idea = {
    id: `${new Date().toISOString().slice(0, 10)}-${crypto.randomBytes(3).toString('hex')}`,
    topic,
    ...(note ? { note } : {}),
    createdAt: new Date().toISOString(),
  };
  await updateIdeas((ideas) => [...ideas, idea], `Idébank: ${topic.slice(0, 60)}`);
  return idea;
}

export async function removeIdea(id: string): Promise<void> {
  await updateIdeas((ideas) => ideas.filter((i) => i.id !== id), 'Idébank: idé fjernet');
}

export const canStartNow = () => Boolean(process.env.T3_WEBHOOK_URL && process.env.T3_WEBHOOK_SECRET);

/**
 * Ask T3 Code on Frederik's Mac to write this idea now. The request is signed and carries only the
 * idea id; the run doesn't read it but finds the idea by its fresh `startedAt` in the repo.
 */
export async function startNow(id: string): Promise<boolean> {
  const url = process.env.T3_WEBHOOK_URL;
  const secret = process.env.T3_WEBHOOK_SECRET;
  if (!url || !secret) return false;
  const body = JSON.stringify({ ideaId: id });
  const signature = crypto.createHmac('sha256', secret).update(body).digest('hex');
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-FDSL-Signature': `sha256=${signature}` },
      body,
      signal: AbortSignal.timeout(8000),
      cache: 'no-store',
    });
    if (!res.ok) return false;
  } catch {
    return false;
  }
  await updateIdeas((ideas) => ideas.map((i) => (i.id === id ? { ...i, startedAt: new Date().toISOString() } : i)), 'Idébank: skrives nu');
  return true;
}
