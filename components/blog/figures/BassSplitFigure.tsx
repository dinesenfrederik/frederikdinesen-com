'use client';

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { COLORS, MONO, annotate, announcePlay, biquad, fitCanvas, getAudio, lr4, rng, spectrum, FIG_PLAY_EVENT } from './dsp';

type Mode = 'di' | 'split' | 'sub' | 'grit' | 'naive';

const T = {
  da: {
    title: 'Split bas: ren sub + beskidt top',
    source: 'Lyd: bas-DI, fysisk modelleret',
    modes: { di: 'Ren DI', split: 'Split', sub: 'Sub', grit: 'Grit', naive: 'Alt forvrænget' } as Record<Mode, string>,
    cross: 'Crossover', listen: 'Lyt', stop: 'Stop',
    subLane: 'Bas_Sub', gritLane: 'Bas_Grit',
    subChip: 'mono · komprimeret', gritChip: 'forvrænget · bid',
    noteFund: 'Grundtone\n55 Hz (A1)',
    noteBite: 'Bid og strengeklang\n1,5–3 kHz',
    noteMud: 'Forvrængning helt nede\ni bunden = mudder',
    noteX: 'Begge filtre\nsamme frekvens',
    aria: 'Frekvensspektrum for en bas delt ved et crossover-punkt: under punktet en ren sub, over punktet en forvrænget top.',
    comp: 'Komp −5 dB',
    caption: (
      <>
        Den samme bas-DI deles ved 150–200 Hz. <b>Sub-sporet</b> (amber) får kun bunden og forbliver en ren,
        stabil tone. <b>Grit-sporet</b> får toppen og al forvrængningen, så bassen kan høres mellem guitarerne. Vælg{' '}
        <b>Alt forvrænget</b> for at høre fejlen, som splittet løser: forvrængning helt nede i bunden giver nye overtoner
        under 150 Hz (rødt), og bunden bliver grødet. Kurverne er målt med FFT på præcis den lyd, du hører.
      </>
    ),
  },
  en: {
    title: 'Split bass: clean sub + dirty top',
    source: 'Audio: bass DI, physically modelled',
    modes: { di: 'Clean DI', split: 'Split', sub: 'Sub', grit: 'Grit', naive: 'All distorted' } as Record<Mode, string>,
    cross: 'Crossover', listen: 'Listen', stop: 'Stop',
    subLane: 'Bass_Sub', gritLane: 'Bass_Grit',
    subChip: 'mono · compressed', gritChip: 'distorted · bite',
    noteFund: 'Fundamental\n55 Hz (A1)',
    noteBite: 'Bite and string clank\n1.5–3 kHz',
    noteMud: 'Distortion down\nin the low end = mud',
    noteX: 'Both filters,\nsame frequency',
    aria: 'Frequency spectrum of a bass split at a crossover point: below it a clean sub, above it a distorted top.',
    comp: 'Comp −5 dB',
    caption: (
      <>
        The same bass DI split at 150–200 Hz. The <b>sub track</b> (amber) gets only the low end and stays a
        clean, steady tone. The <b>grit track</b> gets the top and all the distortion, so the bass cuts through the
        guitars. Choose <b>All distorted</b> to hear the problem the split solves: distortion in the low end creates new
        harmonics below 150 Hz (red), and the bottom turns to mush. The curves are FFT measurements of exactly what you hear.
      </>
    ),
  },
};

/* ---------- physically modelled bass (Karplus-Strong) ---------- */
// 140 BPM, 16ths, two bars. Upper case = open/accented, lower case = palm muted, '-' = let ring, '.' = mute.
const RIFF = 'A-aaa-A-aaa-C-B-A-aaa-A-aaa-G-F-';
const NOTE_HZ: Record<string, number> = { a: 55, c: 65.41, b: 58.27, g: 49, f: 43.65 };

function synthBass(sr: number): Float32Array {
  const step = 60 / 140 / 4;
  const len = Math.round(sr * step * RIFF.length);
  const out = new Float32Array(len);
  const rand = rng(7);
  let i0 = 0;
  for (let s = 0; s < RIFF.length; s++) {
    const ch = RIFF[s];
    if (ch === '-' || ch === '.') continue;
    let steps = 1;
    while (s + steps < RIFF.length && RIFF[s + steps] === '-') steps++;
    const muted = ch === ch.toLowerCase();
    const f = NOTE_HZ[ch.toLowerCase()];
    i0 = Math.round(s * step * sr);
    const dur = Math.round(steps * step * sr);
    const N = sr / f;
    const Ni = Math.floor(N), frac = N - Ni;
    const dl = new Float32Array(Ni + 2);
    // pick excitation: filtered noise with a pick-position comb
    let lp = 0;
    const bright = muted ? 0.35 : 0.6;
    for (let k = 0; k < dl.length; k++) { lp += ((rand() * 2 - 1) - lp) * bright; dl[k] = lp; }
    const pp = Math.max(1, Math.round(Ni * 0.12));
    for (let k = dl.length - 1; k >= pp; k--) dl[k] -= dl[k - pp] * 0.9;
    let mx = 0; for (let k = 0; k < dl.length; k++) mx = Math.max(mx, Math.abs(dl[k]));
    for (let k = 0; k < dl.length; k++) dl[k] /= mx;
    const rho = muted ? 0.9985 : 0.99996; // loss per sample
    const S = muted ? 0.62 : 0.5; // loop low-pass (palm mute = darker)
    const amp = muted ? 0.75 : 1;
    let p = 0, prev = 0;
    const tail = Math.round(0.008 * sr);
    for (let n = 0; n < dur + tail && i0 + n < len; n++) {
      const a = dl[p % dl.length];
      const b = dl[(p + 1) % dl.length];
      const v = a + (b - a) * frac;
      const y = rho * ((1 - S) * v + S * prev);
      prev = v;
      dl[p % dl.length] = y;
      p++;
      if (p >= Ni) p = 0;
      const env = n > dur ? 1 - (n - dur) / tail : 1;
      // pick click
      const click = n < sr * 0.0015 ? (rand() * 2 - 1) * 0.12 * (1 - n / (sr * 0.0015)) : 0;
      out[i0 + n] += (y * amp + click) * env;
    }
  }
  let m = 0; for (let k = 0; k < len; k++) m = Math.max(m, Math.abs(out[k]));
  for (let k = 0; k < len; k++) out[k] *= 0.8 / m;
  return out;
}

/* ---------- the same processing in plain JS (for the graphs) ---------- */
const asym = (x: number) => Math.tanh(1.6 * (x + 0.12)) - Math.tanh(1.6 * 0.12);
function ampChain(x: Float32Array, sr: number) {
  let y: Float32Array = Float32Array.from(x, (v) => asym(v * 8));
  y = biquad(y, sr, 'peaking', 800, 0.8, -3);
  y = y.map((v) => Math.tanh(v * 3));
  y = biquad(y, sr, 'peaking', 500, 0.8, -5);
  y = biquad(y, sr, 'peaking', 1800, 1, 5);
  y = biquad(biquad(y, sr, 'lowpass', 4200), sr, 'lowpass', 4200);
  return y;
}
function comp(x: Float32Array, sr: number) {
  const thr = Math.pow(10, -18 / 20), ratio = 6, at = Math.exp(-1 / (0.003 * sr)), rl = Math.exp(-1 / (0.12 * sr));
  const y = new Float32Array(x.length);
  let env = 0;
  for (let i = 0; i < x.length; i++) {
    const a = Math.abs(x[i]);
    env = a > env ? at * env + (1 - at) * a : rl * env + (1 - rl) * a;
    const g = env > thr ? Math.pow(env / thr, 1 / ratio - 1) : 1;
    y[i] = x[i] * g;
  }
  return y;
}
const LEVEL = { sub: 1.6, grit: 0.22, naive: 0.3 };

const FMIN = 25, FMAX = 10000;

export default function BassSplitFigure({ lang, n }: { lang: 'da' | 'en'; n?: number }) {
  const t = T[lang];
  const id = 'fig-bass-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [mode, setMode] = useState<Mode>('split');
  const [xo, setXo] = useState(180);
  const [playing, setPlaying] = useState(false);
  const specRef = useRef<HTMLCanvasElement>(null);
  const subRef = useRef<HTMLCanvasElement>(null);
  const gritRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<{ src: AudioBufferSourceNode; lp: BiquadFilterNode[]; hp: BiquadFilterNode[]; sub: GainNode; grit: GainNode; naive: GainNode; di: GainNode; out: GainNode; an: AnalyserNode } | null>(null);
  const liveRef = useRef<Float32Array | null>(null);
  const rafRef = useRef(0);

  const SR = 32000;
  const di = useMemo(() => (typeof window === 'undefined' ? new Float32Array(0) : synthBass(SR)), []);

  // processed signals + measured spectra (recomputed when the crossover moves)
  const measured = useMemo(() => {
    if (!di.length) return null;
    const sub = comp(lr4(di, SR, 'lowpass', xo), SR).map((v) => v * LEVEL.sub);
    const grit = biquad(ampChain(lr4(di, SR, 'highpass', xo), SR), SR, 'highpass', xo).map((v) => v * LEVEL.grit);
    const naive = ampChain(di, SR).map((v) => v * LEVEL.naive);
    const n = 8192, part = di.subarray(0, Math.min(di.length, n * 10));
    const cut = (x: Float32Array) => x.subarray(0, part.length);
    return {
      sub, grit,
      S: { di: spectrum(part, SR, n), sub: spectrum(cut(sub), SR, n), grit: spectrum(cut(grit), SR, n), naive: spectrum(cut(naive), SR, n) },
    };
  }, [di, xo]);

  const draw = useCallback(() => {
    const cv = specRef.current;
    if (!cv || !measured) return;
    const { ctx, w, h } = fitCanvas(cv, 250);
    const L = 14, R = 14, top = 34, bot = h - 22;
    const fx = (f: number) => L + ((w - L - R) * Math.log(f / FMIN)) / Math.log(FMAX / FMIN);
    const xf = (x: number) => FMIN * Math.pow(FMAX / FMIN, (x - L) / (w - L - R));
    // reference level: loudest point of the DI
    let ref = -200;
    for (let x = L; x <= w - R; x += 3) ref = Math.max(ref, measured.S.di(xf(x)));
    const RANGE = 60;
    const Y = (db: number) => top + ((bot - top) * Math.min(RANGE, Math.max(0, ref - db))) / RANGE;

    ctx.font = MONO; ctx.textAlign = 'center';
    [30, 50, 100, 200, 500, 1000, 2000, 5000, 10000].forEach((f) => {
      const x = Math.round(fx(f)) + 0.5;
      ctx.strokeStyle = COLORS.grid; ctx.beginPath(); ctx.moveTo(x, top - 6); ctx.lineTo(x, bot); ctx.stroke();
      ctx.fillStyle = COLORS.dim; ctx.fillText(f >= 1000 ? `${f / 1000}k` : String(f), x, h - 6);
    });
    ctx.textAlign = 'left';
    [0, 20, 40].forEach((d) => { const y = Math.round(top + ((bot - top) * d) / RANGE) + 0.5; ctx.strokeStyle = COLORS.grid; ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(w - R, y); ctx.stroke(); });

    const curve = (fn: (f: number) => number, stroke: string, fill: string | null, lw: number) => {
      const pts: [number, number][] = [];
      for (let x = L; x <= w - R; x += 2) pts.push([x, Y(fn(xf(x)))]);
      if (fill) {
        ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.lineTo(w - R, bot); ctx.lineTo(L, bot); ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
      }
      ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke();
    };

    const xc = fx(xo);
    const showSub = mode === 'split' || mode === 'sub';
    const showGrit = mode === 'split' || mode === 'grit';
    if (mode !== 'di') curve(measured.S.di, COLORS.ghost, null, 1);
    if (mode === 'di') curve(measured.S.di, COLORS.ink, 'rgba(236,234,228,.06)', 1.5);
    if (mode === 'naive') {
      ctx.fillStyle = 'rgba(224,64,46,.08)'; ctx.fillRect(L, top - 6, fx(150) - L, bot - top + 6);
      curve(measured.S.naive, COLORS.rec, 'rgba(224,64,46,.12)', 1.8);
    }
    if (showGrit) curve(measured.S.grit, COLORS.ink, 'rgba(236,234,228,.05)', 1.4);
    if (showSub) curve(measured.S.sub, COLORS.acc, 'rgba(242,165,65,.18)', 2);

    // live analyser (what is playing right now)
    const nd = nodesRef.current, live = liveRef.current;
    if (nd && live) {
      nd.an.getFloatFrequencyData(live as Float32Array<ArrayBuffer>);
      const sr = nd.an.context.sampleRate, bins = live.length;
      ctx.beginPath();
      let first = true;
      for (let x = L; x <= w - R; x += 2) {
        const b = Math.min(bins - 1, Math.round((xf(x) / (sr / 2)) * bins));
        const y = Math.max(top - 6, Math.min(bot, top + ((bot - top) * (-20 - live[b])) / 70));
        if (first) { ctx.moveTo(x, y); first = false; } else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(91,194,107,.75)'; ctx.lineWidth = 1; ctx.stroke();
    }

    if (mode !== 'naive' && mode !== 'di') {
      ctx.setLineDash([3, 3]); ctx.strokeStyle = COLORS.acc; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(Math.round(xc) + 0.5, top - 6); ctx.lineTo(Math.round(xc) + 0.5, bot); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = COLORS.acc; ctx.beginPath(); ctx.moveTo(xc - 5, top - 6); ctx.lineTo(xc + 5, top - 6); ctx.lineTo(xc, top); ctx.closePath(); ctx.fill();
      ctx.font = MONO; ctx.fillText(`${xo} Hz`, xc + 8, top + 4);
    }

    // notes
    if (showSub) { const f = 55, x = fx(f); annotate(ctx, x, Y(measured.S.sub(f)), x + 30, bot - 24, t.noteFund, COLORS.acc); }
    if (showGrit) { const f = 2000, x = fx(f); annotate(ctx, x, Y(measured.S.grit(f)), x + 40, top + 18, t.noteBite); }
    if (mode === 'naive') { const f = 90, x = fx(f); annotate(ctx, x, Y(measured.S.naive(f)), x + 50, bot - 22, t.noteMud, COLORS.rec); }

    // lanes: real processed waveforms, 0.22 s from the first note
    const lane = (c: HTMLCanvasElement | null, sig: Float32Array, color: string) => {
      if (!c) return;
      const { ctx: g, w: W, h: H } = fitCanvas(c, 80);
      const a0 = Math.round(0.03 * SR), n = Math.round(0.04 * SR);
      let m = 0; for (let i = 0; i < n; i++) m = Math.max(m, Math.abs(sig[a0 + i]));
      g.strokeStyle = COLORS.grid; g.beginPath(); g.moveTo(0, H / 2 + 0.5); g.lineTo(W, H / 2 + 0.5); g.stroke();
      g.beginPath();
      for (let x = 0; x < W; x++) {
        // min/max per pixel keeps the jagged distortion visible
        const a = Math.floor((x / W) * n), b = Math.floor(((x + 1) / W) * n);
        let lo = 1, hi = -1;
        for (let i = a; i <= b; i++) { lo = Math.min(lo, sig[a0 + i] / m); hi = Math.max(hi, sig[a0 + i] / m); }
        g.moveTo(x + 0.5, H / 2 - hi * H * 0.4); g.lineTo(x + 0.5, H / 2 - lo * H * 0.4);
      }
      g.strokeStyle = color; g.lineWidth = 1.2; g.stroke();
    };
    lane(subRef.current, measured.sub, mode === 'naive' ? COLORS.ghost : COLORS.acc);
    lane(gritRef.current, measured.grit, mode === 'naive' ? COLORS.ghost : COLORS.ink);
  }, [measured, mode, xo, t]);

  useEffect(() => {
    draw();
    const ro = new ResizeObserver(() => draw());
    if (specRef.current) ro.observe(specRef.current);
    return () => ro.disconnect();
  }, [draw]);

  /* ---------- audio (same chain, in Web Audio) ---------- */
  const apply = useCallback(() => {
    const nd = nodesRef.current;
    if (!nd) return;
    const now = nd.an.context.currentTime;
    [...nd.lp, ...nd.hp].forEach((b) => b.frequency.setTargetAtTime(xo, now, 0.02));
    nd.sub.gain.setTargetAtTime(mode === 'split' || mode === 'sub' ? LEVEL.sub : 0, now, 0.02);
    nd.grit.gain.setTargetAtTime(mode === 'split' || mode === 'grit' ? LEVEL.grit : 0, now, 0.02);
    nd.naive.gain.setTargetAtTime(mode === 'naive' ? LEVEL.naive : 0, now, 0.02);
    nd.di.gain.setTargetAtTime(mode === 'di' ? 0.9 : 0, now, 0.02);
  }, [mode, xo]);
  useEffect(() => { apply(); }, [apply]);

  const stop = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    const nd = nodesRef.current;
    if (nd) { try { nd.src.stop(); } catch { /* already stopped */ } nd.out.disconnect(); nodesRef.current = null; }
    liveRef.current = null;
    setPlaying(false);
  }, []);

  useEffect(() => {
    const onOther = (e: Event) => { if ((e as CustomEvent).detail !== id) stop(); };
    window.addEventListener(FIG_PLAY_EVENT, onOther);
    return () => { window.removeEventListener(FIG_PLAY_EVENT, onOther); stop(); };
  }, [id, stop]);

  // redraw the live analyser while playing
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useEffect(() => {
    if (!playing) return;
    const tick = () => { drawRef.current(); rafRef.current = requestAnimationFrame(tick); };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [playing]);

  const start = () => {
    const ac = getAudio();
    announcePlay(id);
    const sr = ac.sampleRate;
    const data = synthBass(sr);
    const buf = ac.createBuffer(1, data.length, sr);
    buf.copyToChannel(data as Float32Array<ArrayBuffer>, 0);
    const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
    const bq = (type: BiquadFilterType, f: number, q = Math.SQRT1_2, g = 0) => { const b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.gain.value = g; return b; };
    const shaper = (fn: (x: number) => number) => { const s = ac.createWaveShaper(); const c = new Float32Array(4096); for (let i = 0; i < c.length; i++) c[i] = fn(i / 2048 - 1); s.curve = c; s.oversample = '4x'; return s; };
    const gain = (v: number) => { const g = ac.createGain(); g.gain.value = v; return g; };
    const amp = (input: AudioNode, output: AudioNode) => {
      // pre-gain 8 then asymmetric stage; WaveShaper takes [-1,1], so scale input down and fold the drive into the curve
      const pre = gain(1 / 2);
      const s1 = shaper((x) => asym(x * 2 * 8));
      const mid = bq('peaking', 800, 0.8, -3);
      const s2 = shaper((x) => Math.tanh(x * 3));
      const c1 = bq('peaking', 500, 0.8, -5), c2 = bq('peaking', 1800, 1, 5), c3 = bq('lowpass', 4200), c4 = bq('lowpass', 4200);
      input.connect(pre).connect(s1).connect(mid).connect(s2).connect(c1).connect(c2).connect(c3).connect(c4).connect(output);
    };
    const lp = [bq('lowpass', xo), bq('lowpass', xo)], hp = [bq('highpass', xo), bq('highpass', xo), bq('highpass', xo)];
    const cmp = ac.createDynamicsCompressor(); cmp.threshold.value = -18; cmp.ratio.value = 6; cmp.attack.value = 0.003; cmp.release.value = 0.12; cmp.knee.value = 0;
    const sub = gain(0), grit = gain(0), naive = gain(0), dig = gain(0);
    const bus = gain(1), out = gain(0.5);
    const an = ac.createAnalyser(); an.fftSize = 8192; an.smoothingTimeConstant = 0.8;
    src.connect(lp[0]).connect(lp[1]).connect(cmp).connect(sub).connect(bus);
    src.connect(hp[0]).connect(hp[1]); amp(hp[1], hp[2]); hp[2].connect(grit); grit.connect(bus);
    amp(src, naive); naive.connect(bus);
    src.connect(dig).connect(bus);
    bus.connect(an); bus.connect(out); out.connect(ac.destination);
    nodesRef.current = { src, lp, hp, sub, grit, naive, di: dig, out, an };
    liveRef.current = new Float32Array(an.frequencyBinCount);
    apply();
    src.start();
    setPlaying(true);
  };

  // drag the crossover directly on the graph
  const dragging = useRef(false);
  const fromPointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const f = FMIN * Math.pow(FMAX / FMIN, (e.clientX - r.left - 14) / (r.width - 28));
    setXo(Math.round(Math.max(80, Math.min(300, f))));
  };

  const pct = ((xo - 80) / 220) * 100;
  const subOn = mode === 'split' || mode === 'sub';
  const gritOn = mode === 'split' || mode === 'grit';

  return (
    <figure className="fig" aria-labelledby={`${id}-cap`}>
      <div className="fig-head">
        <span className="fig-no">Fig. {n ?? 2}</span>
        <span className="fig-title">{t.title}</span>
        <span className="fig-src">{t.source}</span>
      </div>
      <div className="fig-screen">
        <canvas ref={specRef} role="img" aria-label={t.aria} style={{ cursor: 'ew-resize', touchAction: 'pan-y' }}
          onPointerDown={(e) => { if (mode === 'naive' || mode === 'di') return; dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); fromPointer(e); }}
          onPointerMove={(e) => { if (dragging.current) fromPointer(e); }}
          onPointerUp={() => { dragging.current = false; }} />
        <div className="fig-legend" aria-hidden="true">
          {(mode === 'split' || mode === 'sub') && <span><i style={{ background: COLORS.acc }} />Sub</span>}
          {(mode === 'split' || mode === 'grit') && <span><i style={{ background: COLORS.ink }} />Grit</span>}
          {mode === 'naive' && <span><i style={{ background: COLORS.rec }} />{t.modes.naive}</span>}
          {mode === 'di' && <span><i style={{ background: COLORS.ink }} />DI</span>}
          {playing && <span><i style={{ background: '#5BC26B' }} />Live</span>}
        </div>
      </div>
      <div className="fig-pair">
        <div className={subOn ? 'fig-lane' : 'fig-lane is-off'}>
          <div className="fig-lane-h">{t.subLane}<span>{t.subChip}</span></div>
          <canvas ref={subRef} aria-hidden="true" />
          <div className="fig-chain"><span>LPF {xo} Hz · 24 dB/okt</span><span>{t.comp}</span><span>Mono</span></div>
        </div>
        <div className={gritOn ? 'fig-lane' : 'fig-lane is-off'}>
          <div className="fig-lane-h">{t.gritLane}<span>{t.gritChip}</span></div>
          <canvas ref={gritRef} aria-hidden="true" />
          <div className="fig-chain"><span>HPF {xo} Hz · 24 dB/okt</span><span>Drive</span><span>+5 dB @ 1,8 kHz</span><span>{lang === 'da' ? 'HPF igen' : 'HPF again'}</span></div>
        </div>
      </div>
      <div className="fig-controls">
        <div className="fig-seg" role="group" aria-label={lang === 'da' ? 'Lyt til' : 'Listen to'}>
          {(['di', 'split', 'sub', 'grit', 'naive'] as Mode[]).map((m) => (
            <button key={m} type="button" aria-pressed={mode === m} className={m === 'naive' ? 'is-rec' : undefined} onClick={() => setMode(m)}>
              {t.modes[m]}
            </button>
          ))}
        </div>
        <label className="fig-knob">
          <span>{t.cross}</span>
          <input type="range" min={80} max={300} step={1} value={xo} style={{ '--p': `${pct}%` } as React.CSSProperties} onChange={(e) => setXo(+e.target.value)} />
          <output>{xo} Hz</output>
        </label>
        <button type="button" className="fig-play" aria-pressed={playing} onClick={() => (playing ? stop() : start())}>
          {playing ? <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2h3v8H2zM7 2h3v8H7z" /></svg> : <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" /></svg>}
          <span>{playing ? t.stop : t.listen}</span>
        </button>
      </div>
      <figcaption id={`${id}-cap`}><b>Fig. {n ?? 2}. </b>{t.caption}</figcaption>
    </figure>
  );
}
