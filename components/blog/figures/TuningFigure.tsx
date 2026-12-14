'use client';

import React, { useCallback, useRef, useState } from 'react';
import { COLORS, MONO, fitCanvas } from './dsp';
import { FigureShell, FigureProps, Seg, useRedraw } from './parts';

type Tuning = 'e' | 'd' | 'a' | 'g' | 'f';
// Lowest open string. HPF ranges are the ones given in the article's high-pass checklist.
const TUNINGS: Record<Tuning, { name: string; note: string; hz: number; hpf: [number, number]; slope?: string }> = {
  e: { name: 'E standard', note: 'E2', hz: 82.41, hpf: [80, 90] },
  d: { name: 'Drop D', note: 'D2', hz: 73.42, hpf: [80, 90] },
  a: { name: 'Drop A', note: 'A1', hz: 55.0, hpf: [60, 75], slope: '12' },
  g: { name: 'Drop G', note: 'G1', hz: 49.0, hpf: [60, 75], slope: '12' },
  f: { name: 'Drop F', note: 'F1', hz: 43.65, hpf: [60, 75], slope: '12' },
};
const KICK: [number, number] = [50, 65];
const BASS: [number, number] = [70, 90];
const MUD: [number, number] = [150, 350];

const T = {
  da: {
    title: 'Drop-tuning-kortet',
    source: 'Værdier fra artiklen',
    lanes: { kick: 'Kick-grundtone', bass: 'Bas-grundtone', mud: 'Palm mute-mudder', hpf: 'Guitar-HPF' },
    low: 'Laveste grundtone', hpfL: 'High-pass på guitaren', mudL: 'Dynamisk EQ på palm mutes', slope: 'Blid hældning, 12 dB/okt', classic: 'Den klassiske placering',
    where: (hz: number) => hz >= KICK[0] && hz <= KICK[1] ? 'ligger oven i kicket' : hz >= BASS[0] && hz <= BASS[1] ? 'ligger oven i bassen' : hz < KICK[0] ? 'ligger under kickets grundtone' : 'ligger over kick og bas',
    caption: (
      <>
        Vælg stemning og se, hvor guitarens dybeste grundtone lander i forhold til kick og bas (metode 1). I E standard
        ligger guitaren over begge. I Drop A rammer den lige oven i kickets 50–65 Hz, og derfor skal guitarens high-pass
        ned omkring 60–75 Hz med en blid hældning i stedet for den klassiske 80–90 Hz. Palm mute-mudderet i 150–350 Hz
        ligger det samme sted, uanset stemning.
      </>
    ),
  },
  en: {
    title: 'The drop-tuning map',
    source: 'Values from the article',
    lanes: { kick: 'Kick fundamental', bass: 'Bass fundamental', mud: 'Palm-mute mud', hpf: 'Guitar HPF' },
    low: 'Lowest fundamental', hpfL: 'High-pass on the guitar', mudL: 'Dynamic EQ on palm mutes', slope: 'Gentle slope, 12 dB/oct', classic: 'The classic placement',
    where: (hz: number) => hz >= KICK[0] && hz <= KICK[1] ? 'lands right on the kick' : hz >= BASS[0] && hz <= BASS[1] ? 'lands right on the bass' : hz < KICK[0] ? 'sits below the kick fundamental' : 'sits above kick and bass',
    caption: (
      <>
        Pick a tuning and see where the guitar’s lowest fundamental lands against the kick and bass (method 1). In E
        standard the guitar sits above both. In Drop A it lands right on the kick’s 50–65 Hz, which is why the guitar
        high-pass goes down to around 60–75 Hz with a gentle slope instead of the classic 80–90 Hz. The palm-mute mud at
        150–350 Hz stays in the same place whatever the tuning.
      </>
    ),
  },
};

export default function TuningFigure({ lang, n }: FigureProps) {
  const t = T[lang];
  const [tun, setTun] = useState<Tuning>('a');
  const cvRef = useRef<HTMLCanvasElement>(null);
  const cur = TUNINGS[tun];
  const hit = cur.hz >= KICK[0] && cur.hz <= BASS[1];

  const draw = useCallback(() => {
    if (!cvRef.current) return;
    const { ctx, w, h } = fitCanvas(cvRef.current, 230);
    const L = 128, R = 16, fmin = 30, fmax = 500;
    const fx = (f: number) => L + ((w - L - R) * Math.log(f / fmin)) / Math.log(fmax / fmin);
    const rows = [
      { key: 'kick', label: t.lanes.kick, r: KICK, color: COLORS.acc },
      { key: 'bass', label: t.lanes.bass, r: BASS, color: COLORS.ink },
      { key: 'hpf', label: t.lanes.hpf, r: cur.hpf, color: COLORS.etched },
      { key: 'mud', label: t.lanes.mud, r: MUD, color: COLORS.dim },
    ];
    const top = 54, rowH = 30, axisY = top + rows.length * rowH + 6;
    // axis
    ctx.font = MONO; ctx.textAlign = 'center';
    [30, 40, 50, 60, 80, 100, 150, 200, 300, 500].forEach((f) => {
      const x = Math.round(fx(f)) + 0.5;
      ctx.strokeStyle = COLORS.grid; ctx.beginPath(); ctx.moveTo(x, top - 8); ctx.lineTo(x, axisY); ctx.stroke();
      ctx.fillStyle = COLORS.dim; ctx.fillText(String(f), x, axisY + 16);
    });
    ctx.fillText('Hz', w - R - 6, axisY + 30);
    // lanes
    rows.forEach((row, i) => {
      const y = top + i * rowH;
      ctx.textAlign = 'right'; ctx.fillStyle = COLORS.etched; ctx.fillText(row.label, L - 12, y + rowH / 2 + 4);
      const x0 = fx(row.r[0]), x1 = fx(row.r[1]);
      const clash = (row.key === 'kick' || row.key === 'bass') && cur.hz >= row.r[0] && cur.hz <= row.r[1];
      ctx.fillStyle = clash ? 'rgba(224,64,46,.45)' : row.key === 'hpf' ? 'rgba(154,161,170,.18)' : row.key === 'kick' ? 'rgba(242,165,65,.28)' : 'rgba(236,234,228,.12)';
      ctx.fillRect(x0, y + 6, x1 - x0, rowH - 12);
      ctx.strokeStyle = clash ? COLORS.rec : row.color; ctx.lineWidth = 1; ctx.strokeRect(Math.round(x0) + 0.5, y + 6.5, Math.round(x1 - x0), rowH - 13);
      if (row.key === 'hpf') {
        // the filter's gentle roll-off below the range
        ctx.beginPath(); ctx.moveTo(x0, y + 6); ctx.quadraticCurveTo(x0 - 26, y + 8, x0 - 44, y + rowH - 6);
        ctx.strokeStyle = COLORS.etched; ctx.stroke();
      }
    });
    // guitar fundamental + harmonics
    const gx = fx(cur.hz);
    for (let k = 2; k <= 6; k++) {
      const x = fx(cur.hz * k); if (x > w - R) break;
      ctx.strokeStyle = 'rgba(242,165,65,.35)'; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(x, top - 4); ctx.lineTo(x, axisY); ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.strokeStyle = hit ? COLORS.rec : COLORS.acc; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(gx, top - 8); ctx.lineTo(gx, axisY); ctx.stroke(); ctx.lineWidth = 1;
    ctx.fillStyle = hit ? COLORS.rec : COLORS.acc;
    ctx.beginPath(); ctx.moveTo(gx - 6, top - 22); ctx.lineTo(gx + 6, top - 22); ctx.lineTo(gx, top - 12); ctx.closePath(); ctx.fill();
    ctx.textAlign = gx > w - 160 ? 'right' : 'left';
    ctx.font = '600 13px "IBM Plex Mono", ui-monospace, monospace';
    ctx.fillText(`${cur.name} · ${cur.note} ${cur.hz.toFixed(cur.hz < 50 ? 2 : 1)} Hz`, gx + (gx > w - 160 ? -10 : 10), top - 26);
    ctx.font = MONO; ctx.fillStyle = COLORS.dim; ctx.textAlign = 'left';
    ctx.fillText(lang === 'da' ? 'GUITAR' : 'GUITAR', 12, 18);
  }, [cur, hit, t, lang]);
  useRedraw(draw, cvRef);

  return (
    <FigureShell n={n} title={t.title} source={t.source} caption={t.caption}>
      <div className="fig-screen">
        <canvas ref={cvRef} role="img" aria-label={`${cur.name}: ${t.low} ${cur.hz} Hz, ${t.where(cur.hz)}`} />
      </div>
      <dl className="fig-facts">
        <div><dt>{t.low}</dt><dd><b className={hit ? 'is-rec' : undefined}>{cur.note} · {cur.hz.toFixed(cur.hz < 50 ? 2 : 1)} Hz</b> {t.where(cur.hz)}</dd></div>
        <div><dt>{t.hpfL}</dt><dd><b>{cur.hpf[0]}–{cur.hpf[1]} Hz</b>{cur.slope ? t.slope : t.classic}</dd></div>
        <div><dt>{t.mudL}</dt><dd><b>{MUD[0]}–{MUD[1]} Hz</b></dd></div>
      </dl>
      <div className="fig-controls">
        <Seg value={tun} onChange={setTun} label={lang === 'da' ? 'Stemning' : 'Tuning'}
          options={(Object.keys(TUNINGS) as Tuning[]).map((k) => ({ v: k, label: TUNINGS[k].name }))} />
      </div>
    </FigureShell>
  );
}
