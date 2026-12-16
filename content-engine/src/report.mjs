/**
 * Draft records and pull-request texts, shared by run.mjs (GitHub) and session.mjs (local sessions):
 * the research brief, the review-hub JSON, history.json, PR title/body/branch and the e-mail facts.
 */
import fs from 'node:fs';
import { englishWordsInDanishSlug } from './history.mjs';
import { resolveFromEngine, today, writeJson } from './util.mjs';

/** Write data/briefs/<date>-<slugEn>.md and data/reviews/<date>-<slugEn>.json. Returns the brief path. */
export function writeDraftRecords({ topic, date, slugEn, da, en, brief, sources, videoNotes, factCheck, backlinks, figures }) {
  const briefPath = `data/briefs/${date}-${slugEn}.md`;
  fs.mkdirSync(resolveFromEngine('data/briefs'), { recursive: true });
  fs.writeFileSync(
    resolveFromEngine(briefPath),
    `# Research brief: ${topic.titleEn}\n\n${brief}\n\n## Sources (Google Search grounding)\n${sources.map((s) => `- [${s.title}](${s.url})`).join('\n')}\n\n## Videos analysed\n${videoNotes.map((v) => `- [${v.title}](${v.url}) (${v.channel})`).join('\n') || '- none'}\n`,
  );

  // Machine-readable summary for the review dashboard (frederikdinesen.com/review).
  writeJson(`data/reviews/${date}-${slugEn}.json`, {
    topic: {
      titleDa: topic.titleDa, titleEn: topic.titleEn, pillar: topic.pillar,
      primaryKeywordDa: topic.primaryKeywordDa, primaryKeywordEn: topic.primaryKeywordEn,
      whyNow: topic.whyNow, angle: topic.angle, score: topic.score,
    },
    factCheck: { fixed: factCheck.fixed, toReview: factCheck.toReview, ...(factCheck.error ? { error: factCheck.error } : {}) },
    backlinks: backlinks.map((b) => ({ lang: b.lang, file: b.file, replace: b.replace, reason: b.reason })),
    sources,
    videos: videoNotes.map((v) => ({ title: v.title, url: v.url, channel: v.channel })),
    figures: {
      applied: figures.applied.map((f) => ({ kind: f.kind, id: f.id, type: f.spec?.type, title: f.spec?.title, section: f.section, why: f.why })),
      backlog: figures.backlog,
      warnings: figures.warnings,
    },
    warnings: [...da.warnings.map((w) => `DA: ${w}`), ...en.warnings.map((w) => `EN: ${w}`)],
  });

  return briefPath;
}

export function prBody(config, results, ranked, { footer } = {}) {
  const base = config.site.baseUrl;
  const parts = [
    `> **Gennemgå og udgiv i dashboardet: ${base}/review** (ingen GitHub nødvendig)`,
    '',
  ];
  for (const r of results) {
    const t = r.topic;
    parts.push(
      `## ${r.da.data.title}`,
      `*${r.en.data.title}*`,
      '',
      `| | |`,
      `|---|---|`,
      `| Pillar | ${r.pillar.da} |`,
      `| Keyword DA / EN | \`${t.primaryKeywordDa}\` / \`${t.primaryKeywordEn}\` |`,
      `| Score | ${t.score}/100 (demand ${t.scores.demand}, trend ${t.scores.trend}, fit ${t.scores.businessFit}, gap ${t.scores.competitionGap}) |`,
      `| Words DA / EN | ${r.da.wordCount} / ${r.en.wordCount} |`,
      `| Preview paths | \`/blog/${r.slugDa}\` · \`/en/blog/${r.slugEn}\` (add to the Vercel preview URL below) |`,
      `| Live after merge | ${base}/blog/${r.slugDa} · ${base}/en/blog/${r.slugEn} |`,
      '',
      `**Why now:** ${t.whyNow}`,
      '',
      `**Angle:** ${t.angle}`,
      '',
    );
    const englishInSlug = englishWordsInDanishSlug(r.slugDa);
    const warnings = [
      ...r.da.warnings.map((w) => `DA: ${w}`),
      ...r.en.warnings.map((w) => `EN: ${w}`),
      ...(englishInSlug.length ? [`DA slug contains English words (${englishInSlug.join(', ')}). Rename the file before merging if you want a fully Danish URL.`] : []),
    ];
    const fc = r.factCheck;
    parts.push('### Faktatjek (Gemini + Google Search)');
    if (fc.error) parts.push(`⚠️ Faktatjekket fejlede (${fc.error}). Tjek tallene ekstra grundigt.`);
    else if (!fc.fixed.length && !fc.toReview.length) parts.push('Ingen problemer fundet. ✅');
    if (fc.toReview.length) {
      parts.push('', '**Til dit tjek** (usikre fund, ikke rettet automatisk; ret dem i både DA og EN):');
      for (const f of fc.toReview) parts.push(`- [${f.verdict}] "${f.quote}"`, `  ${f.explanation} Forslag: ${f.suggestion}`);
    }
    if (fc.fixed.length) {
      parts.push('', '**Rettet automatisk** (sikre fund; den oprindelige tekst ses herunder):');
      for (const f of fc.fixed) parts.push(`- [${f.verdict}] ~~"${f.quote}"~~`, `  ${f.explanation}`);
    }
    parts.push('');
    const fg = r.figures;
    parts.push('### Figurer (designet ud fra emnet)');
    if (!fg.applied.length) parts.push('Ingen figurer indsat. Overvej at tilføje én i hubben (Indsæt figur).');
    for (const f of fg.applied) parts.push(`- ${f.kind === 'catalog' ? `Færdig figur \`${f.id}\`` : `Ny ${f.spec.type}-figur: "${f.spec.title}"`} i "${f.section ?? ''}"${f.why ? `: ${f.why}` : ''}`);
    if (fg.backlog) parts.push('', `**Figurønske til biblioteket:** ${fg.backlog.concept} (${fg.backlog.suggestion ?? 'hand-built'}). ${fg.backlog.why ?? ''} Gemt i \`content-engine/data/figure-backlog.json\`.`);
    for (const w of fg.warnings) parts.push(`- ⚠️ ${w}`);
    parts.push('');
    if (r.backlinks.length) {
      parts.push('### Nye interne links i ældre artikler');
      for (const b of r.backlinks) parts.push(`- \`${b.file}\`: ${b.reason ?? ''}`, `  > ${b.replace}`);
      parts.push('');
    }
    if (warnings.length) parts.push('**Automatic check warnings**', ...warnings.map((w) => `- ${w}`), '');
    parts.push(
      '<details><summary>Research sources</summary>',
      '',
      ...(r.sources.length ? r.sources.map((s) => `- [${s.title}](${s.url})`) : ['- (none returned)']),
      ...(r.videoNotes.length ? ['', '**Videos analysed by Gemini**', ...r.videoNotes.map((v) => `- [${v.title}](${v.url}) (${v.channel})`)] : []),
      '',
      `Full brief: \`content-engine/${r.briefPath}\``,
      '</details>',
      '',
    );
  }
  parts.push(
    '## Review checklist (target: < 15 min)',
    '- [ ] Open the Vercel preview (link in the Vercel bot comment) and read the DA article',
    '- [ ] Facts and numbers check out (see sources). Anything you would not say to a client?',
    '- [ ] Sounds like you: tone, opinions, "when bands send me multitracks…"',
    '- [ ] Title and meta description are compelling',
    '- [ ] Skim the EN version',
    '',
    'Edit text directly in **Files changed → ⋯ → Edit file**, then **Merge** to publish. **Close** the PR to reject the topic (it will not be proposed again).',
    '',
    '<details><summary>Other topic ideas from this scan</summary>',
    '',
    ...ranked
      .filter((c) => !results.some((r) => r.topic.titleEn === c.titleEn))
      .map((c) => `- **${c.score}** · ${c.titleDa} / ${c.titleEn} (${c.pillar})${c.duplicateOf ? ` (skipped: similar to "${c.duplicateOf}")` : ''}`),
    '</details>',
    '',
    footer ?? '_Generated by the FD Sound Labs content engine (Gemini research → Claude writing)._',
  );
  return parts.join('\n');
}

/** history.json entry + .out/ files the PR step and the e-mail read. */
export function writeRunOutputs(config, results, ranked, { writeHistory = true, history = [], footer } = {}) {
  const OUT = resolveFromEngine('.out');
  fs.mkdirSync(OUT, { recursive: true });
  if (writeHistory) {
    writeJson('data/history.json', [
      ...history,
      ...results.map((r) => ({
        date: r.date, titleEn: r.topic.titleEn, titleDa: r.topic.titleDa, pillar: r.topic.pillar,
        slugDa: r.slugDa, slugEn: r.slugEn, status: 'drafted',
      })),
    ]);
  }

  const title = `Blog draft: ${results.map((r) => r.topic.titleEn).join(' + ')}`.slice(0, 250);
  fs.writeFileSync(`${OUT}/pr-title.txt`, title);
  fs.writeFileSync(`${OUT}/branch.txt`, `content/${today()}-${results[0].slugEn}`.slice(0, 100));
  fs.writeFileSync(`${OUT}/pr-body.md`, prBody(config, results, ranked, { footer }));
  // Facts for the "draft ready" e-mail (src/notify.mjs), sent by the workflow once the PR exists.
  writeJson('.out/notify.json', {
    drafts: results.map((r) => ({
      titleDa: r.da.data.title,
      titleEn: r.en.data.title,
      pillar: r.pillar.da,
      keywordDa: r.topic.primaryKeywordDa,
      whyNow: r.topic.whyNow,
      words: r.da.wordCount,
      toReview: r.factCheck.toReview.length,
      fixed: r.factCheck.fixed.length,
      factCheckFailed: Boolean(r.factCheck.error),
      backlinks: r.backlinks.length,
    })),
  });
  fs.writeFileSync(`${OUT}/summary.md`, `## ${title}\n\n${results.flatMap((r) => r.files.map((f) => `- \`${f}\``)).join('\n')}\n`);
  return { title };
}
