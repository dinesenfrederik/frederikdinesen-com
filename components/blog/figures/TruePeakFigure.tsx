'use client';

import React, { useCallback, useMemo, useRef, useState } from 'react';
import { COLORS, MONO, annotate, dbToLin, fitCanvas, linToDb } from './dsp';
import { TP_WINDOW } from './truePeakWindow';
import { FigureShell, FigureProps, Seg, useRedraw } from './parts';

type Mode = 'sp' | 'tp' | 'spotify';
const OS = 16;   // drawing oversampling
const HW = 24;   // reconstruction filter half-width, samples

/** Band-limited reconstruction between the samples (windowed sinc), i.e. what a DAC or codec "sees". */
function reconstruct(x: number[], ctx: number, n: number) {
  const out: number[] = [];
  for (let i = 0; i < n * OS; i++) {
    const tpos = ctx + i / OS;
    const c = Math.floor(tpos);
    let v = 0;
    for (let k = c - HW; k <= c + HW + 1; k++) {
      if (k < 0 || k >= x.length) continue;
      const d = tpos - k;
      const s = d === 0 ? 1 : Math.sin(Math.PI * d) / (Math.PI * d);
      const wn = Math.abs(d) > HW + 1 ? 0 : 0.42 + 0.5 * Math.cos((Math.PI * d) / (HW + 1)) + 0.08 * Math.cos((2 * Math.PI * d) / (HW + 1));
      v += x[k] * s * wn;
    }
    out.push(v);
  }
  return out;
}

const fmt = (v: number, lang: 'da' | 'en', d = 1) => {
  const s = (Math.abs(v) < 0.05 ? 0 : v).toFixed(d);
  const signed = v > 0.05 ? '+' + s : s;
  return (lang === 'da' ? signed.replace('.', ',') : signed).replace('-', '−');
};

const T = {
  da: {
    title: 'True peak: toppen mellem to samples',
    source: 'Lost Track-omkvædet, presset 2 dB hårdere (44,1 kHz, 0,6 ms udsnit)',
    sp: '0,0 dBFS sample peak', tp: 'True Peak-limiter −1,0 dBTP', spotify: 'Efter Spotify (−7,9 dB)',
    samples: 'Samples', curve: 'Rekonstrueret bølgeform',
    isp: (v: string) => `Inter-sample peak\n${v} dBTP`,
    readSP: 'Sample peak', readTP: 'True peak',
    caption: (
      <>
        Prikkerne er de samples, der ligger i filen. Kurven er den bølgeform, en D/A-konverter eller en codec genskaber ud fra
        dem. Her er Lost Track-omkvædet presset 2 dB hårdere ind i en grænse på 0,0 dBFS uden True Peak-detektion (−6,2 LUFS).
        Ingen sample går over 0,0 dBFS, men kurven gør: inter-sample peaks på op til +0,6 dBTP. En <b>True Peak-limiter på −1,0
        dBTP</b> holder kurven under loftet. Og <b>efter Spotify</b>, som skruer masteren 7,9 dB ned til −14 LUFS, er der over
        7 dB luft tilbage. Derfor lyder høje masters ikke ødelagte på Spotify.
      </>
    ),
  },
  en: {
    title: 'True peak: the peak between two samples',
    source: 'Lost Track chorus, pushed 2 dB harder (44.1 kHz, 0.6 ms window)',
    sp: '0.0 dBFS sample peak', tp: 'True peak limiter −1.0 dBTP', spotify: 'After Spotify (−7.9 dB)',
    samples: 'Samples', curve: 'Reconstructed waveform',
    isp: (v: string) => `Inter-sample peak\n${v} dBTP`,
    readSP: 'Sample peak', readTP: 'True peak',
    caption: (
      <>
        The dots are the samples stored in the file. The curve is the waveform a D/A converter or a codec rebuilds from them.
        Here the Lost Track chorus is pushed 2 dB harder into a 0.0 dBFS limit without true-peak detection (−6.2 LUFS). No
        sample goes above 0.0 dBFS, but the curve does: inter-sample peaks of up to +0.6 dBTP. A <b>true peak limiter at −1.0
        dBTP</b> keeps the curve under the ceiling. And <b>after Spotify</b>, which turns the master down 7.9 dB to −14 LUFS,
        there are more than 7 dB of headroom left. That is why loud masters don’t sound broken on Spotify.
      </>
    ),
  },
};

export default function TruePeakFigure({ lang, n }: FigureProps) {
  const t = T[lang];
  const [mode, setMode] = useState<Mode>('sp');
  const cvRef = useRef<HTMLCanvasElement>(null);

  const base = useMemo(() => {
    const x = TP_WINDOW.data.map((v) => v / 10000);
    const rec = reconstruct(x, TP_WINDOW.ctx, TP_WINDOW.n);
    const samples = x.slice(TP_WINDOW.ctx, TP_WINDOW.ctx + TP_WINDOW.n);
    const tp = Math.max(...rec.map(Math.abs));
    const sp = Math.max(...samples.map(Math.abs));
    return { rec, samples, tp, sp };
  }, []);

  const gainDb = mode === 'sp' ? 0 : mode === 'tp' ? -1 - linToDb(base.tp) : -14 - TP_WINDOW.lufs;

  const draw = useCallback(() => {
    if (!cvRef.current) return;
    const { ctx, w, h } = fitCanvas(cvRef.current, 280);
    const g = dbToLin(gainDb);
    const L = 64, R = 16, top = 40, bot = h - 18;
    const yMax = 1.12, yMin = 0;
    const Y = (v: number) => bot - ((bot - top) * (v - yMin)) / (yMax - yMin);
    const X = (i: number) => L + ((w - L - R) * i) / (TP_WINDOW.n - 1);

    // dBFS grid
    ctx.font = MONO; ctx.textAlign = 'right';
    [[0, '0 dBFS'], [-1, '−1'], [-6, '−6'], [-12, '−12']].forEach(([db, lab]) => {
      const y = Math.round(Y(dbToLin(db as number))) + 0.5;
      ctx.strokeStyle = db === 0 ? COLORS.etched : COLORS.grid;
      if (db === -1) ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(w - R, y); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = db === 0 ? COLORS.ink : COLORS.dim; ctx.fillText(String(lab), L - 8, y + 4);
    });

    // over-the-top area
    const pts = base.rec.map((v, i) => [L + ((w - L - R) * i) / (base.rec.length - 1 - (OS - 1)), v * g] as [number, number]).filter(([x]) => x <= w - R);
    ctx.beginPath();
    let open = false;
    pts.forEach(([x, v]) => {
      if (v > 1) { if (!open) { ctx.moveTo(x, Y(1)); open = true; } ctx.lineTo(x, Y(v)); }
      else if (open) { ctx.lineTo(x, Y(1)); ctx.closePath(); open = false; }
    });
    if (open) ctx.closePath();
    ctx.fillStyle = 'rgba(224,64,46,.55)'; ctx.fill();

    // stems + samples
    base.samples.forEach((v, i) => {
      const x = X(i), y = Y(v * g);
      ctx.strokeStyle = COLORS.ghost; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(Math.round(x) + 0.5, bot); ctx.lineTo(Math.round(x) + 0.5, y); ctx.stroke();
    });
    // reconstructed curve
    ctx.beginPath(); pts.forEach(([x, v], i) => (i ? ctx.lineTo(x, Y(v)) : ctx.moveTo(x, Y(v))));
    ctx.strokeStyle = gainDb === 0 ? COLORS.ink : COLORS.acc; ctx.lineWidth = 1.6; ctx.stroke(); ctx.lineWidth = 1;
    base.samples.forEach((v, i) => {
      ctx.beginPath(); ctx.arc(X(i), Y(v * g), 3, 0, Math.PI * 2);
      ctx.fillStyle = v * g >= 0.999 ? COLORS.ink : COLORS.etched; ctx.fill();
    });

    // annotate the highest point of the curve
    let bi = 0; pts.forEach(([, v], i) => { if (v > pts[bi][1]) bi = i; });
    const [px, pv] = pts[bi];
    const tpDb = linToDb(base.tp * g);
    annotate(ctx, px, Y(pv), px + (px > w * 0.6 ? -70 : 60), top - 14, mode === 'sp' ? t.isp(fmt(tpDb, lang)) : `${t.readTP} ${fmt(tpDb, lang)} dBTP`, mode === 'sp' ? COLORS.rec : COLORS.acc);
  }, [base, gainDb, mode, t, lang]);
  useRedraw(draw, cvRef);

  const spDb = linToDb(base.sp * dbToLin(gainDb));
  const tpDb = linToDb(base.tp * dbToLin(gainDb));
  return (
    <FigureShell n={n} title={t.title} source={t.source} caption={t.caption}>
      <div className="fig-screen">
        <canvas ref={cvRef} role="img" aria-label={`${t.readSP} ${fmt(spDb, lang)} dBFS, ${t.readTP} ${fmt(tpDb, lang)} dBTP`} />
        <div className="fig-legend fig-legend-r" aria-hidden="true">
          <span><i style={{ background: COLORS.etched, height: 6, width: 6, borderRadius: 3 }} />{t.samples}</span>
          <span><i style={{ background: COLORS.ink }} />{t.curve}</span>
        </div>
      </div>
      <dl className="fig-facts">
        <div><dt>{t.readSP}</dt><dd><b>{fmt(spDb, lang)} dBFS</b></dd></div>
        <div><dt>{t.readTP}</dt><dd><b className={tpDb > 0 ? 'is-rec' : undefined}>{fmt(tpDb, lang)} dBTP</b></dd></div>
        <div><dt>LUFS</dt><dd><b>{fmt(TP_WINDOW.lufs + gainDb, lang)} LUFS</b></dd></div>
      </dl>
      <div className="fig-controls">
        <Seg value={mode} onChange={setMode} label={lang === 'da' ? 'Grænse' : 'Ceiling'} rec="sp"
          options={[{ v: 'sp', label: t.sp }, { v: 'tp', label: t.tp }, { v: 'spotify', label: t.spotify }]} />
      </div>
    </FigureShell>
  );
}
