/** Topic ranking, de-duplication and slugs: shared by run.mjs (GitHub) and session.mjs (local sessions). */
import { slugExists } from './existing.mjs';
import { englishWordsInDanishSlug } from './history.mjs';
import { slugify } from './util.mjs';

const words = (s) => new Set(s.toLowerCase().split(/[^a-z0-9æøå]+/).filter((w) => w.length > 3));
export function similarity(a, b) {
  const A = words(a);
  const B = words(b);
  const inter = [...A].filter((w) => B.has(w)).length;
  return inter / Math.max(1, Math.min(A.size, B.size));
}

export function score(c) {
  const s = c.scores;
  return Math.round((s.demand * 0.3 + s.trend * 0.2 + s.businessFit * 0.35 + s.competitionGap * 0.15) * 20); // 0-100
}

export function pickTopics(candidates, existing, history, { count = 1, forcedTopic = '' } = {}) {
  const taken = [...existing.map((p) => p.title), ...history.map((h) => h.titleEn)];
  const recentPillars = history.slice(-2).map((h) => h.pillar);
  const ranked = candidates
    .map((c) => {
      const dupOf = taken.find((t) => similarity(t, c.titleEn) >= 0.6 || similarity(t, c.titleDa) >= 0.6);
      const pillarPenalty = recentPillars.includes(c.pillar) ? 8 : 0;
      return { ...c, score: score(c) - pillarPenalty, duplicateOf: dupOf ?? null };
    })
    .sort((a, b) => b.score - a.score);
  const picks = [];
  for (const c of ranked) {
    if (picks.length >= count) break;
    if (c.duplicateOf && !forcedTopic) continue;
    if (picks.some((p) => p.pillar === c.pillar) && ranked.filter((r) => !r.duplicateOf).length > count) continue;
    picks.push(c);
  }
  return { ranked, picks };
}

export function uniqueSlug(config, lang, raw) {
  let base = slugify(raw, lang) || `artikel-${Date.now()}`;
  if (lang === 'da') {
    // Strip English filler ("fix-", "how-to-") that sometimes sneaks into Danish slugs.
    const english = new Set(englishWordsInDanishSlug(base));
    const cleaned = base.split('-').filter((w) => !english.has(w));
    if (cleaned.length >= 2) base = cleaned.join('-');
  }
  let slug = base;
  for (let i = 2; slugExists(config, lang, slug); i++) slug = `${base}-${i}`;
  return slug;
}
