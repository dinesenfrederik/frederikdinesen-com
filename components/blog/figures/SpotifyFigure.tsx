'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { COLORS, MONO, dbToLin, fitCanvas, loadBuffer } from './dsp';
import { LT_ENV, LT_LUFS, LT_SECONDS, LT_TP } from './lostTrackEnvelope';
import { FigureShell, FigureProps, PlayButton, Seg, usePlayer, useRedraw } from './parts';

const AUDIO_SRC = '/assets/audio/lost-track-chorus.m4a';
const REF = -14; // Spotify's default playback level, LUFS integrated

type Master = 'quiet' | 'loud';
type Norm = 'off' | 'on';

// Two masters of the same mix. The loud one is the real master (measured);
// the careful −14 LUFS one is the same audio turned down, so only the level differs.
const MASTERS: Record<Master, { lufs: number; tp: number; trim: number }> = {
  quiet: { lufs: REF, tp: LT_TP + (REF - LT_LUFS), trim: REF - LT_LUFS },
  loud: { lufs: LT_LUFS, tp: LT_TP, trim: 0 },
};

/** Spotify: turn loud tracks down with flat gain; turn quiet ones up only as far as the peaks allow (−1 dBTP). */
function normGain(m: Master, norm: Norm) {
  if (norm === 'off') return 0;
  const g = REF - MASTERS[m].lufs;
  return g <= 0 ? g : Math.min(g, -1 - MASTERS[m].tp);
}
const playLufs = (m: Master, norm: Norm) => MASTERS[m].lufs + normGain(m, norm);
const fmt = (v: number, lang: 'da' | 'en', d = 1) => {
  const s = (Math.abs(v) < 0.05 ? 0 : v).toFixed(d);
  return lang === 'da' ? s.replace('.', ',').replace('-', '−') : s.replace('-', '−');
};

const T = {
  da: {
    title: 'Spotify-normalisering: til og fra',
    source: 'Lyd: Rise Upon – Lost Track (mixet af FD Sound Labs)',
    names: { quiet: 'Forsigtig master', loud: 'Kommerciel master' } as Record<Master, string>,
    off: 'Normalisering fra', on: 'Normalisering til',
    listen: 'Lyt til',
    delivered: 'Leveret', plays: 'afspilles ved',
    gain: (g: string) => `${g} dB ren gain`,
    same: 'Samme lydstyrke. Ingen kompression, ingen straf.',
    gap: (g: string) => `Den forsigtige master spiller ${g} dB lavere`,
    caption: (
      <>
        Det samme omkvæd i to masters: den kommercielle master, som den blev udgivet (målt til −8,1 LUFS på omkvædet), og en
        forsigtig master på −14 LUFS. Den forsigtige er her blot det samme lydklip skruet 5,9 dB ned, så du kun hører forskellen i
        niveau. Med <b>normalisering til</b> skruer Spotify den høje master 5,9 dB ned med ren digital gain, og de to lyder ens. Med
        <b> normalisering fra</b>, som i web-playeren og på mange højttalere, spiller den forsigtige master 5,9 dB lavere. Mod en
        moderne metalmaster på −6 LUFS ville forskellen være omkring 8 dB.
      </>
    ),
  },
  en: {
    title: 'Spotify normalization: on and off',
    source: 'Audio: Rise Upon – Lost Track (mixed by FD Sound Labs)',
    names: { quiet: 'Careful master', loud: 'Commercial master' } as Record<Master, string>,
    off: 'Normalization off', on: 'Normalization on',
    listen: 'Listen to',
    delivered: 'Delivered', plays: 'plays at',
    gain: (g: string) => `${g} dB flat gain`,
    same: 'Same loudness. No compression, no penalty.',
    gap: (g: string) => `The careful master plays ${g} dB quieter`,
    caption: (
      <>
        The same chorus in two masters: the commercial master as released (measured at −8.1 LUFS on the chorus) and a careful
        −14 LUFS master. The careful one is simply the same clip turned down 5.9 dB, so you only hear the difference in level.
        With <b>normalization on</b>, Spotify turns the loud master down 5.9 dB with flat digital gain, and the two sound the same.
        With <b>normalization off</b>, as in the web player and on many speakers, the careful master plays 5.9 dB quieter. Against
        a modern metal master at −6 LUFS the gap would be around 8 dB.
      </>
    ),
  },
};

export default function SpotifyFigure({ lang, n }: FigureProps) {
  const t = T[lang];
  const [norm, setNorm] = useState<Norm>('off');
  const [master, setMaster] = useState<Master>('quiet');
  const cvRef = useRef<HTMLCanvasElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const geo = useRef({ L: 0, W: 0 });

  const draw = useCallback(() => {
    if (!cvRef.current) return;
    const { ctx, w, h } = fitCanvas(cvRef.current, 250);
    const L = 14, R = 200, laneH = 96, gap = 18, top = 14;
    geo.current = { L, W: w - L - R };
    (['quiet', 'loud'] as Master[]).forEach((m, k) => {
      const y0 = top + k * (laneH + gap), mid = y0 + laneH / 2 + 8;
      const sel = m === master;
      const g = dbToLin(MASTERS[m].trim + normGain(m, norm));
      const gDelivered = dbToLin(MASTERS[m].trim);
      const half = laneH / 2 - 12;
      // label
      ctx.font = MONO; ctx.textAlign = 'left';
      ctx.fillStyle = sel ? COLORS.ink : COLORS.etched;
      ctx.fillText(t.names[m].toUpperCase(), L, y0 + 10);
      // 0 dBFS guides
      ctx.strokeStyle = COLORS.grid; ctx.lineWidth = 1;
      [mid - half, mid + half].forEach((yy) => { ctx.beginPath(); ctx.moveTo(L, Math.round(yy) + 0.5); ctx.lineTo(L + geo.current.W, Math.round(yy) + 0.5); ctx.stroke(); });
      const env = (gain: number, fill: string | null, stroke: string | null) => {
        ctx.beginPath();
        LT_ENV.forEach((v, i) => { const x = L + (i / (LT_ENV.length - 1)) * geo.current.W; const y = mid - (v / 1000) * gain * half; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
        for (let i = LT_ENV.length - 1; i >= 0; i--) { const x = L + (i / (LT_ENV.length - 1)) * geo.current.W; ctx.lineTo(x, mid + (LT_ENV[i] / 1000) * gain * half); }
        ctx.closePath();
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (stroke) { ctx.strokeStyle = stroke; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]); }
      };
      // as delivered (ghost) when normalization changes it
      if (Math.abs(g - gDelivered) > 0.001) env(gDelivered, null, COLORS.ghost);
      env(g, m === 'loud' ? 'rgba(242,165,65,.75)' : 'rgba(236,234,228,.55)', null);
      if (!sel) { ctx.fillStyle = 'rgba(21,24,28,.35)'; ctx.fillRect(L, y0 + 16, geo.current.W, laneH - 8); }

      // readout on the right
      const rx = w - R + 18;
      ctx.textAlign = 'left'; ctx.fillStyle = COLORS.dim; ctx.font = MONO;
      ctx.fillText(`${t.delivered} ${fmt(MASTERS[m].lufs, lang)} LUFS`, rx, y0 + 34);
      ctx.fillText(t.plays, rx, y0 + 52);
      ctx.font = '600 20px "IBM Plex Mono", ui-monospace, monospace';
      ctx.fillStyle = m === 'loud' ? COLORS.acc : COLORS.ink;
      ctx.fillText(`${fmt(playLufs(m, norm), lang)} LUFS`, rx, y0 + 76);
      const ng = normGain(m, norm);
      if (Math.abs(ng) > 0.05) {
        ctx.font = MONO; ctx.fillStyle = COLORS.acc;
        ctx.fillText(t.gain(fmt(ng, lang)), rx, y0 + 94);
      }
    });
  }, [norm, master, t, lang]);
  useRedraw(draw, cvRef);

  /* audio: the real chorus; the gain follows the chosen master and the normalization switch */
  const player = usePlayer(async (ac) => {
    const buf = await loadBuffer(ac, AUDIO_SRC);
    const s = ac.createBufferSource(); s.buffer = buf; s.loop = true;
    const g = ac.createGain(); g.gain.value = 0;
    const out = ac.createGain(); out.gain.value = 0.6;
    s.connect(g).connect(out).connect(ac.destination);
    const t0 = ac.currentTime + 0.03;
    s.start(t0);
    return { nodes: { g, t0, ac, dur: buf.duration }, stop: () => { try { s.stop(); } catch { /* stopped */ } out.disconnect(); } };
  });
  const playing = player.playing;
  useEffect(() => {
    const nd = player.nodes();
    if (!nd) return;
    nd.g.gain.setTargetAtTime(dbToLin(MASTERS[master].trim + normGain(master, norm)), nd.ac.currentTime, 0.02);
  }, [master, norm, playing, player]);

  // playhead
  useEffect(() => {
    const el = headRef.current;
    if (!el) return;
    if (!playing) { el.style.opacity = '0'; return; }
    let raf = 0;
    const tick = () => {
      const nd = player.nodes();
      if (nd) {
        const frac = (((nd.ac.currentTime - nd.t0) % nd.dur) + nd.dur) % nd.dur / Math.min(nd.dur, LT_SECONDS);
        el.style.opacity = '1';
        el.style.transform = `translateX(${geo.current.L + Math.min(1, frac) * geo.current.W}px)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, player]);

  const gap = playLufs('loud', norm) - playLufs('quiet', norm);
  return (
    <FigureShell n={n} title={t.title} source={t.source} caption={t.caption}>
      <div className="fig-screen">
        <canvas ref={cvRef} role="img"
          aria-label={norm === 'on' ? t.same : t.gap(fmt(gap, lang))}
          onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); setMaster(e.clientY - r.top < r.height / 2 ? 'quiet' : 'loud'); }}
          style={{ cursor: 'pointer' }} />
        <div ref={headRef} className="fig-playhead" aria-hidden="true" />
        <div className={`fig-banner${norm === 'on' ? '' : ' is-rec'}`} aria-live="polite">
          {norm === 'on' ? t.same : t.gap(fmt(gap, lang))}
        </div>
      </div>
      <div className="fig-controls">
        <Seg value={norm} onChange={setNorm} label="Spotify"
          options={[{ v: 'off', label: t.off }, { v: 'on', label: t.on }]} />
        <Seg value={master} onChange={setMaster} label={t.listen}
          options={[{ v: 'quiet', label: t.names.quiet }, { v: 'loud', label: t.names.loud }]} />
        <span className="fig-spacer" />
        <PlayButton playing={player.playing} onClick={player.toggle} lang={lang} />
      </div>
    </FigureShell>
  );
}
