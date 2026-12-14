import { connection } from 'next/server';
import { notFound, redirect } from 'next/navigation';
import { isAuthed } from '../_lib/auth';
import { getDraft } from '../_lib/drafts';
import { renderMarkdown } from '../_lib/markdown';
import DraftWorkspace from '../_components/DraftWorkspace';
import TopStrip from '../_components/TopStrip';

export default async function DraftPage({ params }: { params: Promise<{ pr: string }> }) {
  await connection(); // always render per request: private, depends on cookies + live GitHub data
  if (!(await isAuthed())) redirect('/review');
  const { pr } = await params;
  const n = Number(pr);
  if (!Number.isInteger(n) || n <= 0) notFound();

  const draft = await getDraft(n);
  if (!draft || !draft.articles.length) {
    return (
      <>
        <TopStrip />
        <main className="rv-center">
          <div className="rv-box">
            <div className="rv-label">Kladde #{n}</div>
            <h1>Findes ikke længere</h1>
            <p>Den er måske allerede udgivet eller afvist.</p>
            <a href="/review" className="btn btn-line">Tilbage til oversigten</a>
          </div>
        </main>
      </>
    );
  }

  const initialHtml = Object.fromEntries(
    await Promise.all(draft.articles.map(async (a) => [a.lang, await renderMarkdown(a.body)] as const)),
  );

  return (
    <>
      <TopStrip />
      <main>
      <DraftWorkspace
        pr={draft.number}
        title={draft.title}
        createdAt={draft.createdAt}
        articles={draft.articles}
        initialHtml={initialHtml}
        review={draft.review}
        backlinks={draft.backlinks}
        kind={draft.kind}
        adjustNotes={draft.adjustNotes}
      />
      </main>
    </>
  );
}
