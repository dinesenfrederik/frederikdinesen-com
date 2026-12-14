'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { COLORS, MONO, fitCanvas } from './dsp';
import { PM, PalmMode, renderPalm } from './palmMute';
import { FigureShell, FigureProps, Seg, useRedraw } from './parts';

const SR = 32000;
const fmt = (v: number, lang: 'da' | 'en') => {
  const s = (Math.abs(v) < 0.05 ? 0 : v).toFixed(1);
  return (lang === 'da' ? s.replace('.', ',') : s).replace('-', '−');
};

const T = {
  da: {
    title: 'Dynamisk EQ på palm mutes',
    source: 'Målt på en fysisk modelleret rytmeguitar',
    off: 'Ingen EQ', stat: `Statisk cut ${PM.staticCut} dB`, dyn: 'Dynamisk EQ',
    band: `Niveau i ${PM.band[0]}–${PM.band[1]} Hz`, gain: 'EQ-bånd: gain',
    thr: 'Threshold', open: 'Åben akkord', pm: 'Palm mutes',
    read: (mode: PalmMode, pm: string, op: string) =>
      mode === 'off' ? 'Ingen ændring' : mode === 'static' ? `${PM.staticCut} dB hele tiden, også på de åbne akkorder` : `Chugs ${pm} dB · åbne akkorder ${op} dB`,
    caption: (
      <>
        Et riff med palm-mutede chugs og åbne power-akkorder på en lavt stemt guitar. Den øverste kurve viser niveauet i
        150–250 Hz, hvor chuggene buldrer. Et <b>statisk cut</b> på 4 dB tager mudderet, men også kroppen i de åbne akkorder. Den
        <b> dynamiske EQ</b> har hurtig attack (3 ms) og release (60 ms), og threshold er sat, så de åbne akkorder knap rører den. Så
        tager den 3–4 dB på hvert chug og slipper igen, når guitaristen spiller åbent.
      </>
    ),
  },
  en: {
    title: 'Dynamic EQ on palm mutes',
    source: 'Measured on a physically modelled rhythm guitar',
    off: 'No EQ', stat: `Static cut ${PM.staticCut} dB`, dyn: 'Dynamic EQ',
    band: `Level in ${PM.band[0]}–${PM.band[1]} Hz`, gain: 'EQ band: gain',
    thr: 'Threshold', open: 'Open chord', pm: 'Palm mutes',
    read: (mode: PalmMode, pm: string, op: string) =>
      mode === 'off' ? 'No change' : mode === 'static' ? `${PM.staticCut} dB all the time, open chords too` : `Chugs ${pm} dB · open chords ${op} dB`,
    caption: (
      <>
        A riff with palm-muted chugs and open power chords on a low-tuned guitar. The top curve shows the level in 150–250 Hz,
        where the chugs boom. A <b>static cut</b> of 4 dB takes out the mud, but also the body of the open chords. The <b>dynamic
        EQ</b> has a fast attack (3 ms) and release (60 ms), and the threshold is set so the open chords barely touch it. It takes
        3–4 dB off every chug and lets go again when the guitarist plays open.
      </>
    ),
  },
};

export default function PalmMuteFigure({ lang, n }: FigureProps) {
  const t = T[lang];
  const [mode, setMode] = useState<PalmMode>('dynamic');
  const cvRef = useRef<HTMLCanvasElement>(null);

  // Render after mount so server HTML and first client render match (no hydration mismatch).
  const [r, setR] = useState<ReturnType<typeof renderPalm> | null>(null);
  useEffect(() => setR(renderPalm(SR)), []);

  // average gain change on chugs vs open chords (per-note maximum)
  const stats = useMemo(() => {
    if (!r) return { pm: 0, op: 0 };
    const st = Math.round(r.step * SR);
    const pm: number[] = [];
    let op = 0;
    r.muted.forEach((m, s) => {
      let g = 0;
      for (let i = s * st; i < Math.min(r.grDb.length, (s + 1) * st); i++) g = Math.min(g, r.grDb[i]);
      if (m) pm.push(g);
      // open chords: skip the step right after a chug (that's the chug's release tail)
      else if (!(s > 0 && r.muted[s - 1])) op = Math.min(op, g);
    });
    return { pm: pm.reduce((x, y) => x + y, 0) / Math.max(1, pm.length), op };
  }, [r]);

  const draw = useCallback(() => {
    if (!r || !cvRef.current) return;
    const { ctx, w, h } = fitCanvas(cvRef.current, 270);
    const L = 14, R = 14, W = w - L - R;
    const len = r.bandDb.length;
    const nSteps = r.muted.length;

    // shade the open chords
    let s0 = -1;
    for (let s = 0; s <= nSteps; s++) {
      const open = s < nSteps && !r.muted[s];
      if (open && s0 < 0) s0 = s;
      if (!open && s0 >= 0) {
        const x0 = L + (s0 / nSteps) * W, x1 = L + (s / nSteps) * W;
        ctx.fillStyle = 'rgba(236,234,228,.05)'; ctx.fillRect(x0, 22, x1 - x0, h - 40);
        ctx.font = MONO; ctx.fillStyle = COLORS.etched; ctx.textAlign = 'left';
        ctx.fillText(t.open.toUpperCase(), x0 + 6, h - 6);
        s0 = -1;
      }
    }
    ctx.font = MONO; ctx.fillStyle = COLORS.dim; ctx.textAlign = 'left';
    ctx.fillText(t.pm.toUpperCase(), L, h - 6);

    // lane 1: band level
    const a0 = 40, a1 = 150;
    const dMax = r.thr + 7, dMin = r.thr - 13;
    const YA = (db: number) => a0 + ((a1 - a0) * (dMax - Math.max(dMin, Math.min(dMax, db)))) / (dMax - dMin);
    ctx.fillStyle = COLORS.etched; ctx.fillText(t.band.toUpperCase(), L, 16);
    const yT = Math.round(YA(r.thr)) + 0.5;
    // level after the EQ (what's left in the band)
    const after = (i: number) => r.bandDb[i] + (mode === 'dynamic' ? r.grDb[i] : mode === 'static' ? PM.staticCut : 0);
    const col = (fn: (i: number) => number, agg: 'max' | 'min') => {
      const out: number[] = [];
      for (let x = 0; x < W; x++) {
        const i0 = Math.floor((x / W) * len), i1 = Math.max(i0 + 1, Math.floor(((x + 1) / W) * len));
        let v = agg === 'max' ? -200 : 200;
        for (let i = i0; i < i1; i++) v = agg === 'max' ? Math.max(v, fn(i)) : Math.min(v, fn(i));
        out.push(v);
      }
      return out;
    };
    const before = col((i) => r.bandDb[i], 'max');
    const aft = col(after, 'max');
    // removed area (between before and after)
    if (mode !== 'off') {
      ctx.beginPath();
      before.forEach((v, x) => (x ? ctx.lineTo(L + x, YA(v)) : ctx.moveTo(L + x, YA(v))));
      for (let x = aft.length - 1; x >= 0; x--) ctx.lineTo(L + x, YA(aft[x]));
      ctx.closePath(); ctx.fillStyle = 'rgba(224,64,46,.45)'; ctx.fill();
      ctx.beginPath(); before.forEach((v, x) => (x ? ctx.lineTo(L + x, YA(v)) : ctx.moveTo(L + x, YA(v))));
      ctx.strokeStyle = COLORS.ghost; ctx.lineWidth = 1; ctx.stroke();
    }
    ctx.beginPath(); aft.forEach((v, x) => (x ? ctx.lineTo(L + x, YA(v)) : ctx.moveTo(L + x, YA(v))));
    ctx.strokeStyle = COLORS.acc; ctx.lineWidth = 1.6; ctx.stroke(); ctx.lineWidth = 1;
    if (mode === 'dynamic') {
      ctx.setLineDash([4, 4]); ctx.strokeStyle = COLORS.etched;
      ctx.beginPath(); ctx.moveTo(L, yT); ctx.lineTo(L + W, yT); ctx.stroke(); ctx.setLineDash([]);
      ctx.textAlign = 'right'; ctx.fillStyle = COLORS.etched; ctx.fillText(t.thr, L + W, yT - 5);
    }

    // lane 2: gain in the band
    const b0 = 176, b1 = h - 28;
    const YB = (db: number) => b0 + ((b1 - b0) * Math.min(6, -db)) / 6;
    ctx.textAlign = 'left'; ctx.fillStyle = COLORS.etched; ctx.fillText(t.gain.toUpperCase(), L, b0 - 10);
    ctx.textAlign = 'right'; ctx.fillStyle = COLORS.dim;
    [0, -3, -6].forEach((db) => {
      const y = Math.round(YB(db)) + 0.5;
      ctx.strokeStyle = COLORS.grid; ctx.beginPath(); ctx.moveTo(L + 34, y); ctx.lineTo(L + W, y); ctx.stroke();
      ctx.fillText(`${db} dB`.replace('-', '−'), L + 30, y + 4);
    });
    const gain = col((i) => (mode === 'dynamic' ? r.grDb[i] : mode === 'static' ? PM.staticCut : 0), 'min');
    ctx.beginPath(); ctx.moveTo(L + 34, YB(0));
    gain.forEach((v, x) => { if (x >= 34) ctx.lineTo(L + x, YB(v)); });
    ctx.lineTo(L + W, YB(0)); ctx.closePath();
    ctx.fillStyle = mode === 'static' ? 'rgba(224,64,46,.25)' : 'rgba(224,64,46,.45)'; ctx.fill();
    ctx.beginPath(); gain.forEach((v, x) => { if (x === 34) ctx.moveTo(L + x, YB(v)); else if (x > 34) ctx.lineTo(L + x, YB(v)); });
    ctx.strokeStyle = COLORS.rec; ctx.lineWidth = 1.4; ctx.stroke(); ctx.lineWidth = 1;
  }, [r, mode, t]);
  useRedraw(draw, cvRef);

  return (
    <FigureShell n={n} title={t.title} source={t.source} caption={t.caption}>
      <div className="fig-screen">
        <canvas ref={cvRef} role="img" aria-label={t.read(mode, fmt(stats.pm, lang), fmt(stats.op, lang))} />
        <div className="fig-read fig-read-top" aria-live="polite"><b>{t.read(mode, fmt(stats.pm, lang), fmt(stats.op, lang))}</b></div>
      </div>
      <div className="fig-controls">
        <Seg value={mode} onChange={setMode} label="EQ" rec="static"
          options={[{ v: 'off', label: t.off }, { v: 'static', label: t.stat }, { v: 'dynamic', label: t.dyn }]} />
      </div>
    </FigureShell>
  );
}
