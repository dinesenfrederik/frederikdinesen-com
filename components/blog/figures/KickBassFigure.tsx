'use client';

import React, { useCallback, useMemo, useRef, useState } from 'react';
import { COLORS, MONO, annotate, fitCanvas, spectrum } from './dsp';
import { kick, normalize, place, riff } from './synth';
import { FigureShell, FigureProps, Seg, useRedraw } from './parts';

type Mode = 'm1' | 'm2' | 'clash';
const SR = 32000;
const KICK_STEPS = Array.from({ length: 16 }, (_, i) => i * 2);
const SETUP: Record<Mode, { kickHz: number; pattern: string; notes: Record<string, number>; band: [number, number]; label: string }> = {
  // Method 1: kick owns the sub (~55 Hz), bass sits higher (~73–82 Hz)
  m1: { kickHz: 55, pattern: 'D-ddd-D-ddd-E-e-D-ddd-D-ddd-E-e-', notes: { d: 73.42, e: 82.41 }, band: [65, 95], label: '73–82 Hz' },
  // Method 2: bass owns the sub (~49–55 Hz), kick sits higher (~85 Hz)
  m2: { kickHz: 85, pattern: 'A-aaa-A-aaa-G-g-A-aaa-A-aaa-G-g-', notes: { a: 55, g: 49 }, band: [44, 62], label: '49–55 Hz' },
  // Both on 55 Hz
  clash: { kickHz: 55, pattern: 'A-aaa-A-aaa-A-a-A-aaa-A-aaa-A-a-', notes: { a: 55 }, band: [45, 65], label: '55 Hz' },
};

const T = {
  da: {
    title: 'Hvem ejer 50–90 Hz?',
    source: 'Målt på syntetisk kick + fysisk modelleret bas',
    m1: 'Metode 1', m2: 'Metode 2', clash: 'Konflikt',
    desc: {
      m1: 'Kicket ejer sub’en, bassen ligger højere',
      m2: 'Bassen ejer sub’en, kicket slår højere',
      clash: 'Begge har deres top på 55 Hz',
    } as Record<Mode, string>,
    kick: 'Kick', bass: 'Bas', overlap: 'Overlap',
    clashNote: 'Samme frekvens:\nde slås om pladsen',
    caption: (
      <>
        Det målte spektrum af kick (amber) og bas (hvid) i bunden. I <b>metode 1</b> ejer kicket sub’en omkring 55 Hz,
        og bassens grundtone ligger på 73–82 Hz. I <b>metode 2</b> er det omvendt: bassen ligger dybt, og kicket slår
        omkring 85 Hz. I <b>Konflikt</b> har begge deres top på 55 Hz, og det røde felt viser, hvor de dækker hinanden.
        Det er her, kicket forsvinder i bassen.
      </>
    ),
  },
  en: {
    title: 'Who owns 50–90 Hz?',
    source: 'Measured on a synthesized kick + physically modelled bass',
    m1: 'Method 1', m2: 'Method 2', clash: 'Clash',
    desc: {
      m1: 'The kick owns the sub, the bass sits higher',
      m2: 'The bass owns the sub, the kick hits higher',
      clash: 'Both peak at 55 Hz',
    } as Record<Mode, string>,
    kick: 'Kick', bass: 'Bass', overlap: 'Overlap',
    clashNote: 'Same frequency:\nthey fight for space',
    caption: (
      <>
        The measured spectrum of the kick (amber) and the bass (white) in the low end. In <b>method 1</b> the kick owns
        the sub around 55 Hz and the bass fundamental sits at 73–82 Hz. In <b>method 2</b> it is the other way round: the
        bass sits low and the kick hits around 85 Hz. In <b>Clash</b> both peak at 55 Hz, and the red area shows where
        they cover each other. That is where the kick disappears into the bass.
      </>
    ),
  },
};

function tracks(sr: number, mode: Mode) {
  const c = SETUP[mode];
  const bass = riff(sr, c.pattern, c.notes);
  const k = place(new Float32Array(bass.length), kick(sr, c.kickHz), KICK_STEPS, sr);
  return { bass, kick: normalize(k, 0.8) };
}

export default function KickBassFigure({ lang, n }: FigureProps) {
  const t = T[lang];
  const [mode, setMode] = useState<Mode>('m1');
  const specRef = useRef<HTMLCanvasElement>(null);

  const spectra = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const { bass, kick: k } = tracks(SR, mode);
    const ks = spectrum(k, SR, 16384), bs = spectrum(bass, SR, 16384);
        // level-match on the bass fundamental, 3 dB under the kick peak
    const [b0, b1] = SETUP[mode].band;
    let km = -300, bm = -300;
    for (let f = 30; f < 140; f *= 1.01) km = Math.max(km, ks(f));
    for (let f = b0; f < b1; f *= 1.01) bm = Math.max(bm, bs(f));
    const off = km - 3 - bm;
    return { kick: ks, bass: (f: number) => bs(f) + off };
  }, [mode]);

  const draw = useCallback(() => {
    if (!spectra || !specRef.current) return;
    const { ctx, w, h } = fitCanvas(specRef.current, 270);
    const L = 14, R = 14, top = 60, bot = h - 22, fmin = 25, fmax = 1000, RANGE = 42;
    const fx = (f: number) => L + ((w - L - R) * Math.log(f / fmin)) / Math.log(fmax / fmin);
    const xf = (x: number) => fmin * Math.pow(fmax / fmin, (x - L) / (w - L - R));
    let ref = -300;
    for (let x = L; x <= w - R; x += 2) ref = Math.max(ref, spectra.kick(xf(x)), spectra.bass(xf(x)));
    const Y = (db: number) => top + ((bot - top) * Math.min(RANGE, Math.max(0, ref - db))) / RANGE;

    ctx.font = MONO; ctx.textAlign = 'center';
    [30, 40, 50, 60, 80, 100, 150, 200, 300, 500, 1000].forEach((f) => {
      const x = Math.round(fx(f)) + 0.5;
      ctx.strokeStyle = COLORS.grid; ctx.beginPath(); ctx.moveTo(x, top - 6); ctx.lineTo(x, bot); ctx.stroke();
      ctx.fillStyle = COLORS.dim; ctx.fillText(f >= 1000 ? '1k' : String(f), x, h - 6);
    });
    ctx.textAlign = 'left';
    // the 50–90 Hz battleground
    ctx.fillStyle = 'rgba(236,234,228,.04)'; ctx.fillRect(fx(50), top - 6, fx(90) - fx(50), bot - top + 6);
    ctx.fillStyle = COLORS.dim; ctx.fillText('50–90 Hz', fx(50) + 4, top - 12);

    const pts = (fn: (f: number) => number) => { const p: [number, number][] = []; for (let x = L; x <= w - R; x += 2) p.push([x, Y(fn(xf(x)))]); return p; };
    const kp = pts(spectra.kick), bp = pts(spectra.bass);
    // overlap: the area under BOTH curves in the low end (≤ 92 Hz), where both are within 9 dB of the loudest point
    ctx.beginPath();
    let open = false;
    kp.forEach(([x], i) => {
      const yo = Math.max(kp[i][1], bp[i][1]);
      const hot = yo < Y(ref - 9) && xf(x) <= 92;
      if (hot) { if (!open) { ctx.moveTo(x, bot); open = true; } ctx.lineTo(x, yo); }
      else if (open) { ctx.lineTo(x, bot); open = false; }
    });
    if (open) ctx.lineTo(kp[kp.length - 1][0], bot);
    ctx.fillStyle = 'rgba(224,64,46,.45)'; ctx.fill();

    const stroke = (p: [number, number][], color: string, fill: string, lw: number) => {
      ctx.beginPath(); p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.lineTo(w - R, bot); ctx.lineTo(L, bot); ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
      ctx.beginPath(); p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.stroke();
    };
    stroke(bp, COLORS.ink, 'rgba(236,234,228,.05)', 1.5);
    stroke(kp, COLORS.acc, 'rgba(242,165,65,.12)', 2);

    // peak labels
    const peak = (fn: (f: number) => number, f0 = 30, f1 = 140) => { let bf = f0, bd = -300; for (let f = f0; f < f1; f *= 1.01) { const d = fn(f); if (d > bd) { bd = d; bf = f; } } return { f: bf, d: bd }; };
    const pk = peak(spectra.kick), pb = peak(spectra.bass, ...SETUP[mode].band);
    if (mode === 'clash') {
      annotate(ctx, fx(pk.f), Y(pk.d), fx(pk.f) - 20, top + 30, t.clashNote, COLORS.rec);
    } else {
      const kRight = pk.f > pb.f;
      annotate(ctx, fx(pk.f), Y(pk.d), fx(pk.f) + (kRight ? 70 : -40), top + 6, `${t.kick} ${Math.round(SETUP[mode].kickHz)} Hz`, COLORS.acc);
      annotate(ctx, fx(pb.f), Y(pb.d), fx(pb.f) + (kRight ? -40 : 70), top + 34, `${t.bass} ${SETUP[mode].label}`);
    }
  }, [spectra, mode, t]);
  useRedraw(draw, specRef);

  return (
    <FigureShell n={n} title={t.title} source={t.source} caption={t.caption}>
      <div className="fig-screen">
        <canvas ref={specRef} role="img" aria-label={lang === 'da' ? 'Spektrum af kick og bas mellem 25 og 1000 Hz' : 'Spectrum of kick and bass from 25 to 1000 Hz'} />
        <div className="fig-legend fig-legend-r" aria-hidden="true">
          <span><i style={{ background: COLORS.acc }} />{t.kick}</span>
          <span><i style={{ background: COLORS.ink }} />{t.bass}</span>
          <span><i style={{ background: COLORS.rec }} />{t.overlap}</span>
        </div>
        <div className="fig-desc">{t.desc[mode]}</div>
      </div>
      <div className="fig-controls">
        <Seg value={mode} onChange={setMode} label={lang === 'da' ? 'Fordeling' : 'Split'} rec="clash"
          options={[{ v: 'm1', label: t.m1 }, { v: 'm2', label: t.m2 }, { v: 'clash', label: t.clash }]} />
      </div>
    </FigureShell>
  );
}
