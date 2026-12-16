#!/usr/bin/env node
/**
 * FD Sound Labs content engine.
 *
 *   node src/run.mjs                 scan trends -> pick topic(s) -> research -> write DA+EN -> save files
 *   node src/run.mjs --scan-only     only scan and score topic ideas (writes data/topic-candidates.json)
 *   node src/run.mjs --signals-only  only collect raw trend signals (no AI calls), for debugging sources
 *   node src/run.mjs --topic "…"     skip the scan and write about this topic (env FORCED_TOPIC works too)
 *   node src/run.mjs --count 2       draft 2 articles this run
 *   node src/run.mjs --mock          offline dry run with fixture data (no API keys, no network)
 *
 * Output for the GitHub workflow lands in .out/ (PR title/body/branch name).
 */
import fs from 'node:fs';
import { parseArgs } from 'node:util';
import { searchYoutube } from './sources/youtube.mjs';
import { collectSignals } from './signals.mjs';
import { loadExistingPosts } from './existing.mjs';
import { addToSitemap, applyBacklink, backlinkCandidates, touchSitemap, writeArticleFile } from './publish.mjs';
import { syncHistory } from './history.mjs';
import { pickTopics, uniqueSlug } from './topics.mjs';
import { writeDraftRecords, writeRunOutputs } from './report.mjs';
import { loadConfig, log, readJson, resolveFromEngine, resolveSourceUrls, today, warn, writeJson } from './util.mjs';
import * as mock from './mock.mjs';
import { validateArticle } from './validate.mjs';
import { recordBacklog } from './figures.mjs';

const { values: args } = parseArgs({
  options: {
    'scan-only': { type: 'boolean', default: false },
    'signals-only': { type: 'boolean', default: false },
    topic: { type: 'string', default: process.env.FORCED_TOPIC || '' },
    count: { type: 'string' },
    mock: { type: 'boolean', default: false },
    'no-write-history': { type: 'boolean', default: false },
  },
});

const config = loadConfig();
const count = Math.max(1, Number(args.count || process.env.ARTICLE_COUNT || config.run.articlesPerRun));
const forcedTopic = args.topic.trim();
const OUT = resolveFromEngine('.out');
fs.mkdirSync(OUT, { recursive: true });

const ai = args.mock ? mock : { ...(await import('./gemini.mjs')), ...(await import('./claude.mjs')) };

// ---------------------------------------------------------------------------
/** History = topics already drafted by this engine, with statuses synced from the draft PRs. */
function loadHistory() {
  return syncHistory(readJson('data/history.json', []), readJson('.out/pr-history.json', []));
}

// ---------------------------------------------------------------------------
async function draftArticle(topic, existing) {
  const pillar = config.pillars.find((p) => p.id === topic.pillar);
  const date = today();
  const slugDa = uniqueSlug(config, 'da', topic.slugDa || topic.titleDa);
  const slugEn = uniqueSlug(config, 'en', topic.slugEn || topic.titleEn);

  // Research: YouTube videos -> Gemini watches them -> grounded web research brief.
  let videos = [];
  if (!args.mock) {
    try {
      videos = process.env.YOUTUBE_API_KEY
        ? await searchYoutube(topic.youtubeQuery, { maxResults: 8 })
        : await ai.findVideosViaSearch({ config, query: topic.youtubeQuery });
    } catch (e) {
      warn(`video search failed: ${e.message}`);
    }
  }
  const videoNotes = await ai.analyzeVideos({ config, topic, videos });
  const research = await ai.researchTopic({ config, topic, videoNotes });
  const brief = research.brief;
  const sources = await resolveSourceUrls(research.sources);

  const linksFor = (lang) => existing.filter((p) => p.lang === lang);
  const da = await ai.writeArticle({
    config, lang: 'da', topic, brief, pillarName: pillar.da, date, alternateSlug: slugEn, internalLinks: linksFor('da'),
  });

  // Fact-check the Danish master with Google Search. High-confidence problems are fixed
  // automatically (and listed in the PR); medium-confidence ones are listed for Frederik to judge.
  const factCheck = { fixed: [], toReview: [], sources: [] };
  if (config.run.factCheck !== false) {
    try {
      const fc = await ai.factCheck({ config, markdown: da.markdown });
      factCheck.sources = await resolveSourceUrls(fc.sources);
      factCheck.fixed = fc.findings.filter((f) => f.confidence === 'high');
      factCheck.toReview = fc.findings.filter((f) => f.confidence !== 'high');
      log(`Fact-check: ${factCheck.fixed.length} to fix, ${factCheck.toReview.length} to review`);
      if (factCheck.fixed.length) {
        const revised = await ai.reviseArticle({
          config, lang: 'da', markdown: da.markdown, findings: factCheck.fixed,
          expected: { lang: 'da', date, pillar: pillar.da, alternateSlug: slugEn, minWords: config.run.minWordsPerArticle },
        });
        Object.assign(da, revised);
      }
    } catch (e) {
      warn(`fact-check failed, continuing without it: ${e.message}`);
      factCheck.error = e.message;
    }
  }

  // Figure designer: plan and insert 1–3 figures into the checked Danish text (FIGURES.md).
  // The English writer then keeps the same figures, so DA and EN always match.
  const figures = { applied: [], backlog: null, warnings: [] };
  try {
    const fig = await ai.designFigures({ config, markdown: da.markdown });
    const check = validateArticle(fig.markdown, {
      lang: 'da', date, pillar: pillar.da, alternateSlug: slugEn, minWords: config.run.minWordsPerArticle,
    });
    if (check.ok) {
      Object.assign(da, check, { markdown: fig.markdown });
      Object.assign(figures, { applied: fig.applied, backlog: fig.backlog, warnings: fig.warnings });
      log(`Figures: ${fig.applied.map((f) => (f.kind === 'catalog' ? f.id : f.spec.type)).join(', ') || 'none'}`);
      if (fig.backlog && recordBacklog(fig.backlog, { slug: slugDa, date })) log(`Figure wish recorded: ${fig.backlog.concept}`);
    } else {
      figures.warnings.push(`figures not inserted: ${check.errors.join('; ')}`);
    }
  } catch (e) {
    warn(`figure design failed, continuing without new figures: ${e.message}`);
    figures.warnings.push(`figure design failed: ${e.message}`);
  }
  for (const w of figures.warnings) warn(`[figures] ${w}`);

  const en = await ai.writeArticle({
    config, lang: 'en', topic, brief, pillarName: pillar.en, date, alternateSlug: slugDa, internalLinks: linksFor('en'),
    sourceArticle: da.markdown,
  });

  for (const [lang, r] of [['da', da], ['en', en]]) {
    if (!r.ok) throw new Error(`${lang} draft failed validation: ${r.errors.join('; ')}`);
  }
  const files = [writeArticleFile(config, 'da', slugDa, da.markdown), writeArticleFile(config, 'en', slugEn, en.markdown)];
  addToSitemap(config, { daSlug: slugDa, enSlug: slugEn, date });

  // Internal links the other way: older articles get a link to the new one where it fits.
  const backlinks = [];
  const maxBacklinks = config.run.backlinksPerArticle ?? 2;
  for (const [lang, slug, article] of maxBacklinks > 0 ? [['da', slugDa, da], ['en', slugEn, en]] : []) {
    const newPath = `${config.site.blogPath[lang]}${slug}`;
    const candidates = backlinkCandidates(config, lang, {
      newPath, newSlug: slug, pillar: lang === 'da' ? pillar.da : pillar.en, max: maxBacklinks,
    });
    try {
      const edits = await ai.proposeBacklinks({
        config, lang, candidates,
        newArticle: { title: article.data.title, description: article.data.description, path: newPath },
      });
      for (const edit of edits) {
        const file = applyBacklink(config, lang, edit, newPath);
        if (file) {
          backlinks.push({ ...edit, lang, file });
          touchSitemap(config, `${config.site.blogPath[lang]}${edit.slug}`, date);
        }
        else warn(`backlink edit for ${lang}/${edit.slug} rejected (sentence not found exactly once, or edit too big)`);
      }
    } catch (e) {
      warn(`backlinks (${lang}) failed, continuing: ${e.message}`);
    }
  }

  const result = { topic, pillar, date, slugDa, slugEn, files, da, en, brief, sources, videoNotes, factCheck, backlinks, figures };
  result.briefPath = writeDraftRecords(result);
  return result;
}

// ---------------------------------------------------------------------------
async function main() {
  const existing = loadExistingPosts(config);
  const history = loadHistory();
  log(`${existing.length} existing posts, ${history.length} topics in history`);

  const signals = forcedTopic ? mock.emptySignals : args.mock ? mock.signals : await collectSignals(config);
  writeJson('.out/signals.json', signals);
  if (args['signals-only']) return;

  const { candidates } = await ai.scoutTopics({
    config, signals, existing, history, count: forcedTopic ? 1 : config.run.candidatesPerScan, forcedTopic,
  });
  const { ranked, picks } = pickTopics(candidates, existing, history, { count, forcedTopic });
  writeJson('data/topic-candidates.json', { scannedAt: today(), candidates: ranked });
  console.log('\nTopic candidates:');
  for (const c of ranked) console.log(`  ${String(c.score).padStart(3)}  [${c.pillar}] ${c.titleEn}${c.duplicateOf ? '  (duplicate)' : ''}`);

  if (args['scan-only']) {
    fs.writeFileSync(
      `${OUT}/summary.md`,
      `## Topic scan ${today()}\n\n${ranked.map((c) => `- **${c.score}** [${c.pillar}] ${c.titleDa} / ${c.titleEn}: ${c.whyNow}`).join('\n')}\n`,
    );
    return;
  }
  if (!picks.length) throw new Error('No non-duplicate topic found this run');

  const results = [];
  for (const topic of picks) {
    log(`\n=== Drafting: ${topic.titleEn} (score ${topic.score}) ===`);
    results.push(await draftArticle(topic, existing));
  }

  writeRunOutputs(config, results, ranked, { writeHistory: !args['no-write-history'], history: loadHistory() });
  log(`Done. Files:\n  ${results.flatMap((r) => r.files).join('\n  ')}`);
}

main().catch((e) => {
  console.error(`\nFAILED: ${e.stack || e.message}`);
  process.exit(1);
});
