import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { syncHistory, englishWordsInDanishSlug } from '../src/history.mjs';
import { applyBacklink, backlinkCandidates, touchSitemap } from '../src/publish.mjs';
import { urlsForFiles } from '../src/indexnow.mjs';
import { resolveSourceUrls } from '../src/util.mjs';

const site = { baseUrl: 'https://frederikdinesen.com', blogPath: { da: '/blog/', en: '/en/blog/' } };

function tempSite() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fdsl-'));
  fs.mkdirSync(path.join(dir, 'da'));
  const article = `---\ntitle: "Gammel artikel"\npillar: "Mixing & Audio-tips"\n---\n\n## 1. Kick og bas\n\nKick og bas skal have hver sin plads i bunden af mixet.\n\nAnden sætning her.\n`;
  fs.writeFileSync(path.join(dir, 'da', 'gammel.md'), article);
  fs.writeFileSync(path.join(dir, 'sitemap.xml'), `<urlset>\n  <url>\n    <loc>https://frederikdinesen.com/blog/gammel</loc>\n    <lastmod>2026-01-01</lastmod>\n  </url>\n</urlset>\n`);
  return { dir, config: { site: { ...site, contentDir: dir, sitemapPath: path.join(dir, 'sitemap.xml') } } };
}

test('syncHistory updates statuses from PR states and adds unknown PRs', () => {
  const out = syncHistory(
    [{ titleEn: 'Muddy low end', status: 'drafted' }],
    [
      { title: 'Blog draft: Muddy low end', state: 'MERGED' },
      { title: 'Blog draft: Spotify checklist', state: 'CLOSED' },
      { title: 'Add automated content engine', state: 'MERGED' }, // not a draft PR
    ],
  );
  assert.deepEqual(out, [
    { titleEn: 'Muddy low end', status: 'published' },
    { titleEn: 'Spotify checklist', status: 'rejected' },
  ]);
});

test('englishWordsInDanishSlug flags filler but not industry terms', () => {
  assert.deepEqual(englishWordsInDanishSlug('fix-mudret-low-end-metal-mix'), ['fix']);
  assert.deepEqual(englishWordsInDanishSlug('mudret-bund-metal-mix'), []);
});

test('applyBacklink inserts a link once and rejects unsafe edits', () => {
  const { dir, config } = tempSite();
  const find = 'Kick og bas skal have hver sin plads i bunden af mixet.';
  const ok = applyBacklink(config, 'da', { slug: 'gammel', find, replace: 'Kick og bas skal have hver sin plads i bunden af mixet, som jeg forklarer i [guiden til mudret bund](/blog/ny).' }, '/blog/ny');
  assert.ok(ok);
  const after = fs.readFileSync(path.join(dir, 'da', 'gammel.md'), 'utf8');
  assert.ok(after.includes('[guiden til mudret bund](/blog/ny)'));
  assert.ok(after.startsWith('---\ntitle: "Gammel artikel"'));
  // Already linked now -> no longer a candidate.
  assert.equal(backlinkCandidates(config, 'da', { newPath: '/blog/ny', newSlug: 'ny', pillar: 'Mixing & Audio-tips' }).length, 0);
  // Sentence not present / heading / missing link / multi-line are all rejected.
  assert.equal(applyBacklink(config, 'da', { slug: 'gammel', find: 'Denne sætning findes slet ikke i artiklen.', replace: 'x [a](/blog/ny)' }, '/blog/ny'), null);
  assert.equal(applyBacklink(config, 'da', { slug: 'gammel', find: '## 1. Kick og bas', replace: '## 1. Kick og [bas](/blog/ny)' }, '/blog/ny'), null);
  assert.equal(applyBacklink(config, 'da', { slug: 'gammel', find: 'Anden sætning her.', replace: 'Anden sætning her uden link.' }, '/blog/ny'), null);
  assert.equal(applyBacklink(config, 'da', { slug: '../etc', find: 'Anden sætning her.', replace: 'x [a](/blog/ny)' }, '/blog/ny'), null);
});

test('touchSitemap bumps lastmod for one URL', () => {
  const { dir, config } = tempSite();
  touchSitemap(config, '/blog/gammel', '2026-11-12');
  assert.match(fs.readFileSync(path.join(dir, 'sitemap.xml'), 'utf8'), /<lastmod>2026-11-12<\/lastmod>/);
});

test('urlsForFiles maps article files to live URLs (plus blog index)', () => {
  const urls = urlsForFiles({ site }, ['content/blog/da/mudret-bund.md', 'content/blog/en/muddy-low-end.md', 'README.md']);
  assert.deepEqual(urls.sort(), [
    'https://frederikdinesen.com/blog',
    'https://frederikdinesen.com/blog/mudret-bund',
    'https://frederikdinesen.com/en/blog',
    'https://frederikdinesen.com/en/blog/muddy-low-end',
  ]);
});

test('resolveSourceUrls follows grounding redirects and de-duplicates', async () => {
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url) => ({
    headers: { get: (h) => (h === 'location' ? `https://nailthemix.com/article-${url.endsWith('A') || url.endsWith('B') ? 1 : 2}` : null) },
  });
  try {
    const base = 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/';
    const out = await resolveSourceUrls([
      { title: 'nailthemix.com', url: base + 'A' },
      { title: 'nailthemix.com', url: base + 'B' }, // resolves to the same page
      { title: 'other', url: base + 'C' },
      { title: 'plain', url: 'https://example.com/x' }, // not a redirect: untouched
    ]);
    assert.deepEqual(out.map((s) => s.url), ['https://nailthemix.com/article-1', 'https://nailthemix.com/article-2', 'https://example.com/x']);
  } finally {
    globalThis.fetch = realFetch;
  }
});

test('urlsForChangedFiles maps static pages, landing pages and templates to sitemap URLs', async () => {
  const { urlsForChangedFiles, parseSitemap } = await import('../src/indexnow.mjs');
  const B = 'https://frederikdinesen.com';
  const sitemapUrls = [`${B}/`, `${B}/en`, `${B}/remote-mixing`, `${B}/en/remote-mixing`, `${B}/indspilning-aarhus`,
    `${B}/blog`, `${B}/en/blog`, `${B}/blog/a`, `${B}/en/blog/b`, `${B}/terms.html`];
  const cfg = { site };
  assert.deepEqual(urlsForChangedFiles(cfg, ['index.html'], sitemapUrls), [`${B}/`]);
  assert.deepEqual(urlsForChangedFiles(cfg, ['en/index.html'], sitemapUrls).sort(), [`${B}/`, `${B}/en`].sort());
  assert.deepEqual(urlsForChangedFiles(cfg, ['app/(da)/remote-mixing/page.tsx'], sitemapUrls), [`${B}/remote-mixing`]);
  assert.deepEqual(urlsForChangedFiles(cfg, ['app/(en)/en/remote-mixing/page.tsx'], sitemapUrls), [`${B}/en/remote-mixing`]);
  assert.deepEqual(urlsForChangedFiles(cfg, ['app/(da)/blog/[slug]/page.tsx'], sitemapUrls).sort(),
    [`${B}/blog`, `${B}/blog/a`, `${B}/en/blog`, `${B}/en/blog/b`].sort());
  assert.deepEqual(urlsForChangedFiles(cfg, ['components/blog/BlogNavbar.tsx'], sitemapUrls), sitemapUrls);
  assert.deepEqual(urlsForChangedFiles(cfg, ['seo/SEO-LOG.md', 'content-engine/src/run.mjs'], sitemapUrls), []);
  const sm = parseSitemap('<urlset><url><loc>https://x.dk/</loc><lastmod>2026-01-02</lastmod></url><url><loc>https://x.dk/a</loc></url></urlset>');
  assert.deepEqual(sm, [{ loc: 'https://x.dk/', lastmod: '2026-01-02' }, { loc: 'https://x.dk/a', lastmod: undefined }]);
});

test('buildRevisePrompt returns the prompt with findings and article', async () => {
  const { buildRevisePrompt } = await import('../src/claude.mjs');
  const prompt = buildRevisePrompt({
    markdown: '---\ntitle: "T"\n---\n\nKick ligger på 60 Hz.\n',
    findings: [{ verdict: 'wrong', quote: 'Kick ligger på 60 Hz.', explanation: 'Varierer', suggestion: 'Blødgør' }],
  });
  assert.equal(typeof prompt, 'string');
  assert.match(prompt, /1\. \[wrong\] "Kick ligger på 60 Hz\."/);
  assert.match(prompt, /<article>\n---\ntitle: "T"/);
});
