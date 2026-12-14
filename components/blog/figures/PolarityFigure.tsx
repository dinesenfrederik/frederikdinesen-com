'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { COLORS, MONO, annotate, biquad, fitCanvas } from './dsp';
import { riff, toBuffer } from './synth';
import { FigureShell, FigureProps, Knob, PlayButton, Seg, usePlayer, useRedraw } from './parts';

type Pol = 'normal' | 'flip';
const SR = 32000;
const PATTERN = 'A---a-a-A---a-a-';
const NOTES = { a: 55 };

const T = {
  da: {
    title: 'Polaritet og fase: DI mod amp',
    source: 'Lyd: bas-DI + amp, fysisk modelleret',
    normal: 'Normal', flip: 'Ø Flip', lat: 'Forsinkelse',
    di: 'DI', amp: 'Amp', sum: 'Summen',
    comb: 'Frekvensgang for DI + amp',
    low: 'Grundtone 55 Hz',
    full: 'fuld bund', lost: 'bunden slukket', part: 'delvist tab',
    notch: (f: number) => `Første hul\n${f < 1000 ? Math.round(f) + ' Hz' : (f / 1000).toFixed(1) + ' kHz'}`,
    dc: 'Bunden\nudslukket',
    caption: (
      <>
        Bas-DI og bas-amp spiller den samme tone. Står de i fase, lægges de sammen, og grundtonen bliver 6 dB kraftigere.
        Tryk <b>Ø Flip</b>, og de to spor slukker hinanden i bunden, så bassen lyder tynd, selv om intet er skruet ned.
        Med <b>forsinkelsen</b> kan du høre, hvad et par millisekunders latency fra reamping gør: der opstår huller i
        frekvensgangen (et kamfilter), og ved cirka 9 ms ville hullet ramme 55 Hz. Derfor skal reampede spor flyttes,
        så bølgeformerne flugter.
      </>
    ),
  },
  en: {
    title: 'Polarity and phase: DI vs. amp',
    source: 'Audio: bass DI + amp, physically modelled',
    normal: 'Normal', flip: 'Ø Flip', lat: 'Delay',
    di: 'DI', amp: 'Amp', sum: 'Sum',
    comb: 'Frequency response of DI + amp',
    low: 'Fundamental 55 Hz',
    full: 'full low end', lost: 'low end cancelled', part: 'partial loss',
    notch: (f: number) => `First notch\n${f < 1000 ? Math.round(f) + ' Hz' : (f / 1000).toFixed(1) + ' kHz'}`,
    dc: 'Low end\ncancelled',
    caption: (
      <>
        The bass DI and the bass amp play the same note. In phase they add up, and the fundamental gets 6 dB stronger.
        Press <b>Ø Flip</b> and the two tracks cancel each other in the low end, so the bass sounds thin even though
        nothing was turned down. The <b>delay</b> lets you hear what a few milliseconds of reamp latency does: notches
        appear in the frequency response (a comb filter), and at about 9 ms the notch would land on 55 Hz. That is why
        reamped tracks need to be nudged until the waveforms line up.
      </>
    ),
  },
};

const ampOf = (x: Float32Array, sr: number) => biquad(Float32Array.from(x, (v) => Math.tanh(v * 1.5) / Math.tanh(1.5)), sr, 'lowpass', 2500);

export default function PolarityFigure({ lang, n }: FigureProps) {
  const t = T[lang];
  const [pol, setPol] = useState<Pol>('normal');
  const [ms, setMs] = useState(0);
  const waveRef = useRef<HTMLCanvasElement>(null);
  const combRef = useRef<HTMLCanvasElement>(null);
  const readRef = useRef<HTMLDivElement>(null);

  const sig = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const di = riff(SR, PATTERN, NOTES);
    return { di, amp: ampOf(di, SR) };
  }, []);

  const s = pol === 'flip' ? -1 : 1;
  const gainAt = useCallback((f: number) => {
    // |1 + s·e^{-j2πfd}| for two equal signals, d in seconds
    const w = 2 * Math.PI * f * (ms / 1000);
    const re = 1 + s * Math.cos(w), im = -s * Math.sin(w);
    return 20 * Math.log10(Math.max(1e-4, Math.hypot(re, im)));
  }, [s, ms]);

  const draw = useCallback(() => {
    if (!sig || !waveRef.current || !combRef.current) return;
    /* waveforms: DI, amp (shifted), and their sum */
    const { ctx, w, h } = fitCanvas(waveRef.current, 210);
    const a0 = Math.round(0.02 * SR), len = Math.round(0.04 * SR), dS = Math.round((ms / 1000) * SR);
    const rowH = (h - 36) / 2, top1 = 28 + rowH / 2, top2 = 28 + rowH * 1.5 + 6;
    let m = 0; for (let i = 0; i < len; i++) m = Math.max(m, Math.abs(sig.di[a0 + i]), Math.abs(sig.amp[a0 + i]));
    const X = (i: number) => 12 + ((w - 24) * i) / (len - 1);
    const line = (get: (i: number) => number, mid: number, scale: number, color: string, lw: number) => {
      ctx.beginPath();
      for (let i = 0; i < len; i++) { const y = mid - (get(i) / m) * scale; if (i) ctx.lineTo(X(i), y); else ctx.moveTo(X(i), y); }
      ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.stroke();
    };
    ctx.strokeStyle = COLORS.grid;
    [top1, top2].forEach((y) => { ctx.beginPath(); ctx.moveTo(12, Math.round(y) + 0.5); ctx.lineTo(w - 12, Math.round(y) + 0.5); ctx.stroke(); });
    const ampAt = (i: number) => s * (a0 + i - dS >= 0 ? sig.amp[a0 + i - dS] : 0);
    line((i) => sig.di[a0 + i], top1, rowH * 0.42, COLORS.acc, 1.4);
    line(ampAt, top1, rowH * 0.42, COLORS.ink, 1.1);
    const sumAt = (i: number) => (sig.di[a0 + i] + ampAt(i)) / 2;
    line(sumAt, top2, rowH * 0.42, pol === 'flip' || ms > 3 ? COLORS.rec : COLORS.ink, 1.8);
    ctx.font = MONO; ctx.fillStyle = COLORS.dim;
    ctx.fillText(`${t.di} + ${t.amp}`.toUpperCase(), 12, 16);
    ctx.fillText(t.sum.toUpperCase(), 12, 28 + rowH + 10);

    /* comb response */
    const C = fitCanvas(combRef.current, 160), c = C.ctx;
    const L = 12, R = 12, ct = 40, cb = C.h - 22, fmin = 20, fmax = 10000;
    const fx = (f: number) => L + ((C.w - L - R) * Math.log(f / fmin)) / Math.log(fmax / fmin);
    const Y = (db: number) => ct + ((cb - ct) * (8 - Math.max(-30, Math.min(8, db)))) / 38;
    c.font = MONO; c.fillStyle = COLORS.dim; c.fillText(t.comb.toUpperCase(), 12, 16);
    c.textAlign = 'center';
    [50, 100, 200, 500, 1000, 2000, 5000].forEach((f) => { const x = Math.round(fx(f)) + 0.5; c.strokeStyle = COLORS.grid; c.beginPath(); c.moveTo(x, ct); c.lineTo(x, cb); c.stroke(); c.fillStyle = COLORS.dim; c.fillText(f >= 1000 ? `${f / 1000}k` : String(f), x, C.h - 6); });
    c.textAlign = 'left';
    [6, 0, -12, -24].forEach((db) => { const y = Math.round(Y(db)) + 0.5; c.strokeStyle = COLORS.grid; c.beginPath(); c.moveTo(L, y); c.lineTo(C.w - R, y); c.stroke(); c.fillStyle = COLORS.dim; c.fillText(`${db > 0 ? '+' : ''}${db} dB`, L + 2, y - 3); });
    c.beginPath();
    for (let x = L; x <= C.w - R; x++) { const f = fmin * Math.pow(fmax / fmin, (x - L) / (C.w - L - R)); const y = Y(gainAt(f)); if (x === L) c.moveTo(x, y); else c.lineTo(x, y); }
    c.strokeStyle = pol === 'flip' || ms > 0 ? COLORS.acc : COLORS.ink; c.lineWidth = 1.5; c.stroke();
    // 55 Hz marker
    const x55 = fx(55); c.setLineDash([3, 3]); c.strokeStyle = COLORS.acc; c.beginPath(); c.moveTo(x55, ct); c.lineTo(x55, cb); c.stroke(); c.setLineDash([]);
    if (pol === 'flip' && ms < 0.5) annotate(c, fx(30), Y(gainAt(30)), fx(30) + 60, cb - 12, t.dc, COLORS.rec);
    else if (ms > 0.05) {
      const fn = pol === 'flip' ? 1000 / ms : 500 / ms;
      if (fn < fmax) { const x = fx(fn); annotate(c, x, Y(-30), x + (x > C.w * 0.7 ? -50 : 40), cb - 30, t.notch(fn), COLORS.rec); }
    }

    const g55 = gainAt(55);
    if (readRef.current) {
      const state = g55 > 4 ? t.full : g55 < -6 ? t.lost : t.part;
      const color = g55 > 4 ? COLORS.ink : COLORS.rec;
      readRef.current.innerHTML = `${t.low} <b style="color:${color}">${g55 > 0 ? '+' : ''}${g55.toFixed(1)} dB</b><br>${state}`;
    }
  }, [sig, ms, s, pol, gainAt, t]);
  useRedraw(draw, waveRef);

  /* audio: DI + (delayed, polarity-switched) amp */
  const player = usePlayer((ac) => {
    const di = riff(ac.sampleRate, PATTERN, NOTES);
    const s1 = ac.createBufferSource(), s2 = ac.createBufferSource();
    s1.buffer = toBuffer(ac, di); s2.buffer = toBuffer(ac, ampOf(di, ac.sampleRate));
    s1.loop = s2.loop = true;
    const delay = ac.createDelay(0.02); const polG = ac.createGain(); const out = ac.createGain(); out.gain.value = 0.42;
    s1.connect(out); s2.connect(delay).connect(polG).connect(out); out.connect(ac.destination);
    const when = ac.currentTime + 0.05; s1.start(when); s2.start(when);
    return { nodes: { delay, polG }, stop: () => { try { s1.stop(); s2.stop(); } catch { /* stopped */ } out.disconnect(); } };
  });
  useEffect(() => {
    const nd = player.nodes();
    if (nd) { nd.delay.delayTime.value = ms / 1000; nd.polG.gain.value = s; }
  }, [player, ms, s]);

  return (
    <FigureShell n={n} title={t.title} source={t.source} caption={t.caption}>
      <div className="fig-screen">
        <canvas ref={waveRef} role="img" aria-label={lang === 'da' ? 'Bølgeformer for bas-DI og bas-amp og deres sum' : 'Waveforms of bass DI and bass amp and their sum'} />
        <div className="fig-legend fig-legend-r" aria-hidden="true"><span><i style={{ background: COLORS.acc }} />{t.di}</span><span><i style={{ background: COLORS.ink }} />{t.amp}</span></div>
      </div>
      <div className="fig-screen" style={{ marginTop: 10 }}>
        <canvas ref={combRef} aria-hidden="true" />
        <div className="fig-read fig-read-top" ref={readRef} aria-hidden="true" />
      </div>
      <div className="fig-controls">
        <Seg value={pol} onChange={setPol} label={lang === 'da' ? 'Polaritet' : 'Polarity'} rec="flip"
          options={[{ v: 'normal', label: t.normal }, { v: 'flip', label: t.flip }]} />
        <Knob label={t.lat} min={0} max={5} step={0.1} value={ms} onChange={setMs} format={(v) => `${v.toFixed(1)} ms`} />
        <PlayButton playing={player.playing} onClick={player.toggle} lang={lang} />
      </div>
    </FigureShell>
  );
}
