import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyFigurePlan, buildFigurePrompt } from '../src/figures.mjs';
import { validateArticle } from '../src/validate.mjs';
import { SPEC_TEMPLATES, SPEC_TYPES, compareSkeletons, validateSpec } from '../../components/blog/figures/spec.mjs';

const article = `---
title: "Test"
---

Intro uden figur.

## 1. Kompression

Sæt threshold på -18 dB og ratio på 2:1 til en blid start.

Næste afsnit om noget andet.

## 2. Gain staging

Hold peaks omkring -12 dB og gennemsnittet på -18 dB.
`;

const dyn = {
  type: 'dynamics',
  title: 'Blid kompression',
  settings: [{ label: 'Blid', threshold: -18, ratio: 2, knee: 6 }],
  caption: 'Med threshold på -18 dB og ratio 2:1 bliver kun de højeste toppe dæmpet en smule.',
};

test('every spec type has a schema, a use line and a valid template', () => {
  for (const t of SPEC_TYPES) {
    assert.ok(t.schema && t.use, `${t.type} needs schema + use`);
    assert.deepEqual(validateSpec(SPEC_TEMPLATES[t.type]), [], `${t.type} template`);
  }
});

test('the designer prompt lists the catalog, all spec types and the article', () => {
  const p = buildFigurePrompt(article);
  for (const t of SPEC_TYPES) assert.match(p, new RegExp(`\\*\\*${t.type}\\*\\*`));
  assert.match(p, /Sæt threshold på -18 dB/);
  assert.doesNotMatch(p, /\{CATALOG\}|\{SPEC_TYPES\}|\{ARTICLE\}/);
});

test('applyFigurePlan inserts a spec figure after the quoted paragraph', () => {
  const r = applyFigurePlan(article, { figures: [{ kind: 'spec', afterQuote: 'Sæt threshold på -18 dB og ratio på 2:1 til en blid start.', spec: dyn }] });
  assert.deepEqual(r.errors, []);
  assert.match(r.markdown, /til en blid start\.\n\n```figur\n\{/);
  assert.ok(r.markdown.indexOf('```figur') < r.markdown.indexOf('Næste afsnit'));
});

test('applyFigurePlan rejects bad anchors, sections used twice, invented numbers and unknown ids', () => {
  const r = applyFigurePlan(article, {
    figures: [
      { kind: 'spec', afterQuote: 'findes ikke', spec: dyn },
      { kind: 'catalog', id: 'opfundet', afterQuote: 'Hold peaks omkring -12 dB og gennemsnittet på -18 dB.' },
      { kind: 'spec', afterQuote: 'Sæt threshold på -18 dB og ratio på 2:1 til en blid start.', spec: { ...dyn, caption: 'Med threshold på -30 dB og ratio 8:1 bliver alt knust helt flat, hele tiden.' } },
    ],
  });
  assert.equal(r.applied.length, 0);
  assert.ok(r.errors.some((e) => /matched 0/.test(e)));
  assert.ok(r.errors.some((e) => /unknown catalog id/.test(e)));
  assert.ok(r.errors.some((e) => /never mentions \(-30, 8\)/.test(e)));
});

test('dropInvalid keeps the good figures', () => {
  const r = applyFigurePlan(article, { figures: [{ kind: 'spec', afterQuote: 'findes ikke', spec: dyn }, { kind: 'spec', afterQuote: 'Sæt threshold på -18 dB og ratio på 2:1 til en blid start.', spec: dyn }] }, { dropInvalid: true });
  assert.equal(r.applied.length, 1);
  assert.equal(r.warnings.length, 1);
});

test('compareSkeletons catches an English version with different numbers', () => {
  const da = applyFigurePlan(article, { figures: [{ kind: 'spec', afterQuote: 'Sæt threshold på -18 dB og ratio på 2:1 til en blid start.', spec: dyn }] }).markdown;
  const enOk = da.replace('```figur', '```figure').replace('Blid kompression', 'Gentle compression');
  assert.deepEqual(compareSkeletons(da, enOk), []);
  assert.equal(compareSkeletons(da, enOk.replace('"ratio": 2', '"ratio": 3')).length, 1);
  assert.equal(compareSkeletons(da, enOk.replace(/```figure[\s\S]*?```/, '')).length, 1);
});

test('validateArticle with figuresFrom flags a missing English figure', () => {
  const da = '## A\n\n```figur\n' + JSON.stringify(dyn) + '\n```\n';
  const r = validateArticle('---\ntitle: x\n---\n\n## A\n\nNo figure.\n', { lang: 'en', date: 'x', pillar: 'x', alternateSlug: 'x', minWords: 0, figuresFrom: da });
  assert.ok(r.errors.some((e) => /Figures must match the Danish version/.test(e)));
});
