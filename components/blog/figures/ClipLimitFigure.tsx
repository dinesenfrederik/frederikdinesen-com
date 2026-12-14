'use client';

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { COLORS, MONO, annotate, announcePlay, dbToLin, fitCanvas, getAudio, linToDb, FIG_PLAY_EVENT } from './dsp';
import { LOST_TRACK_SNIPPET, LOST_TRACK_SNIPPET_RATE } from './lostTrackSnippet';

type Mode = 'orig' | 'clip' | 'lim';
const CEIL = dbToLin(-0.3);
const AUDIO_SRC = '/assets/audio/lost-track-chorus.m4a';

const T = {
  da: {
    title: 'Clipping vs. limiting',
    source: 'Lyd: Rise Upon – Lost Track (omkvæd)',
    orig: 'Original', clip: 'Clipper', lim: 'Limiter',
    drive: 'Drive', listen: 'Lyt', stop: 'Stop', loading: 'Henter…',
    input: 'Input', output: 'Output', cut: 'Skåret af',
    gr: 'Gain reduction', harm: 'Overtoner på en ren tone',
    grNone: 'Ingen. Toppen skæres i stedet.',
    noteClip: 'Toppen skåret flad\n= forvrængning',
    noteLim: 'Formen er bevaret,\nhele niveauet dykker',
    noteOrig: 'Det færdige mix\nuden ekstra drive',
    peakIn: 'Peak ind', peakOut: 'Peak ud',
    aria: 'Bølgeform af det første trommeslag i omkvædet af Lost Track, presset over 0 dBFS. Clipperen skærer toppene flade, limiteren sænker niveauet kortvarigt.',
    caption: (
      <>
        Det første trommeslag i omkvædet af Lost Track (70 ms), presset op med drive. <b>Clipperen</b> skærer toppene flade
        (rødt). Det giver tæthed, men også forvrængning: se de ulige overtoner nederst til højre. <b>Limiteren</b> skruer
        kortvarigt ned for hele signalet, så bølgeformen beholder sin form. Prøv 1–2 dB drive: Her er clipping næsten
        uhørlig, og derfor bruger mange metal-masters en let clipper før limiteren.
      </>
    ),
  },
  en: {
    title: 'Clipping vs. limiting',
    source: 'Audio: Rise Upon – Lost Track (chorus)',
    orig: 'Original', clip: 'Clipper', lim: 'Limiter',
    drive: 'Drive', listen: 'Listen', stop: 'Stop', loading: 'Loading…',
    input: 'Input', output: 'Output', cut: 'Sliced off',
    gr: 'Gain reduction', harm: 'Harmonics on a pure tone',
    grNone: 'None. The peak is sliced off instead.',
    noteClip: 'Peak sliced flat\n= distortion',
    noteLim: 'Shape preserved,\nwhole level ducks',
    noteOrig: 'The final mix\nwith no extra drive',
    peakIn: 'Peak in', peakOut: 'Peak out',
    aria: 'Waveform of the first drum hit in the chorus of Lost Track pushed over 0 dBFS. The clipper slices the peaks flat; the limiter briefly turns the level down.',
    caption: (
      <>
        The first drum hit of the chorus of Lost Track (70 ms), pushed with drive. The <b>clipper</b> slices the peaks flat
        (red). That adds density, but also distortion: see the odd harmonics bottom right. The <b>limiter</b> briefly turns
        the whole signal down, so the waveform keeps its shape. Try 1–2 dB of drive: clipping is almost inaudible there,
        which is why many metal masters use a light clipper before the limiter.
      </>
    ),
  },
};

/** Look-ahead brickwall limiter gain curve (same idea as a mastering limiter). */
function limiterGain(x: Float32Array, g: number, fs: number, look = 0.0015, rel = 0.08) {
  const n = x.length, L = Math.max(1, Math.round(look * fs));
  const req = new Float32Array(n);
  for (let i = 0; i < n; i++) { const a = Math.abs(x[i] * g); req[i] = a > CEIL ? CEIL / a : 1; }
  const mn = new Float32Array(n);
  for (let i = 0; i < n; i++) { let m = 1; for (let j = Math.max(0, i - L); j <= Math.min(n - 1, i + L); j++) m = Math.min(m, req[j]); mn[i] = m; }
  const out = new Float32Array(n), rc = 1 - Math.exp(-1 / (rel * fs));
  let cur = 1;
  for (let i = 0; i < n; i++) {
    let s = 0, c = 0;
    for (let j = Math.max(0, i - L); j <= Math.min(n - 1, i + L); j++) { s += mn[j]; c++; }
    const tgt = Math.min(s / c, req[i]);
    cur = tgt < cur ? tgt : cur + (tgt - cur) * rc;
    out[i] = cur;
  }
  return out;
}

export default function ClipLimitFigure({ lang, n }: { lang: 'da' | 'en'; n?: number }) {
  const t = T[lang];
  const id = 'fig-clip-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [mode, setMode] = useState<Mode>('clip');
  const [drive, setDrive] = useState(6);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const waveRef = useRef<HTMLCanvasElement>(null);
  const grRef = useRef<HTMLCanvasElement>(null);
  const harmRef = useRef<HTMLCanvasElement>(null);
  const readRef = useRef<HTMLDivElement>(null);
  const bufRef = useRef<AudioBuffer | null>(null);
  const nodesRef = useRef<{ src: AudioBufferSourceNode; drive: GainNode; clip: WaveShaperNode; lim: DynamicsCompressorNode; out: GainNode } | null>(null);

  const src = useMemo(() => Float32Array.from(LOST_TRACK_SNIPPET, (v) => v / 1000), []);

  const draw = useCallback(() => {
    const wave = waveRef.current, grc = grRef.current, hc = harmRef.current;
    if (!wave || !grc || !hc) return;
    const g = mode === 'orig' ? 1 : dbToLin(drive);
    const n = src.length, fs = LOST_TRACK_SNIPPET_RATE;
    const out = new Float32Array(n), gr = new Float32Array(n).fill(1), clipped = new Uint8Array(n);
    if (mode === 'lim') {
      const lg = limiterGain(src, g, fs, 0.0015, 0.05);
      for (let i = 0; i < n; i++) { out[i] = src[i] * g * lg[i]; gr[i] = lg[i]; }
    } else {
      for (let i = 0; i < n; i++) {
        const v = src[i] * g;
        if (mode === 'clip' && Math.abs(v) > CEIL) { out[i] = Math.sign(v) * CEIL; clipped[i] = 1; } else out[i] = v;
      }
    }

    /* waveform */
    const { ctx, w, h } = fitCanvas(wave, 280);
    const padL = 12, padR = 12, top = 66, bot = h - 44, mid = (top + bot) / 2, amp = (bot - top) / 2 / 2.2;
    const X = (i: number) => padL + ((w - padL - padR) * i) / (n - 1);
    ctx.save();
    ctx.beginPath(); ctx.rect(0, top - 8, w, bot - top + 8); ctx.clip();
    ctx.strokeStyle = COLORS.grid; ctx.lineWidth = 1;
    for (let k = 1; k < 8; k++) { const x = Math.round(padL + ((w - padL - padR) * k) / 8) + 0.5; ctx.beginPath(); ctx.moveTo(x, top - 8); ctx.lineTo(x, bot); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(padL, mid + 0.5); ctx.lineTo(w - padR, mid + 0.5); ctx.stroke();
    ctx.setLineDash([3, 4]); ctx.strokeStyle = 'rgba(224,64,46,.6)';
    [mid - CEIL * amp, mid + CEIL * amp].forEach((y) => { ctx.beginPath(); ctx.moveTo(padL, Math.round(y) + 0.5); ctx.lineTo(w - padR, Math.round(y) + 0.5); ctx.stroke(); });
    ctx.setLineDash([]);
    if (mode !== 'orig') {
      ctx.beginPath(); ctx.strokeStyle = COLORS.ghost; ctx.lineWidth = 1;
      for (let i = 0; i < n; i++) { const y = mid - src[i] * g * amp; if (i) ctx.lineTo(X(i), y); else ctx.moveTo(X(i), y); }
      ctx.stroke();
    }
    if (mode === 'clip') {
      ctx.fillStyle = 'rgba(224,64,46,.28)';
      for (let i = 0; i < n; i++) if (clipped[i]) { const v = src[i] * g, y0 = mid - Math.sign(v) * CEIL * amp, y1 = mid - v * amp; ctx.fillRect(X(i), Math.min(y0, y1), Math.max(1, X(1) - X(0) + 0.5), Math.abs(y1 - y0)); }
    }
    ctx.beginPath(); ctx.strokeStyle = COLORS.acc; ctx.lineWidth = 1.3; ctx.lineJoin = 'round';
    for (let i = 0; i < n; i++) { const y = mid - out[i] * amp; if (i) ctx.lineTo(X(i), y); else ctx.moveTo(X(i), y); }
    ctx.stroke();
    if (mode === 'clip') {
      ctx.strokeStyle = COLORS.rec; ctx.lineWidth = 2.4; ctx.beginPath();
      let on = false;
      for (let i = 0; i < n; i++) { if (clipped[i]) { const y = mid - out[i] * amp; if (!on) { ctx.moveTo(X(i), y); on = true; } else ctx.lineTo(X(i), y); } else on = false; }
      ctx.stroke();
    }
    ctx.restore();
    ctx.font = MONO; ctx.textAlign = 'right';
    { const ty = Math.round(mid - CEIL * amp); const tw = ctx.measureText('−0.3 dBFS').width; ctx.fillStyle = '#16181B'; ctx.fillRect(w - padR - tw - 8, ty - 8, tw + 8, 16); ctx.fillStyle = 'rgba(224,64,46,.9)'; ctx.textBaseline = 'middle'; ctx.fillText('−0.3 dBFS', w - padR - 4, ty); ctx.textBaseline = 'alphabetic'; }
    ctx.textAlign = 'left';

    // note on the graph
    let pk = 0, pi = 0, pp = 0;
    for (let i = 0; i < n; i++) { const a = Math.abs(src[i] * g); if (a > pk) pk = a; if (src[i] > pp) { pp = src[i]; pi = i; } }
    const px = X(pi), side = px > w * 0.6 ? -1 : 1, upY = 46;
    if (mode === 'clip' && pp * g > CEIL) {
      const py = mid - CEIL * amp;
      annotate(ctx, px, py, px + side * 70, upY, t.noteClip);
    } else if (mode === 'lim') {
      annotate(ctx, px, mid - out[pi] * amp, px + side * 70, upY, t.noteLim);
    } else if (mode === 'orig') {
      annotate(ctx, px, mid - out[pi] * amp, px + side * 70, upY, t.noteOrig, COLORS.etched);
    }
    if (readRef.current) {
      readRef.current.innerHTML = `${t.peakIn} <b>${linToDb(pk).toFixed(1)} dBFS</b><br>${t.peakOut} <b>${linToDb(mode === 'orig' ? pk : Math.min(pk, CEIL)).toFixed(1)} dBFS</b>`;
    }

    /* gain reduction strip */
    {
      const { ctx: c, w: W, h: H } = fitCanvas(grc, 92);
      const t2 = 30, b2 = H - 10, dbMax = 12;
      c.strokeStyle = COLORS.grid;
      [0, 6, 12].forEach((db) => { const y = Math.round(t2 + ((b2 - t2) * db) / dbMax) + 0.5; c.beginPath(); c.moveTo(12, y); c.lineTo(W - 12, y); c.stroke(); });
      c.font = MONO; c.fillStyle = COLORS.dim; c.fillText(t.gr.toUpperCase(), 12, 16);
      let grMax = 0, gi = 0;
      c.beginPath(); c.moveTo(12, t2);
      for (let i = 0; i < n; i++) { const db = -linToDb(gr[i]); if (db > grMax) { grMax = db; gi = i; } c.lineTo(12 + ((W - 24) * i) / (n - 1), t2 + ((b2 - t2) * Math.min(db, dbMax)) / dbMax); }
      c.lineTo(W - 12, t2); c.closePath();
      c.fillStyle = mode === 'lim' ? 'rgba(242,165,65,.22)' : 'rgba(140,148,158,.08)'; c.fill();
      c.strokeStyle = mode === 'lim' ? COLORS.acc : COLORS.ghost; c.lineWidth = 1.3; c.stroke();
      c.textAlign = 'right'; c.fillStyle = COLORS.ink; c.fillText(mode === 'lim' ? `−${grMax.toFixed(1)} dB` : '0.0 dB', W - 12, 16); c.textAlign = 'left';
      if (mode === 'clip') { c.fillStyle = COLORS.dim; c.fillText(t.grNone, 12, b2 - 12); }
      if (mode === 'lim' && grMax > 0.5) {
        const gx = 12 + ((W - 24) * gi) / (n - 1), gy = t2 + ((b2 - t2) * Math.min(grMax, dbMax)) / dbMax;
        annotate(c, gx, gy, gx + (gx > W * 0.6 ? -40 : 40), b2 - 6, lang === 'da' ? 'dykker, slipper igen' : 'ducks, then recovers');
      }
    }

    /* harmonics of a pure tone through the same process */
    {
      const { ctx: c, w: W, h: H } = fitCanvas(hc, 92);
      const M = 512, cyc = 4, H1: number[] = [];
      const tone = new Float32Array(M);
      for (let i = 0; i < M; i++) {
        let v = Math.sin((2 * Math.PI * cyc * i) / M) * 0.9 * g;
        if (mode === 'clip') v = Math.max(-CEIL, Math.min(CEIL, v));
        else if (mode === 'lim') v = v * Math.min(1, CEIL / (0.9 * g));
        tone[i] = v;
      }
      for (let k = 1; k <= 9; k++) {
        let re = 0, im = 0;
        for (let i = 0; i < M; i++) { const a = (2 * Math.PI * cyc * k * i) / M; re += tone[i] * Math.cos(a); im -= tone[i] * Math.sin(a); }
        H1.push((Math.sqrt(re * re + im * im) * 2) / M);
      }
      let hs = 0; for (let k = 1; k < H1.length; k++) hs += H1[k] * H1[k];
      const thd = (Math.sqrt(hs) / H1[0]) * 100;
      c.font = MONO; c.fillStyle = COLORS.dim; c.fillText(t.harm.toUpperCase(), 12, 16);
      c.textAlign = 'right'; c.fillStyle = COLORS.ink; c.fillText(`THD ${thd.toFixed(1)} %`, W - 12, 16); c.textAlign = 'left';
      const t3 = 28, b3 = H - 16, bw = (W - 24) / H1.length;
      H1.forEach((m, k) => {
        const db = m > 1e-6 ? Math.max(-60, linToDb(m / H1[0])) : -60;
        const hh = ((b3 - t3) * (db + 60)) / 60, x = 12 + k * bw;
        c.fillStyle = k === 0 ? COLORS.ink : db > -59 ? (mode === 'clip' ? COLORS.rec : COLORS.acc) : '#2f353c';
        c.fillRect(x + bw * 0.3, b3 - Math.max(1.5, hh), bw * 0.4, Math.max(1.5, hh));
        c.fillStyle = COLORS.dim; c.textAlign = 'center'; c.fillText(String(k + 1), x + bw / 2, H - 4);
      });
      c.textAlign = 'left';
    }
  }, [mode, drive, src, t, lang]);

  useEffect(() => {
    draw();
    const ro = new ResizeObserver(() => draw());
    if (waveRef.current) ro.observe(waveRef.current);
    return () => ro.disconnect();
  }, [draw]);

  /* ---------- audio ---------- */
  const route = useCallback(() => {
    const nd = nodesRef.current;
    if (!nd) return;
    const ac = getAudio();
    nd.drive.gain.setTargetAtTime(mode === 'orig' ? 1 : dbToLin(drive), ac.currentTime, 0.02);
    try { nd.drive.disconnect(); nd.clip.disconnect(); nd.lim.disconnect(); } catch { /* not connected yet */ }
    if (mode === 'lim') { nd.drive.connect(nd.lim); nd.lim.connect(nd.out); }
    else if (mode === 'clip') { nd.drive.connect(nd.clip); nd.clip.connect(nd.out); }
    else nd.drive.connect(nd.out);
  }, [mode, drive]);

  useEffect(() => { route(); }, [route]);

  const stop = useCallback(() => {
    const nd = nodesRef.current;
    if (nd) { try { nd.src.stop(); } catch { /* already stopped */ } nd.out.disconnect(); nodesRef.current = null; }
    setPlaying(false);
  }, []);

  useEffect(() => {
    const onOther = (e: Event) => { if ((e as CustomEvent).detail !== id) stop(); };
    window.addEventListener(FIG_PLAY_EVENT, onOther);
    return () => { window.removeEventListener(FIG_PLAY_EVENT, onOther); stop(); };
  }, [id, stop]);

  const start = async () => {
    const ac = getAudio();
    announcePlay(id);
    if (!bufRef.current) {
      setLoading(true);
      try {
        const res = await fetch(AUDIO_SRC);
        bufRef.current = await ac.decodeAudioData(await res.arrayBuffer());
      } catch {
        setLoading(false);
        return;
      }
      setLoading(false);
    }
    const s = ac.createBufferSource(); s.buffer = bufRef.current; s.loop = true;
    const d = ac.createGain();
    const clip = ac.createWaveShaper();
    const curve = new Float32Array(4097);
    for (let i = 0; i < curve.length; i++) { const x = i / 2048 - 1; curve[i] = Math.max(-CEIL, Math.min(CEIL, x)); }
    clip.curve = curve; clip.oversample = '4x';
    const lim = ac.createDynamicsCompressor();
    lim.threshold.value = -1.5; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.0015; lim.release.value = 0.08;
    const out = ac.createGain(); out.gain.value = 0.55;
    s.connect(d); out.connect(ac.destination);
    nodesRef.current = { src: s, drive: d, clip, lim, out };
    route();
    s.start();
    setPlaying(true);
  };

  const pct = (drive / 12) * 100;

  return (
    <figure className="fig" aria-labelledby={`${id}-cap`}>
      <div className="fig-head">
        <span className="fig-no">Fig. {n ?? 1}</span>
        <span className="fig-title">{t.title}</span>
        <span className="fig-src">{t.source}</span>
      </div>
      <div className="fig-screen">
        <canvas ref={waveRef} role="img" aria-label={t.aria} />
        <div className="fig-legend" aria-hidden="true">
          {mode !== 'orig' && <span><i style={{ background: COLORS.ghost }} />{t.input}</span>}
          <span><i style={{ background: COLORS.acc }} />{t.output}</span>
          {mode === 'clip' && <span><i style={{ background: COLORS.rec }} />{t.cut}</span>}
        </div>
        <div className="fig-read" ref={readRef} aria-hidden="true" />
      </div>
      <div className="fig-pair">
        <div className="fig-screen"><canvas ref={grRef} aria-hidden="true" /></div>
        <div className="fig-screen"><canvas ref={harmRef} aria-hidden="true" /></div>
      </div>
      <div className="fig-controls">
        <div className="fig-seg" role="group" aria-label={lang === 'da' ? 'Metode' : 'Method'}>
          {(['orig', 'clip', 'lim'] as Mode[]).map((m) => (
            <button key={m} type="button" aria-pressed={mode === m} className={m === 'clip' ? 'is-rec' : undefined} onClick={() => setMode(m)}>
              {t[m]}
            </button>
          ))}
        </div>
        <label className="fig-knob">
          <span>{t.drive}</span>
          <input type="range" min={0} max={12} step={0.5} value={drive} disabled={mode === 'orig'}
            style={{ '--p': `${pct}%` } as React.CSSProperties}
            onChange={(e) => setDrive(+e.target.value)} />
          <output>+{drive.toFixed(1)} dB</output>
        </label>
        <button type="button" className="fig-play" aria-pressed={playing} onClick={() => (playing ? stop() : void start())}>
          {playing ? <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2h3v8H2zM7 2h3v8H7z" /></svg> : <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" /></svg>}
          <span>{loading ? t.loading : playing ? t.stop : t.listen}</span>
        </button>
      </div>
      <figcaption id={`${id}-cap`}><b>Fig. {n ?? 1}. </b>{t.caption}</figcaption>
    </figure>
  );
}
