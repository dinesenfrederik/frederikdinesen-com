// Instruments for the article figures: a physically modelled string (Karplus-Strong),
// a synthesized kick drum, and a simple two-stage amp. Deterministic, so the graphs
// drawn from them are the same on every load.
import { biquad, rng } from './dsp';

/** One plucked string note. `muted` = palm mute (shorter, darker). */
export function pluck(sr: number, f: number, len: number, opts: { muted?: boolean; bright?: number; seed?: number } = {}) {
  const { muted = false, bright = muted ? 0.35 : 0.6, seed = 7 } = opts;
  const rand = rng(seed + Math.round(f * 10));
  const out = new Float32Array(len);
  const N = sr / f, Ni = Math.floor(N), frac = N - Ni;
  const dl = new Float32Array(Ni + 2);
  let lp = 0;
  for (let k = 0; k < dl.length; k++) { lp += ((rand() * 2 - 1) - lp) * bright; dl[k] = lp; }
  const pp = Math.max(1, Math.round(Ni * 0.12));
  for (let k = dl.length - 1; k >= pp; k--) dl[k] -= dl[k - pp] * 0.9;
  let mx = 0; for (let k = 0; k < dl.length; k++) mx = Math.max(mx, Math.abs(dl[k]));
  for (let k = 0; k < dl.length; k++) dl[k] /= mx || 1;
  const rho = muted ? 0.9985 : 0.99996;
  const S = muted ? 0.62 : 0.5;
  let p = 0, prev = 0;
  const tail = Math.round(0.008 * sr);
  for (let n = 0; n < len; n++) {
    const a = dl[p % dl.length], b = dl[(p + 1) % dl.length];
    const v = a + (b - a) * frac;
    const y = rho * ((1 - S) * v + S * prev);
    prev = v; dl[p % dl.length] = y;
    if (++p >= Ni) p = 0;
    const env = n > len - tail ? (len - n) / tail : 1;
    const click = n < sr * 0.0015 ? (rand() * 2 - 1) * 0.12 * (1 - n / (sr * 0.0015)) : 0;
    out[n] = (y * (muted ? 0.75 : 1) + click) * env;
  }
  return out;
}

/**
 * Render a riff. One character per 16th note at `bpm`:
 * a note letter (upper case = open, lower case = palm muted), '-' = let ring, '.' = rest.
 */
export function riff(sr: number, pattern: string, notes: Record<string, number>, bpm = 140, opts: { bright?: number } = {}) {
  const step = 60 / bpm / 4;
  const len = Math.round(sr * step * pattern.length);
  const out = new Float32Array(len);
  for (let s = 0; s < pattern.length; s++) {
    const ch = pattern[s];
    if (ch === '-' || ch === '.') continue;
    let steps = 1;
    while (s + steps < pattern.length && pattern[s + steps] === '-') steps++;
    const muted = ch === ch.toLowerCase();
    const i0 = Math.round(s * step * sr);
    const n = Math.min(len - i0, Math.round(steps * step * sr));
    const note = pluck(sr, notes[ch.toLowerCase()], n, { muted, bright: opts.bright !== undefined ? (muted ? opts.bright * 0.6 : opts.bright) : undefined, seed: s });
    for (let i = 0; i < n; i++) out[i0 + i] += note[i];
  }
  return normalize(out, 0.8);
}

/** Kick drum: pitch-swept body + beater click, lightly saturated. `f` = the body's fundamental. */
export function kick(sr: number, f: number, seed = 3) {
  const rand = rng(seed);
  const len = Math.round(sr * 0.35);
  const out = new Float32Array(len);
  let ph = 0, lp = 0, hp = 0, prev = 0;
  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const fi = f + f * 2.2 * Math.exp(-t / 0.012);
    ph += (2 * Math.PI * fi) / sr;
    const body = Math.sin(ph) * Math.exp(-t / 0.16) * (t < 0.001 ? t / 0.001 : 1);
    const n = rand() * 2 - 1;
    lp += (n - lp) * 0.5; hp = lp - prev; prev = lp;
    const click = hp * Math.exp(-t / 0.004) * 0.9;
    out[i] = Math.tanh((body + click) * 1.6) / Math.tanh(1.6);
  }
  return out;
}

/** Mix a one-shot into a buffer at the given 16th-note steps. */
export function place(target: Float32Array, hit: Float32Array, steps: number[], sr: number, bpm = 140, gain = 1) {
  const step = 60 / bpm / 4;
  for (const s of steps) {
    const i0 = Math.round(s * step * sr);
    for (let i = 0; i < hit.length && i0 + i < target.length; i++) target[i0 + i] += hit[i] * gain;
  }
  return target;
}

export function normalize(x: Float32Array, peak: number) {
  let m = 0; for (let i = 0; i < x.length; i++) m = Math.max(m, Math.abs(x[i]));
  if (m > 0) for (let i = 0; i < x.length; i++) x[i] *= peak / m;
  return x;
}

/* ---------- amp: two gain stages + speaker-cab filters ---------- */
export const asym = (x: number) => Math.tanh(1.6 * (x + 0.12)) - Math.tanh(1.6 * 0.12);
export type CabVoice = 'bass' | 'guitar';
const CAB = {
  bass: { scoop: [500, 0.8, -5], pres: [1800, 1, 5], lp: 4200 },
  guitar: { scoop: [450, 0.9, -4], pres: [2500, 1, 4], lp: 5200 },
} as const;

export function ampChain(x: Float32Array, sr: number, voice: CabVoice = 'bass', drive = 8) {
  const c = CAB[voice];
  let y: Float32Array = Float32Array.from(x, (v) => asym(v * drive));
  y = biquad(y, sr, 'peaking', 800, 0.8, -3);
  y = y.map((v) => Math.tanh(v * 3));
  y = biquad(y, sr, 'peaking', c.scoop[0], c.scoop[1], c.scoop[2]);
  y = biquad(y, sr, 'peaking', c.pres[0], c.pres[1], c.pres[2]);
  y = biquad(biquad(y, sr, 'lowpass', c.lp), sr, 'lowpass', c.lp);
  return y;
}

/** The same amp as Web Audio nodes. Returns [input, output]. */
export function ampNodes(ac: BaseAudioContext, voice: CabVoice = 'bass', drive = 8): [AudioNode, AudioNode] {
  const c = CAB[voice];
  const bq = (type: BiquadFilterType, f: number, q = Math.SQRT1_2, g = 0) => { const b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.gain.value = g; return b; };
  const shaper = (fn: (x: number) => number) => { const s = ac.createWaveShaper(); const cv = new Float32Array(4096); for (let i = 0; i < cv.length; i++) cv[i] = fn(i / 2048 - 1); s.curve = cv; s.oversample = '4x'; return s; };
  // WaveShaper reads [-1, 1]: scale the input down and fold the drive into the curve.
  const pre = ac.createGain(); pre.gain.value = 0.5;
  const s1 = shaper((x) => asym(x * 2 * drive));
  const mid = bq('peaking', 800, 0.8, -3);
  const s2 = shaper((x) => Math.tanh(x * 3));
  const c1 = bq('peaking', c.scoop[0], c.scoop[1], c.scoop[2]), c2 = bq('peaking', c.pres[0], c.pres[1], c.pres[2]);
  const c3 = bq('lowpass', c.lp), c4 = bq('lowpass', c.lp);
  pre.connect(s1).connect(mid).connect(s2).connect(c1).connect(c2).connect(c3).connect(c4);
  return [pre, c4];
}

export function toBuffer(ac: BaseAudioContext, data: Float32Array) {
  const b = ac.createBuffer(1, data.length, ac.sampleRate);
  b.copyToChannel(data as Float32Array<ArrayBuffer>, 0);
  return b;
}
