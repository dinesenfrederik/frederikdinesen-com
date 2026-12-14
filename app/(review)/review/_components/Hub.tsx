import Link from 'next/link';
import type { DraftSummary, EngineRun, RecentDraft } from '../_lib/drafts';
import type { PublishedArticle } from '../_lib/checks';
import AdjustButton from './AdjustButton';
import OrderForm from './OrderForm';
import TopStrip from './TopStrip';

const SITE = 'https://frederikdinesen.com';

function ago(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5);
  return days <= 0 ? 'i dag' : days === 1 ? 'i går' : `for ${days} dage siden`;
}

/** The dashboard itself (separate so it can be rendered with sample data). */
export default function Hub({
  drafts,
  error,
  recent,
  run,
  params,
  published,
  publishedError,
}: {
  drafts: DraftSummary[];
  error: string | null;
  recent: RecentDraft[];
  run: EngineRun | null;
  published: PublishedArticle[];
  publishedError: string | null;
  params: { published?: string; rejected?: string };
}) {
  const running = run && run.status !== 'completed';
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
                <span className="rv-label">Motor</span>
                <b style={{ fontSize: 15, marginTop: 14, display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--body)', fontWeight: 500 }}>
                  <span className={`led ${running ? 'on pulse' : run?.conclusion === 'failure' ? 'rec' : 'ok'}`} />
                  {running ? 'Skriver' : run?.conclusion === 'failure' ? 'Fejl' : 'Klar'}
                </b>
              </div>
            </div>
          </div>

          {params.published && (
            <Banner kind="ok">Artiklen er udgivet. Den er live på siden om ca. 2 minutter, og søgemaskinerne får automatisk besked.</Banner>
          )}
          {params.rejected && <Banner kind="info">Kladden er afvist. Emnet bliver ikke foreslået igen.</Banner>}
          {error && <Banner kind="error">Kunne ikke hente kladder fra GitHub: {error}</Banner>}
          {running && (
            <Banner kind="info" pulse>
              Motoren arbejder på en ny artikel lige nu (startet{' '}
              {new Date(run.createdAt).toLocaleTimeString('da-DK', { hour: '2-digit', minute: '2-digit' })}). Kig forbi om lidt.
            </Banner>
          )}
          {run && run.status === 'completed' && run.conclusion === 'failure' && (
            <Banner kind="error">
              Den seneste kørsel af motoren fejlede ({ago(run.createdAt)}). Send linket til Claude:{' '}
              <a href={run.url} target="_blank" rel="noreferrer">se fejlen</a>
            </Banner>
          )}

          <section className="rv-sec" aria-labelledby="h-wait">
            <div className="rv-sec-h">
              <h2 id="h-wait">Venter på dig</h2>
              <span className="rv-label">{drafts.length} {drafts.length === 1 ? 'kladde' : 'kladder'}</span>
            </div>
            {drafts.length === 0 ? (
              <p className="rv-empty">Ingen kladder lige nu. Næste artikel skrives automatisk mandag morgen, eller du kan bestille en herunder.</p>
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
              <div className="rv-label">Bestilling</div>
              <h2 id="h-order">Bestil en artikel</h2>
              <p>Har du selv en idé? Skriv emnet, så researcher og skriver motoren artiklen, med figurer hvor de passer. Den dukker op her om ca. 10 minutter.</p>
            </div>
            <div style={{ alignSelf: 'center' }}>
              <OrderForm />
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

