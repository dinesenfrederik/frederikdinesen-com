'use client';

import React, { useEffect, useMemo, useRef, useState, useTransition } from 'react';
import Link from 'next/link';
import ArticlePreview from './ArticlePreview';
import ArticleBody from '@/components/blog/ArticleBody';
import { FIGURE_CATALOG, SPEC_TYPES, figureMarker, figureOutline, figuresIn, suggestFigures } from '@/components/blog/figures/catalog';
import { SPEC_TEMPLATES } from '@/components/blog/figures/spec.mjs';
import { editorHints, renderMarkdown } from '../_lib/markdown';
import { publishDraft, rejectDraft, removeBacklink, saveArticle, type ActionResult } from '../actions';
import type { BacklinkChange, DraftArticle, FaqItem, FactFinding, ReviewMeta } from '../_lib/drafts';

type Lang = 'da' | 'en';
type Mode = 'read' | 'edit';

interface EditState {
  title: string;
  description: string;
  faq: FaqItem[];
  body: string;
  sha: string;
  dirty: boolean;
}

const LANG_LABEL: Record<Lang, string> = { da: 'Dansk', en: 'English' };

// remark-html leaves quotes as-is in text, but other renderers may encode them; try both.
const escapeText = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Highlight fact-check quotes in the rendered HTML so they're easy to find while reading. */
function highlight(html: string, findings: FactFinding[]): string {
  // never touch <pre> blocks: figure data lives there and must stay valid JSON
  return html
    .split(/(<pre[\s\S]*?<\/pre>)/)
    .map((part, i) => (i % 2 ? part : highlightText(part, findings)))
    .join('');
}

function highlightText(html: string, findings: FactFinding[]): string {
  let out = html;
  for (const f of findings) {
    if (/[*_`[\]]/.test(f.quote)) continue; // contains Markdown, won't match the HTML 1:1
    const plain = escapeText(f.quote);
    for (const variant of [plain, plain.replace(/"/g, '&quot;').replace(/'/g, '&#x27;')]) {
      if (out.includes(variant)) {
        out = out.replace(variant, `<mark>${variant}</mark>`);
        break;
      }
    }
  }
  return out;
}

export default function DraftWorkspace({
  pr,
  title,
  createdAt,
  articles,
  initialHtml,
  review,
  backlinks,
  kind = 'new',
  adjustNotes = [],
}: {
  kind?: 'new' | 'adjust';
  adjustNotes?: string[];
  pr: number;
  title: string;
  createdAt: string;
  articles: DraftArticle[];
  initialHtml: Record<string, string>;
  review: ReviewMeta | null;
  backlinks: BacklinkChange[];
}) {
  const langs = articles.map((a) => a.lang);
  const [lang, setLang] = useState<Lang>(langs[0] ?? 'da');
  const [mode, setMode] = useState<Mode>('read');
  const [edits, setEdits] = useState<Record<string, EditState>>(() =>
    Object.fromEntries(
      articles.map((a) => [a.lang, { title: a.title, description: a.description, faq: a.faq, body: a.body, sha: a.sha, dirty: false }]),
    ),
  );
  const [html, setHtml] = useState<Record<string, string>>(initialHtml);
  const [notice, setNotice] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);
  const [confirm, setConfirm] = useState<null | 'publish' | 'reject'>(null);
  const [pending, startTransition] = useTransition();
  const [removedLinks, setRemovedLinks] = useState<string[]>([]);

  const article = articles.find((a) => a.lang === lang)!;
  const edit = edits[lang];
  const dirtyLangs = (Object.keys(edits) as Lang[]).filter((l) => edits[l].dirty);
  const findings = review?.factCheck;

  // Live preview while editing.
  useEffect(() => {
    if (!edit) return;
    const t = setTimeout(() => {
      renderMarkdown(edit.body).then((h) => setHtml((prev) => ({ ...prev, [lang]: h })));
    }, 250);
    return () => clearTimeout(t);
  }, [edit?.body, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    if (!dirtyLangs.length) return;
    const handler = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [dirtyLangs.length]);

  const update = (patch: Partial<EditState>) =>
    setEdits((prev) => ({ ...prev, [lang]: { ...prev[lang], ...patch, dirty: true } }));

  const previewHtml = useMemo(
    () => (lang === 'da' && findings?.toReview?.length ? highlight(html[lang] ?? '', findings.toReview) : html[lang] ?? ''),
    [html, lang, findings],
  );

  const hints = edit ? editorHints(edit, lang) : [];

  async function saveLang(l: Lang): Promise<boolean> {
    const e = edits[l];
    const a = articles.find((x) => x.lang === l)!;
    const res: ActionResult = await saveArticle({ pr, path: a.path, sha: e.sha, title: e.title, description: e.description, faq: e.faq, body: e.body });
    if (!res.ok) {
      setNotice({ kind: 'error', text: `${LANG_LABEL[l]}: ${res.error}` });
      return false;
    }
    setEdits((prev) => ({ ...prev, [l]: { ...prev[l], sha: res.sha ?? prev[l].sha, dirty: false } }));
    return true;
  }

  function saveAll() {
    startTransition(async () => {
      setNotice(null);
      for (const l of dirtyLangs) if (!(await saveLang(l))) return;
      setNotice({ kind: 'ok', text: 'Dine rettelser er gemt i kladden. ✓' });
    });
  }

  function doPublish() {
    startTransition(async () => {
      setNotice(null);
      for (const l of dirtyLangs) if (!(await saveLang(l))) return setConfirm(null);
      const res = await publishDraft(pr); // redirects on success
      if (res && !res.ok) {
        setNotice({ kind: 'error', text: res.error });
        setConfirm(null);
      }
    });
  }

  function doReject() {
    startTransition(async () => {
      const res = await rejectDraft(pr);
      if (res && !res.ok) {
        setNotice({ kind: 'error', text: res.error });
        setConfirm(null);
      }
    });
  }

  function dropLink(path: string) {
    startTransition(async () => {
      const res = await removeBacklink(pr, path);
      if (res.ok) setRemovedLinks((r) => [...r, path]);
      setNotice(res.ok ? { kind: 'ok', text: res.message ?? 'Fjernet' } : { kind: 'error', text: res.error });
    });
  }

  const daTitle = articles.find((a) => a.lang === 'da')?.title ?? title;
  const figs = figureOutline(edit?.body ?? '');
  const tips = figs.length ? [] : suggestFigures(edit?.body ?? '');
  const adjust = kind === 'adjust';
  const openFindings = findings?.toReview?.length ?? 0;

  return (
    <div className="ws">
      <div className="wrap">
        <ol className="crumbs ws-crumbs">
          <li><Link href="/review">Redaktionen</Link></li>
          <li>{adjust ? 'Justering' : 'Kladde'} #{pr}</li>
        </ol>
        <h1 className="ws-title">{daTitle}</h1>
        <p className="ws-sub">
          Skrevet {new Date(createdAt).toLocaleDateString('da-DK', { day: 'numeric', month: 'long' })}
          {review?.topic?.primaryKeywordDa && <> · søgeord: <b>{review.topic.primaryKeywordDa}</b></>}
        </p>

        <div className="ws-grid">
          <div style={{ minWidth: 0 }}>
            <div className="ws-bar">
              <div className="rv-seg" role="group" aria-label="Sprog">
                {langs.map((l) => (
                  <button key={l} aria-pressed={l === lang} onClick={() => setLang(l)}>
                    <span className="led" />
                    {LANG_LABEL[l]}
                    {edits[l]?.dirty && <span className="dirty-dot">●</span>}
                  </button>
                ))}
              </div>
              <div className="rv-seg" role="group" aria-label="Visning">
                <button aria-pressed={mode === 'read'} onClick={() => setMode('read')}>Læs som på siden</button>
                <button aria-pressed={mode === 'edit'} onClick={() => setMode('edit')}>Ret teksten</button>
              </div>
            </div>

            {mode === 'read' ? (
              <div className="ws-read">
                <ArticlePreview
                  article={{ lang, title: edit.title, description: edit.description, date: article.date, pillar: article.pillar, faq: edit.faq }}
                  html={previewHtml}
                />
              </div>
            ) : (
              <Editor edit={edit} update={update} html={html[lang] ?? ''} hints={hints} lang={lang} />
            )}
          </div>

          <aside className="rack" aria-label="Tjekliste">
            {adjust && (
              <Unit title="Det skal justeres" led={adjustNotes.length ? 'on' : 'ok'} count={String(adjustNotes.length)}>
                {adjustNotes.length ? (
                  <ol>{adjustNotes.map((x, i) => <li key={i}>{x}</li>)}</ol>
                ) : (
                  <p>Ingen noter. Ret det, du vil, og udgiv.</p>
                )}
              </Unit>
            )}

            <Unit title="Sådan godkender du">
              <ol>
                {adjust ? (
                  <>
                    <li>Ret i <b>Ret teksten</b>. Tilføj figurer med <b>Indsæt figur</b>.</li>
                    <li>Husk den engelske version, så de to passer sammen.</li>
                    <li>Tjek resultatet i <b>Læs som på siden</b>.</li>
                    <li>Tryk <b>Udgiv rettelser</b>. Datoen bevares, »opdateret« sættes til i dag.</li>
                  </>
                ) : (
                  <>
                <li>Læs den danske artikel. Markeringer = tjek dem.</li>
                <li>Prøv figurerne. De virker som på siden.</li>
                <li>Ret direkte i <b>Ret teksten</b>, hvis noget skal ændres.</li>
                <li>Kig kort på den engelske version.</li>
                <li>Tryk <b>Udgiv på siden</b>. Den er live efter ca. 2 min.</li>
                  </>
                )}
              </ol>
            </Unit>

            <Unit title="Faktatjek" led={findings?.error ? 'rec' : openFindings ? 'on' : findings ? 'ok' : ''} count={openFindings ? `${openFindings} at tjekke` : undefined}>
              {!findings && <p>Ingen faktatjek-data for denne kladde.</p>}
              {findings?.error && <p style={{ color: '#F08A7C' }}>Faktatjekket fejlede. Tjek tallene ekstra grundigt.</p>}
              {findings && !findings.error && !findings.toReview.length && !findings.fixed.length && <p>Ingen problemer fundet.</p>}
              {findings?.toReview?.map((f, i) => (
                <div key={i} className="finding">
                  <span className="rv-label">Tjek denne · {verdictDa(f.verdict)}</span>
                  <q>{f.quote}</q>
                  <p style={{ marginTop: 6 }}>{f.explanation}</p>
                  {f.suggestion && f.suggestion !== 'remove' && <p>Forslag: {f.suggestion}</p>}
                  {f.suggestion === 'remove' && <p>Forslag: slet sætningen.</p>}
                </div>
              ))}
              {!!findings?.fixed?.length && (
                <details style={{ marginTop: 10 }}>
                  <summary>Rettet automatisk ({findings.fixed.length})</summary>
                  {findings.fixed.map((f, i) => (
                    <div key={i} className="finding fixed" style={{ paddingTop: 10 }}>
                      <q>{f.quote}</q>
                      <p style={{ marginTop: 6 }}>{f.explanation}</p>
                    </div>
                  ))}
                </details>
              )}
            </Unit>

            <Unit title="Figurer" led={figs.some((f) => !f.ok) ? 'rec' : figs.length ? 'ok' : ''} count={String(figs.length)}>
              {figs.length === 0 && (
                <p>
                  Ingen figurer i den {lang === 'da' ? 'danske' : 'engelske'} version.
                  {tips.length ? <> Forslag ud fra teksten: <b>{tips.slice(0, 2).map((t) => t.da).join(' og ')}</b>.</> : ' Lav en egen figur fra data'}
                  {' '}under <b>Ret teksten → Indsæt figur</b>.
                </p>
              )}
              {figs.map((f, i) => (
                <div key={i} className={`fig-row${f.ok ? '' : ' bad'}`}>
                  <span className="n">{f.ok ? `Fig. ${f.n}` : 'Fejl'}</span>
                  <div>
                    <div className="nm">{f.name}</div>
                    {f.kind === 'spec' && f.ok && <div style={{ fontSize: 12, color: 'var(--acc)' }}>Egen figur, tegnet fra data</div>}
                    {!f.ok && <div style={{ fontSize: 13, color: '#F08A7C' }}>{f.errors[0]}</div>}
                    {f.section && <div style={{ fontSize: 13 }}>under »{f.section}«</div>}
                    {lang === 'da' && review?.figures?.applied?.find((a) => a.section === f.section)?.why && (
                      <div style={{ fontSize: 13, color: 'var(--dim)' }}>Motoren: {review.figures.applied.find((a) => a.section === f.section)?.why}</div>
                    )}
                  </div>
                </div>
              ))}
              {review?.figures?.backlog && (
                <div className="finding">
                  <span className="rv-label">Figurønske til biblioteket</span>
                  <p><b>{review.figures.backlog.concept}</b>. {review.figures.backlog.why}</p>
                  {review.figures.backlog.interaction && <p style={{ fontSize: 13 }}>Idé: {review.figures.backlog.interaction}</p>}
                  <p style={{ fontSize: 13, color: 'var(--dim)' }}>Gemt i content-engine/data/figure-backlog.json, så den kan bygges til kommende artikler.</p>
                </div>
              )}
            </Unit>

            {backlinks.length > 0 && (
              <Unit title="Nye links i ældre artikler" count={String(backlinks.length - removedLinks.length)}>
                {backlinks.map((b) => (
                  <div key={b.path} className="finding">
                    <span className="rv-label" style={{ color: 'var(--dim)' }}>{b.lang.toUpperCase()} · {b.slug}</span>
                    {removedLinks.includes(b.path) ? (
                      <p>Fjernet.</p>
                    ) : (
                      <>
                        {b.added.slice(0, 2).map((line, i) => (
                          <p key={i} style={{ color: 'var(--ink)' }}>{line.replace(/\[([^\]]+)\]\([^)]+\)/g, '«$1»')}</p>
                        ))}
                        <button disabled={pending} onClick={() => dropLink(b.path)} className="linkbtn danger">Fjern dette link</button>
                      </>
                    )}
                  </div>
                ))}
              </Unit>
            )}

            {review?.topic?.whyNow && (
              <Unit title="Hvorfor dette emne">
                <p>{review.topic.whyNow}</p>
                {review.topic.angle && <p>{review.topic.angle}</p>}
              </Unit>
            )}

            {(review?.sources?.length || review?.videos?.length) && (
              <Unit title="Kilder" count={`${review?.sources?.length ?? 0} + ${review?.videos?.length ?? 0} video`}>
                <details>
                  <summary>Vis kilder</summary>
                  <ul style={{ margin: '8px 0 0', paddingLeft: 18 }}>
                    {review?.videos?.map((v) => (
                      <li key={v.url}>▶ <a href={v.url} target="_blank" rel="noreferrer">{v.title}</a></li>
                    ))}
                    {review?.sources?.map((s) => (
                      <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a></li>
                    ))}
                  </ul>
                </details>
              </Unit>
            )}
          </aside>
        </div>
      </div>

      <div className="ws-actions">
        <div className="wrap">
          <div className={`ws-status${notice ? (notice.kind === 'ok' ? ' ok' : ' err') : ''}`} role="status">
            <span className={`led ${notice ? (notice.kind === 'ok' ? 'ok' : 'rec') : dirtyLangs.length ? 'on' : 'ok'}`} />
            {notice ? notice.text : dirtyLangs.length ? 'Du har ændringer, der ikke er gemt.' : 'Klar til at blive udgivet, når du er tilfreds.'}
          </div>
          {dirtyLangs.length > 0 && (
            <button onClick={saveAll} disabled={pending} className="btn btn-line">{pending ? 'Gemmer…' : 'Gem ændringer'}</button>
          )}
          <button onClick={() => setConfirm('reject')} disabled={pending} className="btn btn-danger">Afvis</button>
          <button onClick={() => setConfirm('publish')} disabled={pending} className="btn btn-rec">
            {adjust ? (dirtyLangs.length ? 'Gem og udgiv rettelser' : 'Udgiv rettelser') : dirtyLangs.length ? 'Gem og udgiv' : 'Udgiv på siden'}
          </button>
        </div>
      </div>

      {confirm && (
        <div className="rv-modal" onClick={() => !pending && setConfirm(null)}>
          <div className="rv-box" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            {confirm === 'publish' ? (
              <>
                <div className="rv-label"><span className="led on" style={{ marginRight: 8 }} />Udgiv</div>
                <h1>{adjust ? 'Udgiv rettelserne?' : 'Udgiv artiklen?'}</h1>
                <p>
                  {adjust
                    ? 'Rettelserne i den danske og den engelske version bliver lagt live. Udgivelsesdatoen bevares, og artiklen markeres som opdateret i dag. Det tager ca. 2 minutter.'
                    : <>Den danske og den engelske version bliver lagt på frederikdinesen.com med dags dato
                  {backlinks.length - removedLinks.length > 0 ? ', sammen med de nye links i ældre artikler' : ''}. Det tager ca. 2 minutter.</>}
                </p>
              </>
            ) : (
              <>
                <div className="rv-label"><span className="led rec" style={{ marginRight: 8 }} />Afvis</div>
                <h1>Afvis kladden?</h1>
                <p>Artiklen bliver ikke udgivet, og emnet bliver ikke foreslået igen.</p>
              </>
            )}
            <div className="acts">
              <button onClick={() => setConfirm(null)} disabled={pending} className="btn btn-line">Fortryd</button>
              <button onClick={confirm === 'publish' ? doPublish : doReject} disabled={pending} className={`btn ${confirm === 'publish' ? 'btn-rec' : 'btn-rec-red'}`}>
                {pending ? 'Et øjeblik…' : confirm === 'publish' ? 'Ja, udgiv' : 'Ja, afvis'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function verdictDa(v: string) {
  return v === 'wrong' ? 'muligvis forkert' : v === 'misleading' ? 'kan misforstås' : 'ingen kilde fundet';
}

function Unit({ title, led, count, children }: { title: string; led?: string; count?: string; children: React.ReactNode }) {
  return (
    <section className="unit">
      <h2 className="unit-h">
        {led !== undefined && <span className={`led ${led}`} />}
        {title}
        {count && <span className="count">{count}</span>}
      </h2>
      <div className="unit-b">{children}</div>
    </section>
  );
}

function Editor({
  edit,
  update,
  html,
  hints,
  lang,
}: {
  edit: EditState;
  update: (p: Partial<EditState>) => void;
  html: string;
  hints: string[];
  lang: Lang;
}) {
  const [panel, setPanel] = useState<null | 'help' | 'figures'>(null);
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const used = figuresIn(edit.body);

  /** Put a block on its own line after the line the cursor is in (or at the end). */
  function insertFigure(id: string) {
    insertBlock(figureMarker(id, lang));
  }
  function insertSpec(type: string) {
    const tpl = SPEC_TEMPLATES[type as keyof typeof SPEC_TEMPLATES];
    insertBlock(`\`\`\`${lang === 'da' ? 'figur' : 'figure'}\n${JSON.stringify(tpl, null, 2)}\n\`\`\``);
  }
  function insertBlock(marker: string) {
    const el = bodyRef.current;
    const body = edit.body;
    const caret = el && document.activeElement === el ? el.selectionEnd : el?.selectionEnd ?? body.length;
    const eol = body.indexOf('\n', caret);
    const at = eol === -1 ? body.length : eol;
    const before = body.slice(0, at).replace(/\s+$/, '');
    const after = body.slice(at).replace(/^\s+/, '');
    const next = `${before}\n\n${marker}\n\n${after}`.replace(/\n+$/, '\n');
    update({ body: next });
    setPanel(null);
    requestAnimationFrame(() => {
      if (!el) return;
      const pos = before.length + 2 + marker.length;
      el.focus();
      el.setSelectionRange(pos, pos);
    });
  }

  return (
    <div className="ed">
      {hints.length > 0 && (
        <ul className="ed-hints">
          {hints.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}

      <label>
        <span className="lbl-t">Titel <span>{edit.title.length} tegn</span></span>
        <input type="text" className="title-in" value={edit.title} onChange={(e) => update({ title: e.target.value })} />
      </label>

      <label>
        <span className="lbl-t">Beskrivelse (vises i Google) <span>{edit.description.length} tegn · bedst 140–160</span></span>
        <textarea rows={3} value={edit.description} onChange={(e) => update({ description: e.target.value })} />
      </label>

      <div className="lbl">
        <span className="lbl-t">Tekst <span>{edit.body.trim().split(/\s+/).filter(Boolean).length} ord</span></span>
        <div className="ed-tools">
          <button className="acc" aria-expanded={panel === 'figures'} onClick={() => setPanel((p) => (p === 'figures' ? null : 'figures'))}>
            ◧ Indsæt figur
          </button>
          <button aria-expanded={panel === 'help'} onClick={() => setPanel((p) => (p === 'help' ? null : 'help'))}>Hjælp til formatering</button>
        </div>
        {panel === 'figures' && (
          <div className="picker">
            <div className="picker-h">Figuren sættes ind på sin egen linje efter den linje, markøren står i. 1–3 pr. artikel.</div>
            <div className="picker-sub">Færdige figurer</div>
            <ul>
              {FIGURE_CATALOG.map((f) => (
                <li key={f.id}>
                  <button disabled={used.includes(f.id)} onClick={() => insertFigure(f.id)}>
                    <b>{f.da} <code>{f.id}</code></b>
                    <small>{used.includes(f.id) ? 'Er allerede i artiklen.' : f.hintDa}</small>
                  </button>
                </li>
              ))}
            </ul>
            <div className="picker-sub">Lav en ny figur fra data <span>indsætter en skabelon: ret tallene og teksten, så den passer til artiklen</span></div>
            <ul>
              {SPEC_TYPES.map((t) => (
                <li key={t.type}>
                  <button onClick={() => insertSpec(t.type)}>
                    <b>{t.da} <code>{t.type}</code></b>
                    <small>{t.hintDa}</small>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        {panel === 'help' && (
          <div className="ed-help">
            <span>## Overskrift</span>
            <span>**fed tekst**</span>
            <span>* punkt i en liste</span>
            <span>1. nummereret punkt</span>
            <span>&gt; **Pro tip:** citatboks</span>
            <span>[linktekst](/blog/artikel)</span>
            <span>{figureMarker('id', lang)} på egen linje</span>
            <span>Tom linje = nyt afsnit</span>
          </div>
        )}
        <div className="ed-body">
          <textarea ref={bodyRef} data-editor="body" value={edit.body} onChange={(e) => update({ body: e.target.value })} spellCheck lang={lang} />
          <div className="ed-pv">
            <div className="rv-label" style={{ marginBottom: 16 }}>Forhåndsvisning · med figurer</div>
            <ArticleBody html={html} lang={lang} preview />
          </div>
        </div>
      </div>

      <div className="lbl">
        <span className="lbl-t">FAQ (spørgsmål og svar under artiklen) <span>{edit.faq.length} / 8</span></span>
        <div className="faq-ed">
          {edit.faq.map((f, i) => (
            <div key={i} className="q">
              <span className="n">Q{i + 1}</span>
              <input
                type="text"
                value={f.question}
                placeholder="Spørgsmål"
                onChange={(e) => update({ faq: edit.faq.map((x, j) => (j === i ? { ...x, question: e.target.value } : x)) })}
              />
              <textarea
                rows={3}
                value={f.answer}
                placeholder="Svar"
                onChange={(e) => update({ faq: edit.faq.map((x, j) => (j === i ? { ...x, answer: e.target.value } : x)) })}
              />
              <div>
                <button onClick={() => update({ faq: edit.faq.filter((_, j) => j !== i) })} className="linkbtn danger">Fjern spørgsmål</button>
              </div>
            </div>
          ))}
          {edit.faq.length < 8 && (
            <div>
              <button onClick={() => update({ faq: [...edit.faq, { question: '', answer: '' }] })} className="btn btn-line" style={{ minHeight: 42, fontSize: 14 }}>
                + Tilføj spørgsmål
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
