import { connection } from 'next/server';
import { isAuthed, isConfigured } from './_lib/auth';
import { listOpenDrafts, listPublished, listRecentDrafts, openAdjustments, type DraftSummary } from './_lib/drafts';
import type { PublishedArticle } from './_lib/checks';
import { canStartNow, listIdeas, type IdeaRow } from './_lib/ideas';
import LoginForm from './_components/LoginForm';
import TopStrip from './_components/TopStrip';
import Hub from './_components/Hub';

export default async function ReviewHome({ searchParams }: { searchParams: Promise<{ published?: string; rejected?: string }> }) {
  await connection(); // always render per request: private, depends on cookies + live GitHub data
  if (!isConfigured()) return <SetupNeeded />;
  if (!(await isAuthed())) {
    return (
      <>
        <TopStrip authed={false} />
        <main className="rv-center">
          <LoginForm />
        </main>
      </>
    );
  }

  const params = await searchParams;
  const [open, recent, ideas] = await Promise.all([
    listOpenDrafts()
      .then((drafts) => ({ drafts, error: null as string | null }))
      .catch((e: unknown) => ({ drafts: [] as DraftSummary[], error: e instanceof Error ? e.message : String(e) })),
    listRecentDrafts().catch(() => []),
    listIdeas()
      .then((rows) => ({ rows, error: null as string | null }))
      .catch((e: unknown) => ({ rows: [] as IdeaRow[], error: e instanceof Error ? e.message : String(e) })),
  ]);
  const pub = await openAdjustments()
    .then((adj) => listPublished(adj))
    .then((published) => ({ published, error: null as string | null }))
    .catch((e: unknown) => ({ published: [] as PublishedArticle[], error: e instanceof Error ? e.message : String(e) }));
  return <Hub drafts={open.drafts} error={open.error} recent={recent} ideas={ideas.rows} ideasError={ideas.error} canStartNow={canStartNow()} params={params} published={pub.published} publishedError={pub.error} />;
}

function SetupNeeded() {
  return (
    <>
      <TopStrip authed={false} />
      <main className="rv-center">
        <div className="rv-box">
          <div className="rv-label"><span className="led rec" style={{ marginRight: 8 }} />Opsætning</div>
          <h1>Næsten klar</h1>
          <p>
            Tilføj <code>REVIEW_PASSWORD</code> og <code>GITHUB_TOKEN</code> under Vercel → Settings → Environment Variables, og lav et nyt deploy.
          </p>
        </div>
      </main>
    </>
  );
}
