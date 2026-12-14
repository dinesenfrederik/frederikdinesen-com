import catalog from './catalog.json';
import { SPEC_TYPES, extractSpecBlocks } from './spec.mjs';

export interface FigureInfo {
  id: string;
  da: string;
  en: string;
  hintDa: string;
  use: string;
  keywords: string[];
}

/** All hand-built figures, shared with the review hub and the content engine (catalog.json). */
export const FIGURE_CATALOG: FigureInfo[] = catalog.figures;
export const FIGURE_IDS = FIGURE_CATALOG.map((f) => f.id);
export { SPEC_TYPES };

export const figureMarker = (id: string, lang: 'da' | 'en') => `[[${lang === 'da' ? 'figur' : 'figure'}:${id}]]`;

const MARKER_RE = /\[\[(?:figur|figure):([^\]]*)\]\]/g;

/** Catalog figure ids used in a markdown body, in order. */
export function figuresIn(markdown: string): string[] {
  return [...markdown.matchAll(MARKER_RE)].map((m) => m[1]);
}

export interface FigureRef {
  kind: 'catalog' | 'spec';
  /** catalog id, or the spec type (eq, bands …) */
  id: string;
  name: string;
  ok: boolean;
  /** number on the page (0 when it won't render) */
  n: number;
  section: string;
  errors: string[];
}

/** Every figure in the body (both kinds) in page order, with its number and the H2 it sits under. */
export function figureOutline(markdown: string): FigureRef[] {
  const items: { index: number; ref: Omit<FigureRef, 'n' | 'section'> }[] = [];
  for (const m of markdown.matchAll(MARKER_RE)) {
    const info = FIGURE_CATALOG.find((f) => f.id === m[1]);
    items.push({ index: m.index ?? 0, ref: { kind: 'catalog', id: m[1], name: info?.da ?? m[1], ok: !!info, errors: info ? [] : ['Findes ikke i kataloget.'] } });
  }
  for (const b of extractSpecBlocks(markdown)) {
    const type = (b.spec as { type?: string; title?: string } | null)?.type ?? '?';
    const title = (b.spec as { title?: string } | null)?.title;
    const kind = SPEC_TYPES.find((t) => t.type === type)?.da ?? 'Figur';
    items.push({ index: b.index, ref: { kind: 'spec', id: type, name: title ? `${kind}: ${title}` : kind, ok: !b.errors.length, errors: b.errors } });
  }
  items.sort((a, b) => a.index - b.index);
  let n = 0;
  return items.map(({ index, ref }) => {
    const before = markdown.slice(0, index).match(/^##\s+(.+)$/gm);
    return { ...ref, n: ref.ok ? ++n : 0, section: before ? before[before.length - 1].replace(/^##\s+/, '').trim() : '' };
  });
}

/** Same rules as content-engine/src/validate.mjs, phrased for Frederik (Danish). */
export function figureProblems(markdown: string): string[] {
  const out: string[] = [];
  const outline = figureOutline(markdown);
  outline.forEach((f, i) => {
    if (f.ok) return;
    if (f.kind === 'catalog') out.push(`Figuren "${f.id}" findes ikke og vises ikke på siden.`);
    else out.push(`Figur ${i + 1} (${f.name}) kan ikke tegnes: ${f.errors[0]}${f.errors.length > 1 ? ` (+${f.errors.length - 1} mere)` : ''}`);
  });
  const ids = figuresIn(markdown);
  if (new Set(ids).size !== ids.length) out.push('Den samme figur er brugt to gange.');
  const misplaced = markdown
    .split('\n')
    .some((l) => /\[\[(figur|figure):/.test(l) && !/^\[\[(figur|figure):[a-z0-9-]+\]\]$/.test(l.trim()));
  if (misplaced) out.push('En figur-markør skal stå alene på sin egen linje.');
  if (outline.length > 3) out.push(`${outline.length} figurer. 1–3 er som regel nok.`);
  return out;
}

/** Catalog figures that aren't used yet but whose topic shows up in the text. */
export function suggestFigures(markdown: string): FigureInfo[] {
  const text = markdown.toLowerCase();
  const headings = (text.match(/^##.*$/gm) ?? []).join('\n');
  const used = figuresIn(markdown);
  // the topic must be a section of the article (a heading), not just mentioned in passing
  return FIGURE_CATALOG.map((f) => ({ f, hits: f.keywords.filter((k) => text.includes(k)).length, head: f.keywords.some((k) => headings.includes(k)) }))
    .filter(({ f, hits, head }) => head && hits >= 2 && !used.includes(f.id))
    .sort((a, b) => b.hits - a.hits)
    .map(({ f }) => f);
}
