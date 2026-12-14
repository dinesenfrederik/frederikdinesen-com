'use client';

import React, { useCallback, useRef, useState } from 'react';
import { COLORS, MONO, fitCanvas } from './dsp';
import { FigureShell, Seg, useRedraw, type Lang } from './parts';

/* Types mirror spec.mjs (validated before this renders). */
type Tone = 'acc' | 'rec' | 'ink';
interface Base { title: string; caption: string; source?: string }
interface EqBand { type: 'peak' | 'lowshelf' | 'highshelf' | 'highpass' | 'lowpass'; freq: number; gain?: number; q?: number }
interface EqSpec extends Base { type: 'eq'; settings: { label: string; bands: EqBand[] }[]; marks?: { freq: number; label: string }[] }
interface BandsSpec extends Base { type: 'bands'; rows: { label: string; ranges: { from: number; to: number; label?: string; tone?: Tone }[] }[] }
interface LevelsSpec extends Base { type: 'levels'; unit: string; scenarios: { label: string; items: { label: string; value: number; tone?: Tone }[] }[] }
interface DynSetting { label: string; threshold: number; ratio: number; knee?: number; makeup?: number }
interface DynamicsSpec extends Base { type: 'dynamics'; settings: DynSetting[] }
interface ChainSpec extends Base { type: 'chain'; steps: { label: string; detail?: string }[] }
interface CurveSpec extends Base { type: 'curve'; xUnit: string; yUnit: string; x: [number, number]; y: [number, number]; settings: { label: string; points: [number, number][] }[]; marks?: { x: number; label: string }[] }
interface PanSpec extends Base { type: 'pan'; settings: { label: string; sources: { label: string; pan: number; width?: number; tone?: Tone }[] }[] }
interface MatrixSpec extends Base { type: 'matrix'; columns: string[]; rows: { label: string; cells: string[] }[]; highlight?: number }
interface TimelineSpec extends Base { type: 'timeline'; unit: string; items: { label: string; from: number; to: number; detail?: string; tone?: Tone }[]; marks?: { at: number; label: string }[] }
export type FigureSpec = EqSpec | BandsSpec | LevelsSpec | DynamicsSpec | ChainSpec | CurveSpec | PanSpec | MatrixSpec | TimelineSpec;

const TONE: Record<Tone, string> = { acc: COLORS.acc, rec: COLORS.rec, ink: COLORS.ink };
const fmtHz = (f: number, lang: Lang) => (f >= 1000 ? `${(f / 1000).toLocaleString(lang === 'da' ? 'da-DK' : 'en-US', { maximumFractionDigits: 1 })} kHz` : `${Math.round(f)} Hz`);
const fmtNum = (v: number, lang: Lang) => v.toLocaleString(lang === 'da' ? 'da-DK' : 'en-US', { maximumFractionDigits: 1 }).replace('-', '−');
const AXIS = [20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000];
const axisLabel = (f: number) => (f >= 1000 ? `${f / 1000}k` : String(f));

export default function SpecFigure({ spec, lang, n }: { spec: FigureSpec; lang: Lang; n?: number }) {
  const body =
    spec.type === 'eq' ? <EqView spec={spec} lang={lang} /> :
    spec.type === 'bands' ? <BandsView spec={spec} lang={lang} /> :
    spec.type === 'levels' ? <LevelsView spec={spec} lang={lang} /> :
    spec.type === 'dynamics' ? <DynamicsView spec={spec} lang={lang} /> :
    spec.type === 'curve' ? <CurveView spec={spec} lang={lang} /> :
    spec.type === 'pan' ? <PanView spec={spec} lang={lang} /> :
    spec.type === 'matrix' ? <MatrixView spec={spec} /> :
    spec.type === 'timeline' ? <TimelineView spec={spec} lang={lang} /> :
    <ChainView spec={spec} />;
  return (
    <FigureShell n={n} title={spec.title} source={spec.source} caption={spec.caption}>
      {body}
    </FigureShell>
  );
}

/* ---------- EQ curve (RBJ biquad magnitude responses) ---------- */
const FS = 96000;
function bandDb(b: EqBand, f: number): number {
  const w0 = (2 * Math.PI * b.freq) / FS, cw = Math.cos(w0), sw = Math.sin(w0);
  const q = b.q ?? Math.SQRT1_2, A = Math.pow(10, (b.gain ?? 0) / 40), al = sw / (2 * q), sA = 2 * Math.sqrt(A) * al;
  let b0, b1, b2, a0, a1, a2;
  switch (b.type) {
    case 'peak': [b0, b1, b2, a0, a1, a2] = [1 + al * A, -2 * cw, 1 - al * A, 1 + al / A, -2 * cw, 1 - al / A]; break;
    case 'lowshelf': [b0, b1, b2, a0, a1, a2] = [A * (A + 1 - (A - 1) * cw + sA), 2 * A * (A - 1 - (A + 1) * cw), A * (A + 1 - (A - 1) * cw - sA), A + 1 + (A - 1) * cw + sA, -2 * (A - 1 + (A + 1) * cw), A + 1 + (A - 1) * cw - sA]; break;
    case 'highshelf': [b0, b1, b2, a0, a1, a2] = [A * (A + 1 + (A - 1) * cw + sA), -2 * A * (A - 1 + (A + 1) * cw), A * (A + 1 + (A - 1) * cw - sA), A + 1 - (A - 1) * cw + sA, 2 * (A - 1 - (A + 1) * cw), A + 1 - (A - 1) * cw - sA]; break;
    case 'highpass': [b0, b1, b2, a0, a1, a2] = [(1 + cw) / 2, -(1 + cw), (1 + cw) / 2, 1 + al, -2 * cw, 1 - al]; break;
    default: [b0, b1, b2, a0, a1, a2] = [(1 - cw) / 2, 1 - cw, (1 - cw) / 2, 1 + al, -2 * cw, 1 - al];
  }
  const w = (2 * Math.PI * f) / FS, c1 = Math.cos(w), s1 = Math.sin(w), c2 = Math.cos(2 * w), s2 = Math.sin(2 * w);
  const nr = b0 + b1 * c1 + b2 * c2, ni = -(b1 * s1 + b2 * s2), dr = a0 + a1 * c1 + a2 * c2, di = -(a1 * s1 + a2 * s2);
  return 10 * Math.log10((nr * nr + ni * ni) / (dr * dr + di * di));
}
const curveDb = (bands: EqBand[], f: number) => bands.reduce((s, b) => s + bandDb(b, f), 0);

function bandText(b: EqBand, lang: Lang) {
  const da = lang === 'da';
  if (b.type === 'highpass') return `HPF ${fmtHz(b.freq, lang)}`;
  if (b.type === 'lowpass') return `LPF ${fmtHz(b.freq, lang)}`;
  const g = `${(b.gain ?? 0) > 0 ? '+' : ''}${fmtNum(b.gain ?? 0, lang)} dB`;
  if (b.type === 'peak') return `${g} @ ${fmtHz(b.freq, lang)}`;
  return `${g} ${da ? 'hylde' : 'shelf'} ${b.type === 'lowshelf' ? '<' : '>'} ${fmtHz(b.freq, lang)}`;
}

function EqView({ spec, lang }: { spec: EqSpec; lang: Lang }) {
  const [sel, setSel] = useState(spec.settings.length - 1);
  const ref = useRef<HTMLCanvasElement>(null);
  const draw = useCallback(() => {
    if (!ref.current) return;
    const { ctx, w, h } = fitCanvas(ref.current, 270);
    const L = 34, R = 12, top = 52, bot = h - 22, fmin = 20, fmax = 20000;
    const fx = (f: number) => L + ((w - L - R) * Math.log(f / fmin)) / Math.log(fmax / fmin);
    const xf = (x: number) => fmin * Math.pow(fmax / fmin, (x - L) / (w - L - R));
    // scale to the boosts/cuts (filters just run off the bottom), at least ±12 dB
    const gains = spec.settings.flatMap((s) => s.bands.map((b) => Math.abs(b.gain ?? 0)));
    const RANGE = Math.min(24, Math.max(12, Math.ceil((Math.max(0, ...gains) * 1.4) / 6) * 6));
    const Y = (db: number) => top + ((bot - top) * (RANGE - Math.max(-RANGE, Math.min(RANGE, db)))) / (2 * RANGE);
    ctx.font = MONO; ctx.textAlign = 'center';
    AXIS.forEach((f) => {
      const x = Math.round(fx(f)) + 0.5;
      ctx.strokeStyle = COLORS.grid; ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, bot); ctx.stroke();
      ctx.fillStyle = COLORS.dim; ctx.fillText(axisLabel(f), x, h - 6);
    });
    ctx.textAlign = 'right';
    for (let d = -RANGE; d <= RANGE; d += 6) {
      const y = Math.round(Y(d)) + 0.5;
      ctx.strokeStyle = d === 0 ? COLORS.ghost : COLORS.grid; ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(w - R, y); ctx.stroke();
      ctx.fillStyle = COLORS.dim; ctx.fillText(d > 0 ? `+${d}` : String(d), L - 6, y + 4);
    }
    (spec.marks ?? []).forEach((m) => {
      const x = Math.round(fx(m.freq)) + 0.5;
      ctx.save(); ctx.setLineDash([3, 4]); ctx.strokeStyle = COLORS.etched; ctx.beginPath(); ctx.moveTo(x, top - 14); ctx.lineTo(x, bot); ctx.stroke(); ctx.restore();
      ctx.fillStyle = COLORS.etched; ctx.textAlign = x > w - 90 ? 'right' : 'left'; ctx.fillText(m.label, x + (x > w - 90 ? -5 : 5), top - 6);
    });
    const line = (bands: EqBand[], color: string, lw: number, fill?: string) => {
      ctx.beginPath();
      for (let x = L; x <= w - R; x += 2) { const y = Y(curveDb(bands, xf(x))); if (x === L) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      if (fill) { ctx.lineTo(w - R, Y(0)); ctx.lineTo(L, Y(0)); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); return; }
      ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.stroke();
    };
    ctx.save(); ctx.beginPath(); ctx.rect(L, top - 2, w - L - R, bot - top + 2); ctx.clip();
    spec.settings.forEach((s, i) => { if (i !== sel) line(s.bands, COLORS.ghost, 1.25); });
    const active = spec.settings[sel].bands;
    line(active, '', 0, 'rgba(242,165,65,.10)');
    line(active, COLORS.acc, 2);
    active.forEach((b) => {
      const x = fx(b.freq), y = Y(curveDb(active, b.freq));
      ctx.fillStyle = COLORS.acc; ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }, [spec, sel]);
  useRedraw(draw, ref);
  const active = spec.settings[sel];
  return (
    <>
      <div className="fig-screen">
        <canvas ref={ref} role="img" aria-label={`${active.label}: ${active.bands.map((b) => bandText(b, lang)).join(', ')}`} />
        <div className="fig-desc">{active.bands.map((b) => bandText(b, lang)).join(' · ')}</div>
      </div>
      {spec.settings.length > 1 && (
        <div className="fig-controls">
          <Seg value={String(sel)} onChange={(v) => setSel(Number(v))} label={lang === 'da' ? 'Indstilling' : 'Setting'}
            options={spec.settings.map((s, i) => ({ v: String(i), label: s.label }))} />
        </div>
      )}
    </>
  );
}

/* ---------- Frequency map ---------- */
function BandsView({ spec, lang }: { spec: BandsSpec; lang: Lang }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const draw = useCallback(() => {
    if (!ref.current) return;
    const ROW = 34;
    const { ctx, w, h } = fitCanvas(ref.current, 30 + spec.rows.length * ROW + 24);
    const L = Math.min(120, Math.max(70, w * 0.16)), R = 12, top = 18, bot = h - 22, fmin = 20, fmax = 20000;
    const fx = (f: number) => L + ((w - L - R) * Math.log(f / fmin)) / Math.log(fmax / fmin);
    ctx.font = MONO; ctx.textAlign = 'center';
    AXIS.forEach((f) => {
      const x = Math.round(fx(f)) + 0.5;
      ctx.strokeStyle = COLORS.grid; ctx.beginPath(); ctx.moveTo(x, top - 6); ctx.lineTo(x, bot); ctx.stroke();
      ctx.fillStyle = COLORS.dim; ctx.fillText(axisLabel(f), x, h - 6);
    });
    spec.rows.forEach((r, i) => {
      const y = top + i * ROW + 4;
      ctx.textAlign = 'left'; ctx.fillStyle = COLORS.ink; ctx.fillText(r.label.toUpperCase(), 12, y + 15);
      r.ranges.forEach((g) => {
        const x0 = fx(g.from), x1 = fx(g.to), color = TONE[g.tone ?? 'acc'];
        ctx.globalAlpha = g.tone === 'ink' ? 0.16 : 0.22; ctx.fillStyle = color; ctx.fillRect(x0, y, x1 - x0, ROW - 10); ctx.globalAlpha = 1;
        ctx.fillStyle = color; ctx.fillRect(x0, y, 2, ROW - 10); ctx.fillRect(x1 - 2, y, 2, ROW - 10);
        const text = g.label ?? `${fmtHz(g.from, lang)}–${fmtHz(g.to, lang)}`;
        if (ctx.measureText(text).width + 12 < x1 - x0) { ctx.fillStyle = COLORS.ink; ctx.fillText(text, x0 + 6, y + 15); }
      });
    });
  }, [spec, lang]);
  useRedraw(draw, ref);
  const summary = spec.rows.map((r) => `${r.label}: ${r.ranges.map((g) => `${g.label ? g.label + ' ' : ''}${fmtHz(g.from, lang)}–${fmtHz(g.to, lang)}`).join(', ')}`).join('; ');
  return (
    <div className="fig-screen">
      <canvas ref={ref} role="img" aria-label={summary} />
    </div>
  );
}

/* ---------- Level bars ---------- */
function LevelsView({ spec, lang }: { spec: LevelsSpec; lang: Lang }) {
  const [sel, setSel] = useState(0);
  const all = spec.scenarios.flatMap((s) => s.items.map((i) => i.value));
  const lo0 = Math.min(...all, 0), hi0 = Math.max(...all, 0);
  const pad = (hi0 - lo0 || 1) * 0.08;
  const allNeg = hi0 <= 0;
  const lo = allNeg ? Math.floor(lo0 - pad) : Math.min(0, Math.floor(lo0 - (lo0 < 0 ? pad : 0)));
  const hi = allNeg ? 0 : Math.ceil(hi0 + pad);
  const pct = (v: number) => ((v - lo) / (hi - lo)) * 100;
  const zero = pct(Math.min(Math.max(0, lo), hi));
  const sc = spec.scenarios[sel];
  return (
    <>
      <div className="fig-screen fig-levels" role="img" aria-label={`${sc.label}: ${sc.items.map((i) => `${i.label} ${fmtNum(i.value, lang)} ${spec.unit}`).join(', ')}`}>
        {sc.items.map((it, i) => {
          const a = allNeg ? 0 : Math.min(zero, pct(it.value)), b = allNeg ? pct(it.value) : Math.max(zero, pct(it.value));
          return (
            <div className="row" key={i}>
              <span className="lbl">{it.label}</span>
              <span className="track"><i style={{ left: `${a}%`, width: `${Math.max(0.5, b - a)}%`, background: TONE[it.tone ?? 'acc'] }} /></span>
              <span className="val">{fmtNum(it.value, lang)} {spec.unit}</span>
            </div>
          );
        })}
      </div>
      {spec.scenarios.length > 1 && (
        <div className="fig-controls">
          <Seg value={String(sel)} onChange={(v) => setSel(Number(v))} label={lang === 'da' ? 'Scenarie' : 'Scenario'}
            options={spec.scenarios.map((s, i) => ({ v: String(i), label: s.label }))} />
        </div>
      )}
    </>
  );
}

/* ---------- Compressor transfer curve ---------- */
function transfer(s: DynSetting, x: number) {
  const T = s.threshold, R = s.ratio, W = s.knee ?? 0, d = x - T;
  let y = x;
  if (W > 0 && Math.abs(2 * d) <= W) y = x + ((1 / R - 1) * Math.pow(d + W / 2, 2)) / (2 * W);
  else if (2 * d > W) y = T + d / R;
  return y + (s.makeup ?? 0);
}
const ratioText = (r: number, lang: Lang) => (r >= 100 ? '∞:1' : `${r.toLocaleString(lang === 'da' ? 'da-DK' : 'en-US', { maximumFractionDigits: 1 })}:1`);

function DynamicsView({ spec, lang }: { spec: DynamicsSpec; lang: Lang }) {
  const [sel, setSel] = useState(spec.settings.length - 1);
  const ref = useRef<HTMLCanvasElement>(null);
  const draw = useCallback(() => {
    if (!ref.current) return;
    const { ctx, w, h } = fitCanvas(ref.current, 270);
    const size = Math.min(h - 40, w - 60), L = 40, top = 14, MIN = -60;
    const X = (db: number) => L + ((db - MIN) / -MIN) * size;
    const Y = (db: number) => top + (1 - (Math.max(MIN, Math.min(0, db)) - MIN) / -MIN) * size;
    ctx.font = MONO;
    for (let d = MIN; d <= 0; d += 12) {
      const x = Math.round(X(d)) + 0.5, y = Math.round(Y(d)) + 0.5;
      ctx.strokeStyle = COLORS.grid; ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, top + size); ctx.moveTo(L, y); ctx.lineTo(L + size, y); ctx.stroke();
      ctx.fillStyle = COLORS.dim; ctx.textAlign = 'center'; ctx.fillText(String(d), x, top + size + 16);
      ctx.textAlign = 'right'; ctx.fillText(String(d), L - 6, y + 4);
    }
    ctx.strokeStyle = COLORS.ghost; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(X(MIN), Y(MIN)); ctx.lineTo(X(0), Y(0)); ctx.stroke(); ctx.setLineDash([]);
    const curve = (s: DynSetting, color: string, lw: number) => {
      ctx.beginPath();
      for (let d = MIN; d <= 0; d += 0.25) { const x = X(d), y = Y(transfer(s, d)); if (d === MIN) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.stroke();
    };
    spec.settings.forEach((s, i) => { if (i !== sel) curve(s, COLORS.ghost, 1.25); });
    const s = spec.settings[sel];
    curve(s, COLORS.acc, 2);
    const tx = X(s.threshold), ty = Y(transfer(s, s.threshold));
    ctx.fillStyle = COLORS.acc; ctx.beginPath(); ctx.arc(tx, ty, 3, 0, Math.PI * 2); ctx.fill();
    // axis names in the empty corners
    ctx.fillStyle = COLORS.dim; ctx.textAlign = 'left';
    ctx.fillText(lang === 'da' ? 'UD (dB)' : 'OUT (dB)', L + 6, top + 12);
    ctx.textAlign = 'right'; ctx.fillText(lang === 'da' ? 'IND (dB) →' : 'IN (dB) →', L + size, top + size - 8);
    // readout: 2 × 2 grid to the right of the curve
    const rx = L + size + 36, colW = Math.min(190, (w - rx - 12) / 2);
    if (colW > 90) {
      const vals = [
        ['THRESHOLD', `${fmtNum(s.threshold, lang)} dB`],
        ['RATIO', ratioText(s.ratio, lang)],
        ['KNEE', `${fmtNum(s.knee ?? 0, lang)} dB`],
        [lang === 'da' ? 'IND −6 dB → UD' : 'IN −6 dB → OUT', `${fmtNum(transfer(s, -6), lang)} dB`],
      ];
      vals.forEach(([k, v], i) => {
        const x = rx + (i % 2) * colW, y = top + 30 + Math.floor(i / 2) * 76;
        ctx.textAlign = 'left'; ctx.fillStyle = COLORS.dim; ctx.font = MONO; ctx.fillText(k, x, y);
        ctx.fillStyle = i === 3 ? COLORS.acc : COLORS.ink; ctx.font = '600 30px "Barlow Condensed", system-ui, sans-serif'; ctx.fillText(v, x, y + 32);
      });
      ctx.font = MONO;
    }
  }, [spec, sel, lang]);
  useRedraw(draw, ref);
  const s = spec.settings[sel];
  return (
    <>
      <div className="fig-screen">
        <canvas ref={ref} role="img" aria-label={`${s.label}: threshold ${s.threshold} dB, ratio ${ratioText(s.ratio, lang)}, knee ${s.knee ?? 0} dB`} />
      </div>
      {spec.settings.length > 1 && (
        <div className="fig-controls">
          <Seg value={String(sel)} onChange={(v) => setSel(Number(v))} label={lang === 'da' ? 'Indstilling' : 'Setting'}
            options={spec.settings.map((x, i) => ({ v: String(i), label: x.label }))} />
        </div>
      )}
    </>
  );
}

/* ---------- Signal chain ---------- */
function ChainView({ spec }: { spec: ChainSpec }) {
  return (
    <ol className="fig-screen fig-flow">
      {spec.steps.map((s, i) => (
        <li key={i}>
          <span className="no">{String(i + 1).padStart(2, '0')}</span>
          <b>{s.label}</b>
          {s.detail && <span className="dt">{s.detail}</span>}
        </li>
      ))}
    </ol>
  );
}

/* ---------- nice axis ticks ---------- */
function ticks(lo: number, hi: number, target = 6) {
  const raw = (hi - lo) / target, mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((v) => v >= raw) ?? 10 * mag;
  const out: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(Math.round(v * 1e6) / 1e6);
  return out;
}

/* ---------- Curve over time (envelope, gate, decay …) ---------- */
function CurveView({ spec, lang }: { spec: CurveSpec; lang: Lang }) {
  const [sel, setSel] = useState(spec.settings.length - 1);
  const ref = useRef<HTMLCanvasElement>(null);
  const draw = useCallback(() => {
    if (!ref.current) return;
    const { ctx, w, h } = fitCanvas(ref.current, 260);
    const L = 46, R = 14, top = 30, bot = h - 26;
    const [x0, x1] = spec.x, [y0, y1] = spec.y;
    const X = (v: number) => L + ((v - x0) / (x1 - x0)) * (w - L - R);
    const Y = (v: number) => bot - ((v - y0) / (y1 - y0)) * (bot - top);
    ctx.font = MONO;
    ticks(x0, x1).forEach((t) => {
      const x = Math.round(X(t)) + 0.5;
      ctx.strokeStyle = COLORS.grid; ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, bot); ctx.stroke();
      ctx.fillStyle = COLORS.dim; ctx.textAlign = 'center'; ctx.fillText(fmtNum(t, lang), x, h - 8);
    });
    ticks(y0, y1, 4).forEach((t) => {
      const y = Math.round(Y(t)) + 0.5;
      ctx.strokeStyle = COLORS.grid; ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(w - R, y); ctx.stroke();
      ctx.fillStyle = COLORS.dim; ctx.textAlign = 'right'; ctx.fillText(fmtNum(t, lang), L - 6, y + 4);
    });
    ctx.textAlign = 'left'; ctx.fillText(spec.yUnit, 6, top - 12);
    ctx.textAlign = 'right'; ctx.fillText(spec.xUnit + ' →', w - R, top - 12);
    (spec.marks ?? []).forEach((m) => {
      const x = X(m.x);
      ctx.strokeStyle = COLORS.dim; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, bot); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = COLORS.dim; ctx.textAlign = x > w - 120 ? 'right' : 'left'; ctx.fillText(m.label, x + (x > w - 120 ? -6 : 6), top + 12);
    });
    const line = (pts: [number, number][], color: string, lw: number, fill: boolean) => {
      ctx.beginPath(); pts.forEach(([a, b], i) => (i ? ctx.lineTo(X(a), Y(b)) : ctx.moveTo(X(a), Y(b))));
      if (fill) {
        ctx.save(); ctx.lineTo(X(pts[pts.length - 1][0]), bot); ctx.lineTo(X(pts[0][0]), bot); ctx.closePath();
        ctx.globalAlpha = 0.12; ctx.fillStyle = color; ctx.fill(); ctx.restore();
        ctx.beginPath(); pts.forEach(([a, b], i) => (i ? ctx.lineTo(X(a), Y(b)) : ctx.moveTo(X(a), Y(b))));
      }
      ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.stroke(); ctx.lineWidth = 1;
    };
    spec.settings.forEach((st, i) => { if (i !== sel) line(st.points, COLORS.ghost, 1.25, false); });
    line(spec.settings[sel].points, COLORS.acc, 2, true);
  }, [spec, sel, lang]);
  useRedraw(draw, ref);
  const st = spec.settings[sel];
  return (
    <>
      <div className="fig-screen">
        <canvas ref={ref} role="img" aria-label={`${st.label}: ${st.points.map(([a, b]) => `${fmtNum(a, lang)} ${spec.xUnit} → ${fmtNum(b, lang)} ${spec.yUnit}`).join(', ')}`} />
      </div>
      {spec.settings.length > 1 && (
        <div className="fig-controls">
          <Seg value={String(sel)} onChange={(v) => setSel(Number(v))} label={lang === 'da' ? 'Indstilling' : 'Setting'}
            options={spec.settings.map((x, i) => ({ v: String(i), label: x.label }))} />
        </div>
      )}
    </>
  );
}

/* ---------- Stereo field ---------- */
function PanView({ spec, lang }: { spec: PanSpec; lang: Lang }) {
  const [sel, setSel] = useState(spec.settings.length - 1);
  const [mono, setMono] = useState(false);
  const ref = useRef<HTMLCanvasElement>(null);
  const da = lang === 'da';
  const draw = useCallback(() => {
    if (!ref.current) return;
    const srcs = spec.settings[sel].sources;
    const lanes = Math.max(3, srcs.length);
    const { ctx, w, h } = fitCanvas(ref.current, Math.max(190, 54 + lanes * 26));
    const L = 40, R = 40, top = 34, bot = h - 20;
    const X = (p: number) => L + ((p + 100) / 200) * (w - L - R);
    ctx.font = MONO;
    [-100, -50, 0, 50, 100].forEach((p) => {
      const x = Math.round(X(p)) + 0.5;
      ctx.strokeStyle = p === 0 ? COLORS.dim : COLORS.grid; ctx.beginPath(); ctx.moveTo(x, top - 6); ctx.lineTo(x, bot); ctx.stroke();
    });
    ctx.fillStyle = COLORS.dim; ctx.textAlign = 'center';
    ctx.fillText(da ? 'V' : 'L', X(-100), top - 14); ctx.fillText(da ? 'MIDTE' : 'CENTER', X(0), top - 14); ctx.fillText(da ? 'H' : 'R', X(100), top - 14);
    const lane = (bot - top) / lanes;
    srcs.forEach((s, i) => {
      const y = top + lane * (i + 0.5), p = mono ? 0 : s.pan, color = TONE[s.tone ?? 'acc'];
      const half = mono ? 0 : ((s.width ?? 0) / 100) * (w - L - R) * 0.25;
      if (half > 0) { ctx.globalAlpha = 0.22; ctx.fillStyle = color; ctx.fillRect(X(p) - half, y - 7, half * 2, 14); ctx.globalAlpha = 1; }
      ctx.fillStyle = color; ctx.beginPath(); ctx.arc(X(p), y, 6, 0, Math.PI * 2); ctx.fill();
      const right = X(p) < w / 2 + 1;
      ctx.fillStyle = COLORS.ink; ctx.textAlign = right ? 'left' : 'right';
      ctx.fillText(s.label.toUpperCase(), X(p) + (right ? 14 : -14), y + 4);
    });
  }, [spec, sel, mono, da]);
  useRedraw(draw, ref);
  const srcs = spec.settings[sel].sources;
  const panText = (p: number) => (p === 0 ? (da ? 'midten' : 'center') : `${Math.abs(p)} % ${p < 0 ? (da ? 'venstre' : 'left') : (da ? 'højre' : 'right')}`);
  return (
    <>
      <div className="fig-screen">
        <canvas ref={ref} role="img" aria-label={srcs.map((s) => `${s.label}: ${panText(s.pan)}`).join(', ')} />
      </div>
      <div className="fig-controls">
        {spec.settings.length > 1 && (
          <Seg value={String(sel)} onChange={(v) => setSel(Number(v))} label={da ? 'Opstilling' : 'Layout'}
            options={spec.settings.map((x, i) => ({ v: String(i), label: x.label }))} />
        )}
        <Seg value={mono ? 'mono' : 'stereo'} onChange={(v) => setMono(v === 'mono')} label={da ? 'Lyt i' : 'Listen in'} rec="mono"
          options={[{ v: 'stereo', label: 'Stereo' }, { v: 'mono', label: 'Mono' }]} />
      </div>
      <p className="fig-note">{mono
        ? (da ? `I mono lander alle ${srcs.length} spor i midten. Det, der kun virkede pga. placeringen, skal nu skilles ad med EQ og niveau.` : `In mono all ${srcs.length} tracks land in the center. Whatever worked only because of placement must now be separated by EQ and level.`)
        : srcs.map((s) => `${s.label} ${panText(s.pan)}`).join(' · ')}</p>
    </>
  );
}

/* ---------- Comparison grid ---------- */
function MatrixView({ spec }: { spec: MatrixSpec }) {
  return (
    <div className="fig-screen fig-matrix">
      <table>
        <thead><tr><th />{spec.columns.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr></thead>
        <tbody>
          {spec.rows.map((r, i) => (
            <tr key={i} className={spec.highlight === i ? 'is-hl' : undefined}>
              <th scope="row">{r.label}</th>
              {r.cells.map((c, j) => <td key={j}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- Timeline ---------- */
function TimelineView({ spec, lang }: { spec: TimelineSpec; lang: Lang }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const draw = useCallback(() => {
    if (!ref.current) return;
    const ROW = 34;
    const { ctx, w, h } = fitCanvas(ref.current, 46 + spec.items.length * ROW + 24);
    const all = [...spec.items.flatMap((i) => [i.from, i.to]), ...(spec.marks ?? []).map((m) => m.at)];
    const lo = Math.min(0, ...all), hi0 = Math.max(...all) || 1, hi = hi0 + (hi0 - lo) * 0.03;
    const LW = Math.min(210, w * 0.36), L = LW + 12, R = 18, top = 30, bot = h - 24;
    const X = (v: number) => L + ((v - lo) / (hi - lo)) * (w - L - R);
    ctx.font = MONO;
    ticks(lo, hi).forEach((t) => {
      const x = Math.round(X(t)) + 0.5;
      ctx.strokeStyle = COLORS.grid; ctx.beginPath(); ctx.moveTo(x, top - 6); ctx.lineTo(x, bot); ctx.stroke();
      ctx.fillStyle = COLORS.dim; ctx.textAlign = 'center'; ctx.fillText(fmtNum(t, lang), x, h - 6);
    });
    ctx.textAlign = 'left'; ctx.fillStyle = COLORS.dim; ctx.fillText(spec.unit.toUpperCase() + ' →', 10, top - 14);
    spec.items.forEach((it, i) => {
      const y = top + i * ROW, color = TONE[it.tone ?? 'acc'];
      ctx.textAlign = 'left'; ctx.fillStyle = COLORS.ink;
      let text = it.label; while (ctx.measureText(text).width > LW - 6 && text.length > 4) text = text.slice(0, -2) + '…';
      ctx.fillText(text, 10, y + 18);
      const x0 = X(it.from), x1 = Math.max(X(it.to), x0 + 3);
      ctx.globalAlpha = it.tone === 'ink' ? 0.18 : 0.26; ctx.fillStyle = color; ctx.fillRect(x0, y + 4, x1 - x0, ROW - 12); ctx.globalAlpha = 1;
      ctx.fillStyle = color; ctx.fillRect(x0, y + 4, 2, ROW - 12); ctx.fillRect(x1 - 2, y + 4, 2, ROW - 12);
      const range = it.from === it.to ? fmtNum(it.from, lang) : `${fmtNum(it.from, lang)}–${fmtNum(it.to, lang)}`;
      if (ctx.measureText(range).width + 12 < x1 - x0) { ctx.fillStyle = COLORS.ink; ctx.fillText(range, x0 + 6, y + 18); }
    });
    (spec.marks ?? []).forEach((m) => {
      const x = Math.round(X(m.at)) + 0.5;
      ctx.strokeStyle = COLORS.rec; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, top - 6); ctx.lineTo(x, bot); ctx.stroke(); ctx.lineWidth = 1;
      ctx.fillStyle = COLORS.rec; ctx.textAlign = x > w - 100 ? 'right' : 'left'; ctx.fillText(m.label.toUpperCase(), x + (x > w - 100 ? -6 : 6), top - 14);
    });
  }, [spec, lang]);
  useRedraw(draw, ref);
  return (
    <>
      <div className="fig-screen">
        <canvas ref={ref} role="img" aria-label={spec.items.map((i) => `${i.label}: ${fmtNum(i.from, lang)}–${fmtNum(i.to, lang)} ${spec.unit}`).join('; ')} />
      </div>
      {spec.items.some((i) => i.detail) && (
        <dl className="fig-facts">
          {spec.items.filter((i) => i.detail).map((i, k) => (<div key={k}><dt>{i.label}</dt><dd>{i.detail}</dd></div>))}
        </dl>
      )}
    </>
  );
}
