/**
 * Figure designer: after the Danish article is written and fact-checked, a model reads it and
 * returns a placement plan (which figure, where, with what data). This module builds that prompt
 * and applies the plan deterministically, so the article text itself is never rewritten.
 * See content-engine/FIGURES.md for the whole procedure.
 */
import fs from 'node:fs';
import { readPrompt, resolveFromEngine } from './util.mjs';
import { FIGURES } from './validate.mjs';
import { SPEC_TEMPLATES, SPEC_TYPES, extractSpecBlocks, validateSpec } from '../../components/blog/figures/spec.mjs';

export const MAX_FIGURES = 3;
const FIGURE_IDS = FIGURES.map((f) => f.id);

/** The designer prompt with the live catalog and spec types filled in. */
export function buildFigurePrompt(markdown) {
  const catalog = FIGURES.map((f) => `   - \`${f.id}\` (${f.da}): ${f.use}`).join('\n');
  const types = SPEC_TYPES.map(
    (t) =>
      `   - **${t.type}** (${t.da}): ${t.use}\n     Fields: ${t.schema}\n     Example: ${JSON.stringify(SPEC_TEMPLATES[t.type])}`,
  ).join('\n');
  return readPrompt('figures.md').replace('{CATALOG}', catalog).replace('{SPEC_TYPES}', types).replace('{ARTICLE}', markdown);
}

/** Split off the frontmatter so quotes are only matched in the body. */
function splitFrontmatter(md) {
  const m = md.match(/^---\n[\s\S]*?\n---\n/);
  return m ? { head: m[0], body: md.slice(m[0].length) } : { head: '', body: md };
}

/** Character ranges that must not receive a figure: fenced code, headings. */
function blockedRanges(body) {
  const ranges = [...body.matchAll(/```[\s\S]*?```/g)].map((m) => [m.index, m.index + m[0].length]);
  for (const m of body.matchAll(/^#{1,6} .*$/gm)) ranges.push([m.index, m.index + m[0].length]);
  return ranges;
}

const sectionAt = (body, pos) => {
  let current = '';
  for (const m of body.matchAll(/^## (.+)$/gm)) {
    if (m.index > pos) break;
    current = m[1].trim();
  }
  return current;
};

/** Numbers as a reader sees them ("−3", "2,5", "1.000") normalised to plain JS numbers. */
function numbersInText(text) {
  return [...text.replace(/[−–]/g, '-').matchAll(/-?\d+(?:[.,]\d+)*/g)].map((m) => {
    let t = m[0];
    if (/^\-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, ''); // Danish thousands: 1.000
    return Number(t.replace(',', '.'));
  }).filter(Number.isFinite);
}

/**
 * Apply a designer plan to a Danish article.
 * Returns { markdown, applied[], errors[], warnings[] }. `errors` are per-figure problems worth a
 * repair turn; with `dropInvalid` the broken figures are skipped and the rest still applied.
 */
export function applyFigurePlan(markdown, plan, { dropInvalid = false, lang = 'da' } = {}) {
  const { head, body } = splitFrontmatter(markdown);
  const errors = [];
  const warnings = [];
  const items = Array.isArray(plan?.figures) ? plan.figures : [];
  const blocked = blockedRanges(body);
  const existingIds = [...body.matchAll(/\[\[(?:figur|figure):([a-z0-9-]+)\]\]/g)].map((m) => m[1]);
  const existing = existingIds.length + extractSpecBlocks(body).length;
  const bodyNumbers = new Set(numbersInText(body.replace(/```[\s\S]*?```/g, '')));
  const usedSections = new Set();
  const usedIds = new Set(existingIds);
  const inserts = [];

  items.forEach((f, i) => {
    const tag = `Figure ${i + 1}`;
    const problems = [];
    let block = '';
    if (f?.kind === 'catalog') {
      if (!FIGURE_IDS.includes(f.id)) problems.push(`unknown catalog id "${f.id}". Use one of: ${FIGURE_IDS.join(', ')}, or a spec figure.`);
      else if (usedIds.has(f.id)) problems.push(`catalog figure "${f.id}" is already used.`);
      block = `[[${lang === 'da' ? 'figur' : 'figure'}:${f.id}]]`;
    } else if (f?.kind === 'spec') {
      for (const e of validateSpec(f.spec)) problems.push(e);
      block = `\`\`\`${lang === 'da' ? 'figur' : 'figure'}\n${JSON.stringify(f.spec, null, 2)}\n\`\`\``;
    } else {
      problems.push('"kind" must be "catalog" or "spec".');
    }

    const quote = typeof f?.afterQuote === 'string' ? f.afterQuote.trim() : '';
    const hits = [];
    for (let p = quote ? body.indexOf(quote) : -1; p !== -1; p = body.indexOf(quote, p + 1)) {
      if (!blocked.some(([a, b]) => p >= a && p < b)) hits.push(p);
    }
    let at = -1;
    if (!quote) problems.push('"afterQuote" is missing.');
    else if (hits.length !== 1) problems.push(`"afterQuote" must match exactly one sentence in the article body; it matched ${hits.length}. Copy it character for character.`);
    else {
      const end = body.indexOf('\n\n', hits[0] + quote.length);
      at = end === -1 ? body.trimEnd().length : end;
      const section = sectionAt(body, hits[0]);
      if (!section) problems.push('the figure would land before the first ## section; place it inside a section.');
      else if (usedSections.has(section)) problems.push(`section "${section}" already has a figure; use at most one per section.`);
      else usedSections.add(section);
    }

    if (f?.kind === 'spec' && f.spec && typeof f.spec.caption === 'string') {
      const missing = numbersInText(f.spec.caption).filter((n) => !bodyNumbers.has(n) && !bodyNumbers.has(-n));
      if (missing.length) problems.push(`the caption states numbers the article never mentions (${missing.join(', ')}). Use only the article's numbers.`);
    }
    if (existing + inserts.length >= MAX_FIGURES) problems.push(`too many figures; at most ${MAX_FIGURES} per article.`);

    if (problems.length) {
      errors.push(...problems.map((p) => `${tag}: ${p}`));
      return;
    }
    if (f.kind === 'catalog') usedIds.add(f.id);
    inserts.push({ at, block, figure: f });
  });

  if (errors.length && !dropInvalid) return { markdown, applied: [], errors, warnings };
  if (errors.length) warnings.push(...errors.map((e) => `dropped: ${e}`));

  let out = body;
  for (const ins of [...inserts].sort((a, b) => b.at - a.at)) {
    out = `${out.slice(0, ins.at)}\n\n${ins.block}${out.slice(ins.at)}`;
  }
  if (!out.endsWith('\n')) out += '\n';
  return { markdown: head + out, applied: inserts.map((x) => x.figure), errors: dropInvalid ? [] : errors, warnings };
}

/** Remember a wished-for figure so a developer can build it into the catalog later. */
export function recordBacklog(entry, { slug, date }) {
  if (!entry || typeof entry !== 'object' || typeof entry.concept !== 'string') return false;
  const file = resolveFromEngine('data/figure-backlog.json');
  const list = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
  const key = entry.concept.trim().toLowerCase();
  const hit = list.find((x) => x.concept.trim().toLowerCase() === key);
  if (hit) {
    hit.requests = (hit.requests ?? 1) + 1;
    hit.articles = [...new Set([...(hit.articles ?? []), slug])];
  } else {
    list.push({ ...entry, articles: [slug], requests: 1, firstSeen: date, status: 'idea' });
  }
  fs.writeFileSync(file, JSON.stringify(list, null, 2) + '\n');
  return true;
}
