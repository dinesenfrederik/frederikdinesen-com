#!/usr/bin/env node
/**
 * The content engine for a local Claude Code session (no Anthropic or Gemini API keys).
 *
 * In GitHub Actions, run.mjs calls the Gemini and Claude APIs. Here the session itself is the
 * writer, and Gemini takes part as an agent (Antigravity in T3 Code). This script does every step
 * that needs no model: signals, prompts, ranking, slugs, all checks, figure splicing, files,
 * sitemap, backlinks, review-hub records and the pull request. The procedure lives in
 * .claude/skills/ugens-artikel/SKILL.md.
 *
 *   node src/session.mjs prepare [--topic "…" | --idea <id>] [--force]
 *                                                         signals + history -> scout prompt. Without
 *                                                         --topic: a hub idea marked "write now" in the
 *                                                         last hours, else the oldest unused one.
 *   node src/session.mjs prompt <name> [--videos f]       write a filled prompt: video, research, writer-da,
 *                                                         sparring-1, sparring-2, factcheck, revise, figures,
 *                                                         writer-en, backlinks
 *   node src/session.mjs pick <candidates.json>           rank Gemini's candidates, fix topic + slugs
 *   node src/session.mjs research <brief.md> [--sources f] [--videos f]
 *   node src/session.mjs check da|en                      validate .out/session/<lang>.md
 *   node src/session.mjs factcheck <findings.json>        keep findings whose quote is in da.md
 *   node src/session.mjs figures <plan.json> [--drop-invalid]   splice figures into da.md
 *   node src/session.mjs finalize [--backlinks edits.json]
 *   node src/session.mjs pr [--dry-run]                   branch, commit, push, open the draft PR
 *   node src/session.mjs status                           where the run is
 *
 * Everything for one run lives in .out/session/ (git-ignored).
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseArgs } from 'node:util';
import { loadExistingPosts } from './existing.mjs';
import { syncHistory } from './history.mjs';
import { collectSignals } from './signals.mjs';
import { pickTopics, uniqueSlug } from './topics.mjs';
import { validateArticle } from './validate.mjs';
import { applyFigurePlan, buildFigurePrompt, recordBacklog } from './figures.mjs';
import { addToSitemap, applyBacklink, backlinkCandidates, touchSitemap, writeArticleFile } from './publish.mjs';
import { writeDraftRecords, writeRunOutputs } from './report.mjs';
import { buildFactcheckPrompt, buildResearchPrompt, buildScoutPrompt, buildVideoPrompt, parseCandidates, parseFindings } from './gemini.mjs';
import { buildBacklinkPrompt, buildRevisePrompt, buildWriterTask, filterBacklinkEdits, writerSystemText } from './claude.mjs';
import { readyMail } from './notify.mjs';
import { ENGINE_DIR, extractJson, loadConfig, log, readJson, readPrompt, resolveFromEngine, resolveSourceUrls, today, warn, writeJson } from './util.mjs';

const FOOTER = '_Skrevet i en lokal Claude Code-session: Gemini (Antigravity) researcher og faktatjekker, Claude skriver._';
const DIR = resolveFromEngine('.out/session');
const REPO = path.resolve(ENGINE_DIR, '..');
const config = loadConfig();

const { values: opts, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    topic: { type: 'string', default: '' },
    idea: { type: 'string', default: '' },
    force: { type: 'boolean', default: false },
    videos: { type: 'string' },
    sources: { type: 'string' },
    backlinks: { type: 'string' },
    'drop-invalid': { type: 'boolean', default: false },
    'dry-run': { type: 'boolean', default: false },
  },
});
const [cmd, arg] = positionals;

// ---------------------------------------------------------------------------
const file = (name) => path.join(DIR, name);
const rel = (p) => path.relative(process.cwd(), p) || p;
const loadState = () => readJson('.out/session/state.json', null) ?? die('No session yet. Run: node src/session.mjs prepare');
const saveState = (s) => writeJson('.out/session/state.json', s);
const readText = (p) => fs.readFileSync(path.resolve(p), 'utf8');
const readModelJson = (p) => extractJson(readText(p)); // tolerates ```json fences and prose around it

function die(message) {
  console.error(`\nSTOP: ${message}`);
  process.exit(1);
}

function writePrompt(name, text) {
  fs.mkdirSync(DIR, { recursive: true });
  fs.writeFileSync(file(name), text.trim() + '\n');
  log(`prompt written: ${rel(file(name))} (${text.length} chars)`);
}

const history = () => syncHistory(readJson('data/history.json', []), readJson('.out/pr-history.json', []));
const pillarOf = (s) => config.pillars.find((p) => p.id === s.topic.pillar);
const expected = (s, lang) => ({
  lang,
  date: s.date,
  pillar: lang === 'da' ? pillarOf(s).da : pillarOf(s).en,
  alternateSlug: lang === 'da' ? s.slugEn : s.slugDa,
  minWords: config.run.minWordsPerArticle,
});
const draft = (lang) => (fs.existsSync(file(`${lang}.md`)) ? readText(file(`${lang}.md`)) : die(`.out/session/${lang}.md is missing`));

function needs(s, ...keys) {
  for (const k of keys) if (s[k] === undefined) die(`step "${k}" is not done yet (see: node src/session.mjs status)`);
}

function printCheck(lang, r) {
  console.log(`\n${lang.toUpperCase()}: ${r.ok ? 'OK' : 'FAILED'} · ${r.wordCount ?? '?'} words`);
  for (const e of r.errors) console.log(`  ERROR ${e}`);
  for (const w of r.warnings) console.log(`  warn  ${w}`);
}

// ---------------------------------------------------------------------------
const PROMPTS = {
  // Gemini: watch or read one video's material for the article.
  video: (s) => buildVideoPrompt(s.topic),
  // Gemini: grounded research brief.
  research: (s) => buildResearchPrompt({ topic: s.topic, videoNotes: opts.videos ? readModelJson(opts.videos) : s.videoNotes ?? [] }),
  // The session writes the Danish article from these instructions.
  'writer-da': (s) => writerPrompt(s, 'da'),
  // The session adapts the Danish article (with figures) to English.
  'writer-en': (s) => writerPrompt(s, 'en', draft('da')),
  // Gemini: second opinion on angle and outline (the session writes .out/session/outline.md first).
  'sparring-1': (s) => sparringPrompt(1, [
    `## Round 1 input\n\n### Topic\n${JSON.stringify(pickFields(s.topic), null, 2)}`,
    `### Planned angle and outline\n${fs.existsSync(file('outline.md')) ? readText(file('outline.md')) : die('write .out/session/outline.md first')}`,
    `### Research brief\n${readText(s.brief ?? die('run research first'))}`,
  ]),
  // Gemini: style and readability review of the Danish draft.
  'sparring-2': () => sparringPrompt(2, [`## Round 2 input: the Danish draft\n\n${draft('da')}`]),
  // Gemini: fact-check the Danish master.
  factcheck: () => buildFactcheckPrompt(draft('da')),
  // The session applies high-confidence findings.
  revise: (s) => buildRevisePrompt({ markdown: draft('da'), findings: s.factCheck?.fixed ?? die('run factcheck first') }),
  // The session designs the figures (returns a plan, never a rewritten article).
  figures: () => buildFigurePrompt(draft('da')),
  // The session proposes small link edits in older articles.
  backlinks: (s) => backlinkPrompt(s),
};

const pickFields = (t) => ({ titleDa: t.titleDa, titleEn: t.titleEn, pillar: t.pillar, primaryKeywordDa: t.primaryKeywordDa, primaryKeywordEn: t.primaryKeywordEn, secondaryKeywords: t.secondaryKeywords, searchIntent: t.searchIntent, angle: t.angle, whyNow: t.whyNow });

function sparringPrompt(round, input) {
  return `${readPrompt('sparring.md').replace('{INPUT}', input.join('\n\n'))}\n\nThis is round ${round}. Answer only round ${round}.`;
}

function writerPrompt(s, lang, sourceArticle) {
  needs(s, 'brief');
  const internalLinks = loadExistingPosts(config).filter((p) => p.lang === lang);
  const e = expected(s, lang);
  const task = buildWriterTask({
    lang, topic: s.topic, brief: readText(s.brief), pillarName: e.pillar, date: s.date,
    alternateSlug: e.alternateSlug, internalLinks, sourceArticle,
  });
  return `${writerSystemText(config, lang)}\n\n# The request\n\n${task}\n\nSave the finished file as content-engine/.out/session/${lang}.md, then run: node src/session.mjs check ${lang}`;
}

function backlinkPrompt(s) {
  const parts = [];
  for (const lang of ['da', 'en']) {
    const slug = lang === 'da' ? s.slugDa : s.slugEn;
    const newPath = `${config.site.blogPath[lang]}${slug}`;
    const r = validateArticle(draft(lang), { ...expected(s, lang), figuresFrom: lang === 'en' ? draft('da') : undefined });
    const candidates = backlinkCandidates(config, lang, { newPath, newSlug: slug, pillar: expected(s, lang).pillar, max: config.run.backlinksPerArticle ?? 2 });
    if (!candidates.length) continue;
    parts.push(
      `# ${lang.toUpperCase()}\n`,
      buildBacklinkPrompt({ lang, candidates, newArticle: { title: r.data?.title, description: r.data?.description, path: newPath } }),
    );
  }
  if (!parts.length) return 'No older articles to link from. Skip backlinks.';
  return `${parts.join('\n\n')}\n\nCombine both answers into ONE JSON array and add "lang": "da" or "en" to every edit. Save it as content-engine/.out/session/backlinks.json.`;
}

// ---------------------------------------------------------------------------
/** A run counts as busy for this long after it started, unless it reached the PR step. */
const LOCK_HOURS = 4;

/** Hub ideas (data/ideas.json) not yet used by any draft PR (marker `<!-- idea:<id> -->`). */
function openIdeas(prs) {
  const used = new Set(prs.flatMap((pr) => [...(pr.body ?? '').matchAll(/<!-- idea:([a-z0-9-]+) -->/g)].map((m) => m[1])));
  return readJson('data/ideas.json', []).filter((i) => i?.id && i?.topic && !used.has(i.id)).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

async function prepare() {
  const previous = readJson('.out/session/state.json', null);
  if (previous && !previous.pr && !opts.force && Date.now() - new Date(previous.startedAt).getTime() < LOCK_HOURS * 36e5) {
    die(`another run started ${previous.startedAt} and has not finished (${previous.topic?.titleDa ?? 'no topic yet'}). Wait for it, or add --force if it died.`);
  }
  fs.rmSync(DIR, { recursive: true, force: true });
  fs.mkdirSync(DIR, { recursive: true });
  let prs = [];
  try {
    const raw = execFileSync('gh', ['pr', 'list', '--label', 'content-engine', '--state', 'all', '--limit', '200', '--json', 'title,state,body'], { cwd: REPO, encoding: 'utf8' });
    fs.writeFileSync(resolveFromEngine('.out/pr-history.json'), raw);
    prs = JSON.parse(raw);
  } catch (e) {
    warn(`could not read the draft PRs with gh (${e.message.split('\n')[0]}); history may miss rejected topics`);
  }
  const ideas = openIdeas(prs);
  let idea = null;
  if (opts.idea) {
    if (!/^[a-z0-9-]{6,40}$/.test(opts.idea)) die('invalid idea id');
    idea = ideas.find((i) => i.id === opts.idea) ?? die(`idea ${opts.idea} is not in data/ideas.json or was already used`);
  } else if (!opts.topic.trim()) {
    // An idea Frederik asked to have written now (hub: "Skriv den med det samme") goes first,
    // newest click first; otherwise the oldest waiting idea. Webhook runs get no request data,
    // so this is how they find the idea that was clicked.
    const now = ideas
      .filter((i) => i.startedAt && Date.now() - new Date(i.startedAt).getTime() < LOCK_HOURS * 36e5)
      .sort((a, b) => b.startedAt.localeCompare(a.startedAt));
    idea = now[0] ?? ideas[0] ?? null;
  }
  if (idea) log(`using hub idea ${idea.id}: ${idea.topic}${ideas.length > 1 ? ` (${ideas.length - 1} more waiting)` : ''}`);
  const ideaTopic = idea ? `${idea.topic}${idea.note ? ` (Frederik's notes on the angle: ${idea.note})` : ''}` : '';
  const existing = loadExistingPosts(config);
  const h = history();
  const forcedTopic = opts.topic.trim() || ideaTopic;
  const signals = forcedTopic
    ? { autocomplete: [], reddit: [], news: [], youtube: [], searchConsole: [] }
    : await collectSignals(config);
  writeJson('.out/signals.json', signals);
  const count = forcedTopic ? 1 : config.run.candidatesPerScan;
  writePrompt('scout-prompt.md', buildScoutPrompt({ config, signals, existing, history: h, count, forcedTopic }));
  saveState({ date: today(), forcedTopic, ideaId: idea?.id ?? null, startedAt: new Date().toISOString() });
  log(`${existing.length} published posts, ${h.length} topics in history (${h.filter((x) => x.status === 'rejected').length} rejected)`);
}

function pick() {
  const s = loadState();
  if (!arg) die('usage: pick <candidates.json>');
  const candidates = parseCandidates(readModelJson(arg));
  if (!candidates.length) die('no valid candidates in the file (see warnings)');
  const { ranked, picks } = pickTopics(candidates, loadExistingPosts(config), history(), { count: 1, forcedTopic: s.forcedTopic });
  writeJson('data/topic-candidates.json', { scannedAt: today(), candidates: ranked });
  console.log('\nTopic candidates:');
  for (const c of ranked) console.log(`  ${String(c.score).padStart(3)}  [${c.pillar}] ${c.titleDa} / ${c.titleEn}${c.duplicateOf ? `  (duplicate of "${c.duplicateOf}")` : ''}`);
  const topic = picks[0] ?? die('every candidate duplicates an existing or rejected topic');
  const next = { ...s, topic, ranked, slugDa: uniqueSlug(config, 'da', topic.slugDa || topic.titleDa), slugEn: uniqueSlug(config, 'en', topic.slugEn || topic.titleEn) };
  saveState(next);
  console.log(`\nPicked: ${topic.titleDa}\n  score ${topic.score} · pillar ${topic.pillar} · slugs ${next.slugDa} / ${next.slugEn}\n  angle: ${topic.angle}\n  youtube: ${topic.youtubeQuery}`);
}

async function research() {
  const s = loadState();
  needs(s, 'topic');
  if (!arg) die('usage: research <brief.md> [--sources sources.json] [--videos videos.json]');
  const brief = readText(arg).trim();
  if (brief.length < 800) die(`the brief is only ${brief.length} chars; ask Gemini for the full brief`);
  const sources = opts.sources ? await resolveSourceUrls(readModelJson(opts.sources).filter((x) => x?.url)) : [];
  const videoNotes = opts.videos ? readModelJson(opts.videos).filter((v) => v?.url) : [];
  fs.writeFileSync(file('brief.md'), brief + '\n');
  saveState({ ...s, brief: file('brief.md'), sources, videoNotes });
  log(`brief saved (${brief.length} chars, ${sources.length} sources, ${videoNotes.length} videos)`);
  if (!sources.length) warn('no sources given; the PR will list none');
}

function check() {
  const s = loadState();
  needs(s, 'topic');
  const lang = arg;
  if (!['da', 'en'].includes(lang)) die('usage: check da|en');
  const r = validateArticle(draft(lang), { ...expected(s, lang), figuresFrom: lang === 'en' ? draft('da') : undefined });
  printCheck(lang, r);
  if (!r.ok) process.exit(1);
}

function factcheck() {
  const s = loadState();
  if (!arg) die('usage: factcheck <findings.json>');
  const findings = parseFindings(readModelJson(arg), draft('da'));
  const fc = { fixed: findings.filter((f) => f.confidence === 'high'), toReview: findings.filter((f) => f.confidence !== 'high') };
  saveState({ ...s, factCheck: fc });
  console.log(`\nFact-check: ${fc.fixed.length} sure (fix them in da.md), ${fc.toReview.length} unsure (listed for Frederik)`);
  for (const f of fc.fixed) console.log(`  FIX    [${f.verdict}] "${f.quote}"\n         ${f.explanation}\n         -> ${f.suggestion}`);
  for (const f of fc.toReview) console.log(`  REVIEW [${f.verdict}] "${f.quote}"\n         ${f.explanation}`);
}

function figures() {
  const s = loadState();
  needs(s, 'topic');
  if (!arg) die('usage: figures <plan.json> [--drop-invalid]');
  const plan = readModelJson(arg);
  const da = draft('da');
  const result = applyFigurePlan(da, plan, { dropInvalid: opts['drop-invalid'] });
  if (result.errors.length) {
    console.log('\nThe figure plan failed these checks (fix the plan and run again, or add --drop-invalid):');
    for (const e of result.errors) console.log(`  - ${e}`);
    process.exit(1);
  }
  const r = validateArticle(result.markdown, expected(s, 'da'));
  if (!r.ok) {
    printCheck('da', r);
    die('the article fails validation with these figures');
  }
  fs.writeFileSync(file('da.md'), result.markdown);
  const backlog = plan.backlog ?? null;
  if (backlog && recordBacklog(backlog, { slug: s.slugDa, date: s.date })) log(`figure wish recorded: ${backlog.concept}`);
  saveState({ ...s, figures: { applied: result.applied, backlog, warnings: result.warnings } });
  log(`figures inserted: ${result.applied.map((f) => (f.kind === 'catalog' ? f.id : f.spec.type)).join(', ') || 'none'}`);
  for (const w of result.warnings) warn(w);
}

function finalize() {
  const s = loadState();
  needs(s, 'topic', 'brief', 'factCheck');
  const pillar = pillarOf(s);
  const da = validateArticle(draft('da'), expected(s, 'da'));
  const en = validateArticle(draft('en'), { ...expected(s, 'en'), figuresFrom: draft('da') });
  printCheck('da', da);
  printCheck('en', en);
  if (!da.ok || !en.ok) die('fix the errors above first');
  const unfixed = s.factCheck.fixed.filter((f) => draft('da').includes(f.quote));
  if (unfixed.length) die(`these sure fact-check findings are still in da.md:\n${unfixed.map((f) => `  - "${f.quote}"`).join('\n')}`);

  const files = [writeArticleFile(config, 'da', s.slugDa, draft('da')), writeArticleFile(config, 'en', s.slugEn, draft('en'))];
  addToSitemap(config, { daSlug: s.slugDa, enSlug: s.slugEn, date: s.date });

  const backlinks = [];
  for (const edit of opts.backlinks ? readModelJson(opts.backlinks) : []) {
    const lang = edit?.lang;
    if (!['da', 'en'].includes(lang)) { warn('backlink edit without "lang", skipped'); continue; }
    const newPath = `${config.site.blogPath[lang]}${lang === 'da' ? s.slugDa : s.slugEn}`;
    if (!filterBacklinkEdits([edit], newPath).length) { warn(`backlink edit for ${edit.slug} does not link ${newPath}, skipped`); continue; }
    const f = applyBacklink(config, lang, edit, newPath);
    if (!f) { warn(`backlink edit for ${lang}/${edit.slug} rejected (sentence not found exactly once, or edit too big)`); continue; }
    backlinks.push({ ...edit, file: f });
    touchSitemap(config, `${config.site.blogPath[lang]}${edit.slug}`, s.date);
  }

  const result = {
    topic: s.topic, pillar, date: s.date, slugDa: s.slugDa, slugEn: s.slugEn, files,
    da: { ...da, markdown: draft('da') }, en: { ...en, markdown: draft('en') },
    brief: readText(s.brief), sources: s.sources ?? [], videoNotes: s.videoNotes ?? [],
    factCheck: s.factCheck, backlinks, figures: s.figures ?? { applied: [], backlog: null, warnings: ['no figure step ran'] },
  };
  result.briefPath = writeDraftRecords(result);
  const { title } = writeRunOutputs(config, [result], s.ranked ?? [s.topic], { history: history(), footer: FOOTER });
  // Marks the hub idea as used (the hub and later runs look for this marker in draft PR bodies).
  if (s.ideaId) fs.appendFileSync(resolveFromEngine('.out/pr-body.md'), `\n\nSkrevet ud fra en idé fra idébanken.\n<!-- idea:${s.ideaId} -->\n`);
  saveState({ ...s, finalized: { title, files, backlinks: backlinks.length } });
  log(`finalized: ${title}\n  ${files.join('\n  ')}${backlinks.length ? `\n  + ${backlinks.length} backlink edit(s)` : ''}`);
}

function pr() {
  const s = loadState();
  needs(s, 'finalized');
  const out = (n) => fs.readFileSync(resolveFromEngine(`.out/${n}`), 'utf8').trim();
  const branch = out('branch.txt');
  const title = out('pr-title.txt');
  const run = (cmdName, args) => {
    if (opts['dry-run']) return console.log(`[dry-run] ${cmdName} ${args.join(' ')}`), '';
    return execFileSync(cmdName, args, { cwd: REPO, encoding: 'utf8' }).trim();
  };
  run('git', ['checkout', '-b', branch]);
  run('git', ['add', 'content/blog', 'sitemap.xml', 'content-engine/data']);
  run('git', ['commit', '-m', title]);
  run('git', ['push', '-u', 'origin', branch]);
  try { run('gh', ['label', 'create', 'content-engine', '--color', 'B45309', '--description', 'Drafts from the content engine']); } catch { /* exists */ }
  const url = run('gh', ['pr', 'create', '--title', title, '--body-file', resolveFromEngine('.out/pr-body.md'), '--label', 'content-engine']);
  const prNumber = url.split('/').pop() || '0';
  const mail = readyMail({ ...readJson('.out/notify.json', { drafts: [] }), prNumber, baseUrl: config.site.baseUrl });
  writeJson('.out/session/email.json', { subject: mail.subject, text: mail.text, reviewUrl: `${config.site.baseUrl}/review/${prNumber}` });
  fs.writeFileSync(file('email.html'), mail.html);
  if (!opts['dry-run']) saveState({ ...s, pr: { url, prNumber, branch } });
  log(`PR: ${url || '(dry run)'}\n  review hub: ${config.site.baseUrl}/review/${prNumber}\n  e-mail text: ${rel(file('email.json'))}`);
}

function status() {
  const s = readJson('.out/session/state.json', null);
  if (!s) return console.log('No session yet.');
  const steps = [
    ['prepare', true], ['pick', s.topic], ['research', s.brief], ['da.md', fs.existsSync(file('da.md'))],
    ['factcheck', s.factCheck], ['figures', s.figures], ['en.md', fs.existsSync(file('en.md'))], ['finalize', s.finalized], ['pr', s.pr],
  ];
  console.log(`Session ${s.date}${s.topic ? `: ${s.topic.titleDa}` : ''}${s.ideaId ? ` (hub idea ${s.ideaId})` : ''}`);
  for (const [name, done] of steps) console.log(`  ${done ? '✓' : '·'} ${name}`);
}

// ---------------------------------------------------------------------------
const COMMANDS = {
  prepare, pick, research, check, factcheck, figures, finalize, pr, status,
  prompt: () => {
    const make = PROMPTS[arg] ?? die(`usage: prompt <${Object.keys(PROMPTS).join('|')}>`);
    writePrompt(`${arg}-prompt.md`, make(loadState()));
  },
};

const handler = COMMANDS[cmd];
if (!handler) {
  console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').match(/\/\*\*([\s\S]*?)\*\//)[1].replace(/^ \* ?/gm, ''));
  process.exit(cmd ? 1 : 0);
}
await handler();
