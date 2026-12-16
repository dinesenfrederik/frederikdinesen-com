import Link from 'next/link';
import type { DraftSummary, RecentDraft } from '../_lib/drafts';
import type { PublishedArticle } from '../_lib/checks';
import type { IdeaRow } from '../_lib/ideas';
import AdjustButton from './AdjustButton';
import IdeaForm from './IdeaForm';
import RemoveIdeaButton from './RemoveIdeaButton';
import TopStrip from './TopStrip';

const SITE = 'https://frederikdinesen.com';

/** The next Monday run (07:15 Danish time), e.g. "man 21/12". */
function nextRun(now = new Date()): string {
  const dk = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/Copenhagen' }));
  const day = dk.getDay();
  const passed = day === 1 && (dk.getHours() > 7 || (dk.getHours() === 7 && dk.getMinutes() >= 15));
  const add = day === 1 ? (passed ? 7 : 0) : (8 - day) % 7;
  dk.setDate(dk.getDate() + add);
  return `man ${dk.getDate()}/${dk.getMonth() + 1}`;
}

function ago(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5);
  return days <= 0 ? 'i dag' : days === 1 ? 'i går' : `for ${days} dage siden`;
}

/** The dashboard itself (separate so it can be rendered with sample data). */
export default function Hub({
  drafts,
  error,
  recent,
  ideas,
  ideasError,
  canStartNow,
  params,
  published,
  publishedError,
}: {
  drafts: DraftSummary[];
  error: string | null;
  recent: RecentDraft[];
  ideas: IdeaRow[];
  ideasError: string | null;
  canStartNow: boolean;
  published: PublishedArticle[];
  publishedError: string | null;
  params: { published?: string; rejected?: string };
}) {
  const writing = ideas.find((i) => i.status.kind === 'writing');
  const waiting = ideas.filter((i) => i.status.kind === 'waiting');
  // Oldest waiting idea goes first on Monday.
  const nextIdea = [...waiting].sort((a, b) => a.createdAt.localeCompare(b.createdAt))[0];
  const needsWork = published.filter((p) => p.checks.some((c) => c.level === 'fix')).length;

  return (
    <>
      <TopStrip />
      <main className="rv-main">
        <div className="wrap">
          <div className="rv-head">
            <div>
              <div className="rv-label">Kladder fra content-motoren</div>
              <h1>Nye artikler</h1>
            </div>
            <div className="rv-meters" aria-label="Status">
              <div>
                <span className="rv-label">Venter</span>
                <b style={{ color: drafts.length ? 'var(--acc)' : undefined }}>{drafts.length}</b>
              </div>
              <div>
                <span className="rv-label">Udgivet</span>
                <b>{published.length}</b>
              </div>
              <div>
                <span className="rv-label">Skal justeres</span>
                <b style={{ color: needsWork ? 'var(--acc)' : undefined }}>{needsWork}</b>
              </div>
              <div>
                <span className="rv-label">Næste artikel</span>
                <b style={{ fontSize: 15, marginTop: 14, display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--body)', fontWeight: 500 }}>
                  <span className={`led ${writing ? 'on pulse' : 'ok'}`} />
                  {writing ? 'Skrives nu' : nextRun()}
                </b>
              </div>
            </div>
          </div>

          {params.published && (
            <Banner kind="ok">Artiklen er udgivet. Den er live på siden om ca. 2 minutter, og søgemaskinerne får automatisk besked.</Banner>
          )}
          {params.rejected && <Banner kind="info">Kladden er afvist. Emnet bliver ikke foreslået igen.</Banner>}
          {error && <Banner kind="error">Kunne ikke hente kladder fra GitHub: {error}</Banner>}
          {writing && (
            <Banner kind="info" pulse>
              Claude skriver &quot;{writing.topic}&quot; lige nu (startet{' '}
              {new Date(writing.startedAt!).toLocaleTimeString('da-DK', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Copenhagen' })}). Kladden dukker op her om ca. en time.
            </Banner>
          )}

          <section className="rv-sec" aria-labelledby="h-wait">
            <div className="rv-sec-h">
              <h2 id="h-wait">Venter på dig</h2>
              <span className="rv-label">{drafts.length} {drafts.length === 1 ? 'kladde' : 'kladder'}</span>
            </div>
            {drafts.length === 0 ? (
              <p className="rv-empty">Ingen kladder lige nu. Næste artikel skrives automatisk mandag morgen. Har du en idé, så gem den i idébanken herunder.</p>
            ) : (
              <ul className="rv-drafts">
                {drafts.map((d) => (
                  <li key={d.number}>
                    <Link href={`/review/${d.number}`} className="rv-draft">
                      <span className="no">#{d.number}</span>
                      <div>
                        <span className="rv-label" style={{ color: 'var(--acc)' }}>{d.kind === 'adjust' ? 'Justering · ' : ''}{d.pillar}</span>
                        <h3>{d.titleDa}</h3>
                        <p>{d.titleEn}</p>
                        <div className="rv-chips">
                          {d.toReview > 0 ? (
                            <span className="rv-chip acc"><span className="led on" />{d.toReview} ting at tjekke</span>
                          ) : (
                            <span className="rv-chip"><span className="led ok" />Faktatjek ok</span>
                          )}
                          {d.figures.map((f, i) => (
                            <span key={i} className={`rv-chip${f.ok ? '' : ' bad'}`}>{f.ok ? '◧' : '✕'} {f.name}</span>
                          ))}
                          {d.figures.length === 0 && <span className="rv-chip">Ingen figurer</span>}
                          {d.words > 0 && <span className="rv-chip">{d.words.toLocaleString('da-DK')} ord</span>}
                        </div>
                      </div>
                      <div className="side">
                        <span className="rv-label">Skrevet {ago(d.createdAt)}</span>
                        <span className="rv-go">Gennemgå →</span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rv-sec" aria-labelledby="h-pub">
            <div className="rv-sec-h">
              <h2 id="h-pub">Udgivet</h2>
              <span className="rv-label">{published.length} artikler · {needsWork} skal justeres</span>
            </div>
            {publishedError && <p className="rv-empty">Kunne ikke hente de udgivne artikler: {publishedError}</p>}
            <ul className="rv-pub">
              {published.map((p) => {
                const fixes = p.checks.filter((c) => c.level === 'fix');
                const tips = p.checks.filter((c) => c.level === 'tip');
                return (
                  <li key={p.da.slug}>
                    <span className={`led ${fixes.length ? 'on' : 'ok'}`} title={fixes.length ? 'Skal justeres' : 'I orden'} />
                    <div className="main">
                      <a className="t" href={p.da.liveUrl} target="_blank" rel="noreferrer">{p.da.title}</a>
                      <div className="sub">
                        {p.da.pillar} · udgivet {p.da.date}
                        {p.da.updated && p.da.updated !== p.da.date ? ` · opdateret ${p.da.updated}` : ''}
                        {p.en ? ' · EN ✓' : ''}
                      </div>
                      <div className="rv-chips">
                        {p.figures.map((f, i) => (
                          <span key={i} className={`rv-chip${f.ok ? '' : ' bad'}`}>{f.ok ? '◧' : '✕'} {f.name}</span>
                        ))}
                        {fixes.map((c, i) => (
                          <span key={`f${i}`} className="rv-chip acc"><span className="led on" />{c.text}</span>
                        ))}
                        {tips.map((c, i) => (
                          <span key={`t${i}`} className="rv-chip">{c.text}</span>
                        ))}
                      </div>
                    </div>
                    <div className="act">
                      {p.adjusting ? (
                        <Link href={`/review/${p.adjusting}`} className="rv-go">Justering i gang →</Link>
                      ) : (
                        <AdjustButton slug={p.da.slug} suggested={fixes.length > 0} />
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="rv-order" aria-labelledby="h-order">
            <div>
              <div className="rv-label">Idébank</div>
              <h2 id="h-order">Har du en idé?</h2>
              <p>
                Gem emnet her. Mandagens artikel tager den ældste idé først, ellers vælger Gemini og Claude et emne ud fra ugens søgetrends.
                Sæt flueben, hvis den skal skrives med det samme.
              </p>
            </div>
            <div>
              <IdeaForm canStartNow={canStartNow} />
              {ideasError && <p className="rv-msg err">Kunne ikke hente idébanken: {ideasError}</p>}
              {ideas.length > 0 && (
                <ul className="rv-ideas">
                  {ideas.map((i) => (
                    <li key={i.id}>
                      <div className="idea">
                        <span className="idea-t">{i.topic}</span>
                        {i.note && <span className="idea-note">{i.note}</span>}
                      </div>
                      <div className="idea-act">
                        {i.status.kind === 'draft' ? (
                          <Link href={`/review/${i.status.pr}`} className="rv-chip acc"><span className="led on" />Kladde klar →</Link>
                        ) : i.status.kind === 'writing' ? (
                          <span className="rv-chip acc"><span className="led on pulse" />Skrives nu</span>
                        ) : (
                          <span className="rv-chip"><span className="led" />{i === nextIdea ? `Næste · ${nextRun()}` : 'Venter'}</span>
                        )}
                        {i.status.kind === 'waiting' && <RemoveIdeaButton id={i.id} />}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          {recent.length > 0 && (
            <section className="rv-sec" aria-labelledby="h-log">
              <div className="rv-sec-h">
                <h2 id="h-log">Seneste</h2>
              </div>
              <ul className="rv-log">
                {recent.map((r) => (
                  <li key={r.number}>
                    <span className="st">
                      <span className={`led ${r.status === 'published' ? 'ok' : ''}`} />
                      {r.status === 'published' ? 'Udgivet' : 'Afvist'}
                    </span>
                    <span className="t">{r.title}</span>
                    <time dateTime={r.closedAt}>{ago(r.closedAt)}</time>
                  </li>
                ))}
              </ul>
              <p className="rv-foot">
                Alle udgivne artikler: <a href={`${SITE}/blog`}>frederikdinesen.com/blog</a>
              </p>
            </section>
          )}
        </div>
      </main>
    </>
  );
}

function Banner({ kind, pulse, children }: { kind: 'ok' | 'info' | 'error'; pulse?: boolean; children: React.ReactNode }) {
  const led = kind === 'ok' ? 'ok' : kind === 'error' ? 'rec' : 'on';
  return (
    <div className={`rv-banner ${kind}`} role={kind === 'error' ? 'alert' : 'status'}>
      <span className={`led ${led}${pulse ? ' pulse' : ''}`} />
      <div>{children}</div>
    </div>
  );
}

