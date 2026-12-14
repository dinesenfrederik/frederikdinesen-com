// Small DSP + drawing helpers shared by the article figures.
// Everything the figures draw is computed from real signal processing,
// so the graphs match what you hear.

export const COLORS = {
  acc: '#F2A541',
  rec: '#E0402E',
  ink: '#ECEAE4',
  etched: '#9AA1AA',
  dim: '#8C949E',
  grid: '#272C32',
  ghost: '#4F575F',
};

export const MONO = '500 11px "IBM Plex Mono", ui-monospace, monospace';

export const dbToLin = (db: number) => Math.pow(10, db / 20);
export const linToDb = (v: number) => 20 * Math.log10(Math.max(v, 1e-9));

/** Size a canvas for the device pixel ratio and return a 2D context in CSS pixels. */
export function fitCanvas(cv: HTMLCanvasElement, height: number) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = cv.clientWidth;
  cv.style.height = `${height}px`;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(height * dpr)) {
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(height * dpr);
  }
  const ctx = cv.getContext('2d')!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, height);
  return { ctx, w, h: height };
}

/** A hand-placed note: short leader line from a point to a mono label. */
export function annotate(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  lx: number,
  ly: number,
  text: string,
  color: string = COLORS.ink,
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(x, y, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(lx, ly);
  const right = lx >= x;
  ctx.lineTo(lx + (right ? 10 : -10), ly);
  ctx.stroke();
  ctx.font = MONO;
  ctx.textBaseline = 'middle';
  ctx.textAlign = right ? 'left' : 'right';
  const lines = text.split('\n');
  lines.forEach((t, i) => ctx.fillText(t, lx + (right ? 14 : -14), ly + (i - (lines.length - 1) / 2) * 14));
  ctx.restore();
}

/* ---------- audio context shared by all figures ---------- */
let ac: AudioContext | null = null;
export function getAudio(): AudioContext {
  if (!ac) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ac = new Ctor();
  }
  if (ac.state === 'suspended') void ac.resume();
  return ac;
}

/** Fetch + decode an audio file once per page. */
const bufCache = new Map<string, Promise<AudioBuffer>>();
export function loadBuffer(ac: BaseAudioContext, url: string) {
  let p = bufCache.get(url);
  if (!p) {
    p = fetch(url).then((r) => r.arrayBuffer()).then((a) => ac.decodeAudioData(a));
    p.catch(() => bufCache.delete(url));
    bufCache.set(url, p);
  }
  return p;
}

/** Only one figure plays at a time. */
export const FIG_PLAY_EVENT = 'fdsl-figure-play';
export function announcePlay(id: string) {
  window.dispatchEvent(new CustomEvent(FIG_PLAY_EVENT, { detail: id }));
}

/* ---------- RBJ biquad (same formulas as Web Audio's BiquadFilterNode) ---------- */
export type BiquadType = 'lowpass' | 'highpass' | 'peaking';
export function biquad(x: Float32Array, sr: number, type: BiquadType, f: number, q = Math.SQRT1_2, gainDb = 0): Float32Array {
  const w0 = (2 * Math.PI * f) / sr;
  const cs = Math.cos(w0);
  const al = Math.sin(w0) / (2 * q);
  const A = Math.pow(10, gainDb / 40);
  let b0: number, b1: number, b2: number, a0: number, a1: number, a2: number;
  if (type === 'lowpass') {
    b0 = (1 - cs) / 2; b1 = 1 - cs; b2 = (1 - cs) / 2; a0 = 1 + al; a1 = -2 * cs; a2 = 1 - al;
  } else if (type === 'highpass') {
    b0 = (1 + cs) / 2; b1 = -(1 + cs); b2 = (1 + cs) / 2; a0 = 1 + al; a1 = -2 * cs; a2 = 1 - al;
  } else {
    b0 = 1 + al * A; b1 = -2 * cs; b2 = 1 - al * A; a0 = 1 + al / A; a1 = -2 * cs; a2 = 1 - al / A;
  }
  const y = new Float32Array(x.length);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) {
    const v = (b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0;
    x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v;
  }
  return y;
}

/** Linkwitz-Riley 24 dB/oct = two cascaded Butterworth biquads. */
export const lr4 = (x: Float32Array, sr: number, type: 'lowpass' | 'highpass', f: number) =>
  biquad(biquad(x, sr, type, f), sr, type, f);

/* ---------- FFT magnitude spectrum, averaged over frames, 1/6-octave smoothed ---------- */
function fftMag(re: Float64Array, im: Float64Array) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = (-2 * Math.PI) / len;
    const wr = Math.cos(ang), wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < len / 2; k++) {
        const ur = re[i + k], ui = im[i + k];
        const vr = re[i + k + len / 2] * cr - im[i + k + len / 2] * ci;
        const vi = re[i + k + len / 2] * ci + im[i + k + len / 2] * cr;
        re[i + k] = ur + vr; im[i + k] = ui + vi;
        re[i + k + len / 2] = ur - vr; im[i + k + len / 2] = ui - vi;
        const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
      }
    }
  }
}

/** Returns a function f(Hz) -> dB (relative), from the averaged spectrum of x. */
export function spectrum(x: Float32Array, sr: number, n = 8192): (f: number) => number {
  const mag = new Float64Array(n / 2);
  let frames = 0;
  for (let s = 0; s + n <= x.length; s += n / 2) {
    const re = new Float64Array(n), im = new Float64Array(n);
    for (let i = 0; i < n; i++) re[i] = x[s + i] * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (n - 1)));
    fftMag(re, im);
    for (let k = 0; k < n / 2; k++) mag[k] += re[k] * re[k] + im[k] * im[k];
    frames++;
  }
  const binHz = sr / n;
  // Gaussian smoothing in log-frequency (≈1/6-octave wide): smooth curves without bin-edge stairs
  return (f: number) => {
    const sig = 1 / 14;
    const lo = Math.max(1, Math.floor((f * Math.pow(2, -3 * sig)) / binHz));
    const hi = Math.min(n / 2 - 1, Math.ceil((f * Math.pow(2, 3 * sig)) / binHz));
    let p = 0, wsum = 0;
    for (let k = lo; k <= hi; k++) {
      const o = Math.log2((k * binHz) / f) / sig;
      const wt = Math.exp(-0.5 * o * o);
      p += mag[k] * wt; wsum += wt;
    }
    return 10 * Math.log10(p / Math.max(1e-9, wsum) / Math.max(1, frames) + 1e-12);
  };
}

/** Deterministic PRNG so the synthesized bass is identical on every load. */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
