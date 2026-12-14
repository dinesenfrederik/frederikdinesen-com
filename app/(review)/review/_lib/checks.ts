import { figureOutline, figureProblems, suggestFigures } from '@/components/blog/figures/catalog';
import { compareSkeletons } from '@/components/blog/figures/spec.mjs';
import type { DraftArticle } from './drafts';

/** One thing that could be better about a published article. `fix` = worth an adjustment. */
export interface Check {
  level: 'fix' | 'tip';
  text: string;
}

export interface PublishedArticle {
  da: DraftArticle;
  en: DraftArticle | null;
  updated: string;
  figures: { name: string; ok: boolean }[];
  checks: Check[];
  /** Open adjustment draft for this article, if any. */
  adjusting: number | null;
}

const words = (md: string) => md.replace(/```[\s\S]*?```/g, '').trim().split(/\s+/).filter(Boolean).length;
const monthsSince = (iso: string) => (Date.now() - new Date(iso).getTime()) / (30.44 * 864e5);

/**
 * What needs adjusting on a published article (Danish, shown in the hub). Mirrors the content
 * engine's rules so old articles are held to the same standard as new ones.
 */
export function articleChecks(da: DraftArticle, en: DraftArticle | null, updated: string): Check[] {
  const out: Check[] = [];
  const outline = figureOutline(da.body);
  if (!outline.length) {
    const tips = suggestFigures(da.body).slice(0, 2);
    out.push({
      level: 'fix',
      text: tips.length ? `Ingen figurer. Kunne bruge: ${tips.map((t) => t.da).join(', ')}.` : 'Ingen figurer. Overvej en egen figur (EQ-kurve, frekvenskort …).',
    });
  }
  // more than 3 figures is a soft rule (the low-end article has 5 on purpose)
  for (const p of figureProblems(da.body)) out.push({ level: /figurer\. 1–3/.test(p) ? 'tip' : 'fix', text: p });
  if (en) {
    for (const p of compareSkeletons(da.body, en.body)) out.push({ level: 'fix', text: p });
  } else {
    out.push({ level: 'fix', text: 'Mangler engelsk version.' });
  }
  const d = da.description.trim().length;
  if (d && (d < 140 || d > 160)) out.push({ level: 'tip', text: `Beskrivelsen er ${d} tegn (bedst 140–160).` });
  if (da.title.trim().length > 70) out.push({ level: 'tip', text: `Titlen er ${da.title.trim().length} tegn. Google viser ca. 60.` });
  if (words(da.body) < 600) out.push({ level: 'fix', text: `Kun ${words(da.body)} ord.` });
  if (da.faq.length < 3) out.push({ level: 'tip', text: `Kun ${da.faq.length} FAQ-spørgsmål (motoren bruger 3–6).` });
  if (updated && monthsSince(updated) > 12) out.push({ level: 'fix', text: `Ikke opdateret i ${Math.floor(monthsSince(updated))} måneder.` });
  return out;
}
