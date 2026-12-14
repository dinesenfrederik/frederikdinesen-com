// Data-driven ("spec") figures: a fenced ```figur / ```figure block with JSON in an article
// is drawn by SpecFigure.tsx in the same style as the hand-built figures.
// Shared by the site (ArticleBody), the review hub (picker + checks) and the content engine
// (validate.mjs). Plain JS so Node can import it without a build step.

/** The kinds of figure the engine/hub can create. `da`/`hintDa` are shown in the review hub. */
export const SPEC_TYPES = [
  {
    type: 'eq', da: 'EQ-kurve', hintDa: 'Frekvenskurve for én eller flere EQ-indstillinger, med A/B-skift.',
    use: 'An EQ move or filter: what a cut/boost/high-pass does to the frequency response, before vs. after.',
    schema: '"settings": 1–4 × {"label", "bands": 1–8 × {"type": peak|lowshelf|highshelf|highpass|lowpass, "freq": 20–20000 Hz, "gain": ±24 dB (peak/shelves), "q": 0.1–18 (optional)}}; optional "marks": ≤6 × {"freq", "label"}',
  },
  {
    type: 'bands', da: 'Frekvenskort', hintDa: 'Hvor instrumenter/fænomener ligger i frekvens, og hvor de overlapper.',
    use: 'Where instruments or problems sit in the spectrum and where they collide (masking, mud, harshness).',
    schema: '"rows": 1–8 × {"label" (≤22), "ranges": 1–6 × {"from" Hz, "to" Hz, "label" (≤28, optional), "tone": acc|rec|ink (optional; rec = problem)}}',
  },
  {
    type: 'levels', da: 'Niveau-søjler', hintDa: 'Sammenlign tal (dB, LUFS, ms …) på tværs af scenarier.',
    use: 'Comparing a handful of numbers with one unit: loudness targets, gain staging levels, latencies, prices.',
    schema: '"unit" (1–8 chars), "scenarios": 1–4 × {"label", "items": 1–8 × {"label" (≤32), "value" number, "tone" (optional)}}',
  },
  {
    type: 'dynamics', da: 'Kompressor-kurve', hintDa: 'Threshold, ratio og knee som overføringskurve.',
    use: 'Compressor/limiter settings: how threshold, ratio and knee change output level.',
    schema: '"settings": 1–4 × {"label", "threshold": -60–0 dB, "ratio": 1–100 (100 = limiter), "knee": 0–24 dB (optional), "makeup": ±24 dB (optional)}',
  },
  {
    type: 'chain', da: 'Signalkæde', hintDa: 'Rækkefølgen af plugins/udstyr, trin for trin.',
    use: 'An order of processing or gear (plugin chain, mic → preamp → interface, mastering chain).',
    schema: '"steps": 2–8 × {"label" (≤24), "detail" (≤70, optional)}',
  },
  {
    type: 'curve', da: 'Kurve over tid', hintDa: 'Envelope, gate, transient, rumklang-hale eller fade som linje, med A/B-skift.',
    use: 'Something that changes over time: envelopes, attack/release, gate, transient shaping, reverb decay, fades, tempo/automation.',
    schema: '"xUnit" (e.g. "ms"), "yUnit" (e.g. "dB" or "%"), "x": [min, max], "y": [min, max], "settings": 1–4 × {"label", "points": 2–40 × [x, y] with rising x, inside the ranges}; optional "marks": ≤6 × {"x", "label"}',
  },
  {
    type: 'pan', da: 'Stereobillede', hintDa: 'Hvor sporene står fra venstre til højre, med mono-tjek.',
    use: 'Stereo placement: panning guitars, drums/overheads, vocals, width; the reader can toggle a mono check.',
    schema: '"settings": 1–3 × {"label", "sources": 1–10 × {"label" (≤18), "pan": -100 (left) … 100 (right), "width": 0–100 (optional), "tone" (optional)}}',
  },
  {
    type: 'matrix', da: 'Sammenligning', hintDa: 'Tabel der sammenligner muligheder (mikrofoner, distributører, formater …).',
    use: 'Comparing 2–5 options on several criteria (mics, distributors, file formats, DIY vs. pro). Replaces Markdown tables, which the site does not render.',
    schema: '"columns": 2–5 × string (≤24), "rows": 1–8 × {"label" (≤32), "cells": one string (≤48) per column}; optional "highlight": row index to emphasise',
  },
  {
    type: 'timeline', da: 'Tidslinje', hintDa: 'Faser eller perioder langs en tidsakse (dage, uger, ms).',
    use: 'Phases along a time axis: release planning, studio-day schedule, pre-delay/delay timing, project stages.',
    schema: '"unit" (1–10 chars, e.g. "dage"/"days"), "items": 1–8 × {"label" (≤28), "from", "to" numbers, "detail" (≤60, optional), "tone" (optional)}; optional "marks": ≤4 × {"at", "label"}',
  },
];

export const SPEC_FENCE = /^```(figur|figure)[ \t]*\n([\s\S]*?)\n```[ \t]*$/gm;

const TONES = ['acc', 'rec', 'ink'];
const EQ_TYPES = ['peak', 'lowshelf', 'highshelf', 'highpass', 'lowpass'];

const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
const isStr = (v, min, max) => typeof v === 'string' && v.trim().length >= min && v.trim().length <= max;

/**
 * Validate a parsed spec. Returns a list of problems (Danish, shown to Frederik and fed back to the
 * writer model); an empty list means the figure can be drawn.
 */
export function validateSpec(s) {
  const e = [];
  if (!s || typeof s !== 'object' || Array.isArray(s)) return ['Figuren skal være et JSON-objekt.'];
  const kinds = SPEC_TYPES.map((t) => t.type);
  if (!kinds.includes(s.type)) return [`Ukendt figurtype "${s.type}". Brug: ${kinds.join(', ')}.`];
  if (!isStr(s.title, 3, 80)) e.push('"title" skal være 3–80 tegn.');
  if (!isStr(s.caption, 40, 700)) e.push('"caption" skal være 40–700 tegn og forklare figuren med tal.');
  if (s.source !== undefined && !isStr(s.source, 2, 90)) e.push('"source" må højst være 90 tegn.');
  const list = (v, name, min, max) => {
    if (!Array.isArray(v) || v.length < min || v.length > max) {
      e.push(`"${name}" skal være en liste med ${min}–${max} punkter.`);
      return [];
    }
    return v;
  };
  const freq = (v, where) => {
    if (!isNum(v) || v < 20 || v > 20000) e.push(`${where}: frekvens skal være 20–20000 Hz.`);
  };
  const label = (v, where, max = 28) => {
    if (!isStr(v, 1, max)) e.push(`${where}: "label" skal være 1–${max} tegn.`);
  };

  if (s.type === 'eq') {
    list(s.settings, 'settings', 1, 4).forEach((st, i) => {
      label(st?.label, `settings[${i}]`);
      list(st?.bands, `settings[${i}].bands`, 1, 8).forEach((b, j) => {
        const w = `settings[${i}].bands[${j}]`;
        if (!EQ_TYPES.includes(b?.type)) e.push(`${w}: type skal være ${EQ_TYPES.join('/')}.`);
        freq(b?.freq, w);
        if (['peak', 'lowshelf', 'highshelf'].includes(b?.type) && (!isNum(b?.gain) || Math.abs(b.gain) > 24)) e.push(`${w}: "gain" skal være -24…24 dB.`);
        if (b?.q !== undefined && (!isNum(b.q) || b.q < 0.1 || b.q > 18)) e.push(`${w}: "q" skal være 0,1–18.`);
      });
    });
    if (s.marks !== undefined) list(s.marks, 'marks', 0, 6).forEach((m, i) => { freq(m?.freq, `marks[${i}]`); label(m?.label, `marks[${i}]`); });
  } else if (s.type === 'bands') {
    list(s.rows, 'rows', 1, 8).forEach((r, i) => {
      label(r?.label, `rows[${i}]`, 22);
      list(r?.ranges, `rows[${i}].ranges`, 1, 6).forEach((g, j) => {
        const w = `rows[${i}].ranges[${j}]`;
        freq(g?.from, w);
        freq(g?.to, w);
        if (isNum(g?.from) && isNum(g?.to) && g.from >= g.to) e.push(`${w}: "from" skal være lavere end "to".`);
        if (g?.label !== undefined && !isStr(g.label, 1, 28)) e.push(`${w}: "label" højst 28 tegn.`);
        if (g?.tone !== undefined && !TONES.includes(g.tone)) e.push(`${w}: "tone" skal være ${TONES.join('/')}.`);
      });
    });
  } else if (s.type === 'levels') {
    if (!isStr(s.unit, 1, 8)) e.push('"unit" skal være 1–8 tegn, fx "dB" eller "LUFS".');
    list(s.scenarios, 'scenarios', 1, 4).forEach((sc, i) => {
      label(sc?.label, `scenarios[${i}]`);
      list(sc?.items, `scenarios[${i}].items`, 1, 8).forEach((it, j) => {
        const w = `scenarios[${i}].items[${j}]`;
        label(it?.label, w, 32);
        if (!isNum(it?.value) || Math.abs(it.value) > 1000) e.push(`${w}: "value" skal være et tal.`);
        if (it?.tone !== undefined && !TONES.includes(it.tone)) e.push(`${w}: "tone" skal være ${TONES.join('/')}.`);
      });
    });
  } else if (s.type === 'dynamics') {
    list(s.settings, 'settings', 1, 4).forEach((st, i) => {
      const w = `settings[${i}]`;
      label(st?.label, w);
      if (!isNum(st?.threshold) || st.threshold < -60 || st.threshold > 0) e.push(`${w}: "threshold" skal være -60…0 dB.`);
      if (!isNum(st?.ratio) || st.ratio < 1 || st.ratio > 100) e.push(`${w}: "ratio" skal være 1–100 (100 = limiter).`);
      if (st?.knee !== undefined && (!isNum(st.knee) || st.knee < 0 || st.knee > 24)) e.push(`${w}: "knee" skal være 0–24 dB.`);
      if (st?.makeup !== undefined && (!isNum(st.makeup) || Math.abs(st.makeup) > 24)) e.push(`${w}: "makeup" skal være -24…24 dB.`);
    });
  } else if (s.type === 'chain') {
    list(s.steps, 'steps', 2, 8).forEach((st, i) => {
      label(st?.label, `steps[${i}]`, 24);
      if (st?.detail !== undefined && !isStr(st.detail, 1, 70)) e.push(`steps[${i}]: "detail" højst 70 tegn.`);
    });
  } else if (s.type === 'curve') {
    const range = (v, name) => {
      if (!Array.isArray(v) || v.length !== 2 || !isNum(v[0]) || !isNum(v[1]) || v[0] >= v[1]) { e.push(`"${name}" skal være [min, max] med min < max.`); return null; }
      return v;
    };
    if (!isStr(s.xUnit, 1, 8)) e.push('"xUnit" skal være 1–8 tegn, fx "ms" eller "s".');
    if (!isStr(s.yUnit, 1, 8)) e.push('"yUnit" skal være 1–8 tegn, fx "dB" eller "%".');
    const xr = range(s.x, 'x'), yr = range(s.y, 'y');
    list(s.settings, 'settings', 1, 4).forEach((st, i) => {
      label(st?.label, `settings[${i}]`);
      const pts = list(st?.points, `settings[${i}].points`, 2, 40);
      pts.forEach((pt, j) => {
        const w = `settings[${i}].points[${j}]`;
        if (!Array.isArray(pt) || pt.length !== 2 || !isNum(pt[0]) || !isNum(pt[1])) { e.push(`${w}: skal være [x, y].`); return; }
        if (xr && (pt[0] < xr[0] || pt[0] > xr[1])) e.push(`${w}: x ligger uden for "x".`);
        if (yr && (pt[1] < yr[0] || pt[1] > yr[1])) e.push(`${w}: y ligger uden for "y".`);
        if (j > 0 && Array.isArray(pts[j - 1]) && pt[0] < pts[j - 1][0]) e.push(`${w}: x skal stige fra punkt til punkt.`);
      });
    });
    if (s.marks !== undefined) list(s.marks, 'marks', 0, 6).forEach((m, i) => {
      if (!isNum(m?.x) || (xr && (m.x < xr[0] || m.x > xr[1]))) e.push(`marks[${i}]: "x" skal ligge inden for "x".`);
      label(m?.label, `marks[${i}]`);
    });
  } else if (s.type === 'pan') {
    list(s.settings, 'settings', 1, 3).forEach((st, i) => {
      label(st?.label, `settings[${i}]`);
      list(st?.sources, `settings[${i}].sources`, 1, 10).forEach((src, j) => {
        const w = `settings[${i}].sources[${j}]`;
        label(src?.label, w, 18);
        if (!isNum(src?.pan) || src.pan < -100 || src.pan > 100) e.push(`${w}: "pan" skal være -100 (venstre) … 100 (højre).`);
        if (src?.width !== undefined && (!isNum(src.width) || src.width < 0 || src.width > 100)) e.push(`${w}: "width" skal være 0–100.`);
        if (src?.tone !== undefined && !TONES.includes(src.tone)) e.push(`${w}: "tone" skal være ${TONES.join('/')}.`);
      });
    });
  } else if (s.type === 'matrix') {
    const cols = list(s.columns, 'columns', 2, 5);
    cols.forEach((c, i) => { if (!isStr(c, 1, 24)) e.push(`columns[${i}]: 1–24 tegn.`); });
    list(s.rows, 'rows', 1, 8).forEach((r, i) => {
      label(r?.label, `rows[${i}]`, 32);
      if (!Array.isArray(r?.cells) || r.cells.length !== cols.length) e.push(`rows[${i}]: "cells" skal have ${cols.length} felter (ét pr. kolonne).`);
      else r.cells.forEach((c, j) => { if (!isStr(c, 1, 48)) e.push(`rows[${i}].cells[${j}]: 1–48 tegn.`); });
    });
    if (s.highlight !== undefined && (!Number.isInteger(s.highlight) || s.highlight < 0 || s.highlight >= (s.rows?.length ?? 0))) e.push('"highlight" skal være nummeret på en række (0 = første).');
  } else if (s.type === 'timeline') {
    if (!isStr(s.unit, 1, 10)) e.push('"unit" skal være 1–10 tegn, fx "dage" eller "ms".');
    list(s.items, 'items', 1, 8).forEach((it, i) => {
      const w = `items[${i}]`;
      label(it?.label, w, 28);
      if (!isNum(it?.from) || !isNum(it?.to) || it.from > it.to) e.push(`${w}: "from" og "to" skal være tal med from ≤ to.`);
      if (it?.detail !== undefined && !isStr(it.detail, 1, 60)) e.push(`${w}: "detail" højst 60 tegn.`);
      if (it?.tone !== undefined && !TONES.includes(it.tone)) e.push(`${w}: "tone" skal være ${TONES.join('/')}.`);
    });
    if (s.marks !== undefined) list(s.marks, 'marks', 0, 4).forEach((m, i) => { if (!isNum(m?.at)) e.push(`marks[${i}]: "at" skal være et tal.`); label(m?.label, `marks[${i}]`); });
  }
  return e;
}

/** Parse one block's JSON text. */
export function parseSpec(text) {
  try {
    const spec = JSON.parse(text);
    const errors = validateSpec(spec);
    return { spec, errors };
  } catch (err) {
    return { spec: null, errors: [`JSON-fejl: ${err instanceof Error ? err.message : String(err)}`] };
  }
}

/** All spec blocks in a markdown body, in order (with their start offset). */
export function extractSpecBlocks(markdown) {
  return [...markdown.matchAll(SPEC_FENCE)].map((m) => ({ index: m.index ?? 0, raw: m[0], ...parseSpec(m[2]) }));
}

const MARKER = /^\[\[(?:figur|figure):([a-z0-9-]+)\]\]\s*$/gm;
const TEXT_KEYS = new Set(['title', 'caption', 'source', 'label', 'detail', 'unit', 'xUnit', 'yUnit', 'columns', 'cells']);
function numbersIn(v, out = []) {
  if (isNum(v)) out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => numbersIn(x, out));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!TEXT_KEYS.has(k)) numbersIn(x, out);
  return out;
}

/**
 * The language-independent shape of an article's figures, in page order: catalog ids, and for
 * spec figures the type plus every number. The Danish and English versions must match exactly.
 */
export function figureSkeleton(markdown) {
  const items = [
    ...[...markdown.matchAll(MARKER)].map((m) => ({ index: m.index ?? 0, key: `katalog:${m[1]}` })),
    ...extractSpecBlocks(markdown).map((b) => ({ index: b.index, key: b.spec ? `${b.spec.type}:${numbersIn(b.spec).join(',')}` : 'ugyldig' })),
  ];
  return items.sort((a, b) => a.index - b.index).map((x) => x.key);
}

/** Problems when two language versions don't carry the same figures. */
export function compareSkeletons(da, en) {
  const a = figureSkeleton(da), b = figureSkeleton(en);
  if (a.length !== b.length) return [`Dansk har ${a.length} figurer, engelsk har ${b.length}.`];
  return a.flatMap((k, i) => (k === b[i] ? [] : [`Figur ${i + 1} er ikke den samme på dansk og engelsk (${k.split(':')[0]} vs. ${b[i].split(':')[0]}, eller tallene er forskellige).`]));
}

/** remark-html escapes the JSON inside <code>; undo that. */
export function decodeHtml(s) {
  return s
    .replace(/&quot;|&#x22;|&#34;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&lt;|&#x3C;|&#60;/gi, '<')
    .replace(/&gt;|&#x3E;|&#62;/gi, '>')
    .replace(/&amp;|&#x26;|&#38;/g, '&');
}

/** Starting points for the hub's "Lav ny figur" buttons (Danish article). */
export const SPEC_TEMPLATES = {
  eq: {
    type: 'eq',
    title: 'EQ på vokalen: før og efter',
    source: 'Eksempel-indstilling',
    settings: [
      { label: 'Før', bands: [{ type: 'highpass', freq: 80, q: 0.7 }] },
      { label: 'Efter', bands: [{ type: 'highpass', freq: 80, q: 0.7 }, { type: 'peak', freq: 300, gain: -3, q: 1.4 }, { type: 'highshelf', freq: 10000, gain: 2 }] },
    ],
    marks: [{ freq: 300, label: 'Mudder' }],
    caption: 'Skriv her, hvad figuren viser, med de konkrete tal: high-pass ved 80 Hz, -3 dB ved 300 Hz og en hylde på +2 dB fra 10 kHz.',
  },
  bands: {
    type: 'bands',
    title: 'Hvor ligger instrumenterne?',
    source: 'Typiske områder',
    rows: [
      { label: 'Kick', ranges: [{ from: 50, to: 100, label: 'Tryk' }, { from: 2000, to: 5000, label: 'Klik', tone: 'ink' }] },
      { label: 'Bas', ranges: [{ from: 40, to: 250, label: 'Fylde' }] },
      { label: 'Guitar', ranges: [{ from: 100, to: 300, label: 'Mudder', tone: 'rec' }, { from: 1000, to: 4000, label: 'Bid', tone: 'ink' }] },
    ],
    caption: 'Skriv her, hvad kortet viser: fx at kick og bas deler 50–100 Hz, mens guitarens mudder ligger på 100–300 Hz.',
  },
  levels: {
    type: 'levels',
    title: 'Loudness på streamingtjenester',
    unit: 'LUFS',
    source: 'Tjenesternes egne tal',
    scenarios: [
      { label: 'Mål', items: [{ label: 'Spotify', value: -14 }, { label: 'Apple Music', value: -16 }, { label: 'YouTube', value: -14 }] },
    ],
    caption: 'Skriv her, hvad søjlerne viser, med tallene: Spotify og YouTube normaliserer til -14 LUFS, Apple Music til -16 LUFS.',
  },
  dynamics: {
    type: 'dynamics',
    title: 'Blid vs. hård kompression',
    source: 'Eksempel-indstilling',
    settings: [
      { label: 'Blid', threshold: -18, ratio: 2, knee: 6 },
      { label: 'Hård', threshold: -24, ratio: 8, knee: 0 },
    ],
    caption: 'Skriv her, hvad kurverne viser: ved 2:1 og -18 dB threshold bliver et signal på -6 dB til -12 dB; ved 8:1 og -24 dB til cirka -22 dB.',
  },
  chain: {
    type: 'chain',
    title: 'Signalkæden på vokalen',
    steps: [
      { label: 'High-pass', detail: '80 Hz' },
      { label: 'Kompressor', detail: '3:1, 3–5 dB GR' },
      { label: 'De-esser', detail: '5–8 kHz' },
      { label: 'EQ', detail: '+2 dB fra 10 kHz' },
    ],
    caption: 'Skriv her, hvorfor rækkefølgen er sådan: high-pass før kompressoren, så den ikke reagerer på rumlen under 80 Hz.',
  },
  curve: {
    type: 'curve',
    title: 'Gate: hurtig vs. langsom release',
    source: 'Eksempel-indstilling',
    xUnit: 'ms',
    yUnit: 'dB',
    x: [0, 400],
    y: [-60, 0],
    settings: [
      { label: 'Hurtig', points: [[0, -60], [2, 0], [60, -6], [80, -60], [400, -60]] },
      { label: 'Langsom', points: [[0, -60], [2, 0], [60, -6], [260, -60], [400, -60]] },
    ],
    marks: [{ x: 60, label: 'Hold slutter' }],
    caption: 'Skriv her, hvad kurverne viser: med 20 ms release lukker gaten brat efter slaget; med 200 ms får tammen lov at klinge ud.',
  },
  pan: {
    type: 'pan',
    title: 'Fire guitarer i stereobilledet',
    source: 'Eksempel-indstilling',
    settings: [
      { label: 'Dobbelt', sources: [{ label: 'Gtr 1', pan: -100 }, { label: 'Gtr 2', pan: 100 }, { label: 'Vokal', pan: 0, tone: 'ink' }] },
      { label: 'Quad', sources: [{ label: 'Gtr 1', pan: -100 }, { label: 'Gtr 2', pan: 100 }, { label: 'Gtr 3', pan: -80 }, { label: 'Gtr 4', pan: 80 }, { label: 'Vokal', pan: 0, tone: 'ink' }] },
    ],
    caption: 'Skriv her, hvad billedet viser: to guitarer hårdt ud til siderne giver plads i midten; quad-tracking lægger to ekstra ind på 80 %.',
  },
  matrix: {
    type: 'matrix',
    title: 'Dynamisk vs. kondensator på vokal',
    columns: ['Dynamisk', 'Kondensator'],
    rows: [
      { label: 'Rummet', cells: ['Tager lidt med', 'Tager meget med'] },
      { label: 'Skrig og høj SPL', cells: ['Klarer det fint', 'Kan blive skarp'] },
      { label: 'Pris for godt resultat', cells: ['Fra ca. 1.000 kr.', 'Fra ca. 2.000 kr.'] },
    ],
    highlight: 0,
    caption: 'Skriv her, hvad tabellen viser: i et ubehandlet rum vinder den dynamiske mikrofon, fordi den tager mindre af rummet med.',
  },
  timeline: {
    type: 'timeline',
    title: 'Fra færdigt master til udgivelse',
    unit: 'dage',
    items: [
      { label: 'Upload til distributør', from: 0, to: 2 },
      { label: 'Pitch til Spotify-redaktører', from: 2, to: 21, tone: 'ink' },
      { label: 'Pre-save-kampagne', from: 7, to: 28 },
    ],
    marks: [{ at: 28, label: 'Udgivelse' }],
    caption: 'Skriv her, hvad tidslinjen viser: upload mindst 4 uger før, så der er tid til pitch (mindst 7 dage før) og pre-save.',
  },
};
