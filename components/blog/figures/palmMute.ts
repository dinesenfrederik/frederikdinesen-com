// The palm-mute dynamic EQ figure's signal chain, computed offline so the
// graph is drawn from exactly the audio you hear.
import { biquad, dbToLin, linToDb } from './dsp';
import { ampChain, normalize, pluck } from './synth';

export const PM = {
  bpm: 140,
  // one char per 16th note: lower case = palm-muted chug, upper case = open power chord, '-' = ring
  pattern: 'cccc-c-cc-ccC---cccc-c-cC---G---',
  notes: { c: 65.41, g: 98.0 } as Record<string, number>,
  band: [150, 250] as [number, number],
  attack: 0.003,
  release: 0.06,
  staticCut: -4,
  palmDamp: 300,   // Hz: how hard the palm damps the string
  drive: 5,
  dig: 3,          // chugs are picked harder than the open chords
  ratio: 10,
};

export type PalmMode = 'off' | 'static' | 'dynamic';

/** A power chord: root, fifth and octave. */
function chord(sr: number, f: number, len: number, muted: boolean, seed: number) {
  const a = pluck(sr, f, len, { muted, seed });
  const b = pluck(sr, f * 1.5, len, { muted, seed: seed + 11 });
  const c = pluck(sr, f * 2, len, { muted, seed: seed + 23 });
  for (let i = 0; i < len; i++) a[i] = a[i] + b[i] * 0.8 + c[i] * 0.6;
  // The palm on the bridge kills the upper partials, so a chug's energy sits in the
  // lowest harmonics (≈130–260 Hz for a low C) before it even reaches the amp.
  if (!muted) return a;
  const d = biquad(biquad(a, sr, 'lowpass', PM.palmDamp), sr, 'lowpass', PM.palmDamp);
  for (let i = 0; i < len; i++) d[i] *= PM.dig;
  return d;
}

export interface PalmRender {
  sr: number;
  step: number;
  muted: boolean[];          // per 16th: was the note sounding at this step palm-muted?
  out: Record<PalmMode, Float32Array>;
  bandDb: Float32Array;      // envelope of the 150–350 Hz band, dB (per sample)
  grDb: Float32Array;        // dynamic EQ gain change, dB (<= 0)
  thr: number;
  ratio: number;
}

export function renderPalm(sr: number): PalmRender {
  const step = 60 / PM.bpm / 4;
  const P = PM.pattern;
  const len = Math.round(sr * step * P.length);
  const di = new Float32Array(len);
  const muted: boolean[] = [];
  let last = true;
  for (let s = 0; s < P.length; s++) {
    const ch = P[s];
    if (ch === '-' || ch === '.') { muted.push(last); continue; }
    let steps = 1;
    while (s + steps < P.length && P[s + steps] === '-') steps++;
    last = ch === ch.toLowerCase();
    muted.push(last);
    const i0 = Math.round(s * step * sr);
    const n = Math.min(len - i0, Math.round(steps * step * sr));
    const note = chord(sr, PM.notes[ch.toLowerCase()], n, last, s);
    for (let i = 0; i < n; i++) di[i0 + i] += note[i];
  }
  normalize(di, 0.9);
  const gtr = normalize(ampChain(di, sr, 'guitar', PM.drive), 0.8);

  // the band the dynamic EQ listens to and works on
  const bp = biquad(biquad(gtr, sr, 'highpass', PM.band[0]), sr, 'lowpass', PM.band[1]);

  // peak envelope of the band
  const aA = Math.exp(-1 / (PM.attack * sr)), aR = Math.exp(-1 / (PM.release * sr));
  const bandDb = new Float32Array(len);
  let e = 0;
  for (let i = 0; i < len; i++) {
    const v = Math.abs(bp[i]);
    e = v > e ? aA * e + (1 - aA) * v : aR * e + (1 - aR) * v;
    bandDb[i] = linToDb(e);
  }

  // Threshold set the way the article says: open chords barely touch it, chugs get 3–5 dB.
  // (The first 30 ms after a chug are skipped so its release tail isn't counted as the chord.)
  let openMax = -120;
  for (let s = 0; s < P.length; s++) {
    if (muted[s]) continue;
    const skip = s > 0 && muted[s - 1] ? Math.round(0.03 * sr) : 0;
    const i0 = Math.round(s * step * sr) + skip, i1 = Math.min(len, Math.round((s + 1) * step * sr));
    for (let i = i0; i < i1; i++) openMax = Math.max(openMax, bandDb[i]);
  }
  const thr = openMax - 1.2;
  const ratio = PM.ratio;

  const grDb = new Float32Array(len);
  const outDyn = new Float32Array(len), outStatic = new Float32Array(len);
  const gS = dbToLin(PM.staticCut) - 1;
  for (let i = 0; i < len; i++) {
    const o = bandDb[i] - thr;
    const gr = o > 0 ? -o * (1 - 1 / ratio) : 0;
    grDb[i] = gr;
    outDyn[i] = gtr[i] + (dbToLin(gr) - 1) * bp[i];
    outStatic[i] = gtr[i] + gS * bp[i];
  }
  return { sr, step, muted, out: { off: gtr, static: outStatic, dynamic: outDyn }, bandDb, grDb, thr, ratio };
}
