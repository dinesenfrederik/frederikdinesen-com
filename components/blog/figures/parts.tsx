'use client';

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { FIG_PLAY_EVENT, announcePlay, getAudio } from './dsp';

export type Lang = 'da' | 'en';
export interface FigureProps { lang: Lang; n?: number }

export function FigureShell({ n, title, source, caption, children }: { n?: number; title: string; source?: string; caption: React.ReactNode; children: React.ReactNode }) {
  const id = 'fig-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <figure className="fig" aria-labelledby={`${id}-cap`}>
      <div className="fig-head">
        <span className="fig-no">Fig. {n ?? ''}</span>
        <span className="fig-title">{title}</span>
        {source && <span className="fig-src">{source}</span>}
      </div>
      {children}
      <figcaption id={`${id}-cap`}>{n ? <b>Fig. {n}. </b> : null}{caption}</figcaption>
    </figure>
  );
}

export function Seg<T extends string>({ value, options, onChange, label, rec }: { value: T; options: { v: T; label: string }[]; onChange: (v: T) => void; label: string; rec?: T }) {
  return (
    <div className="fig-seg" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.v} type="button" aria-pressed={value === o.v} className={o.v === rec ? 'is-rec' : undefined} onClick={() => onChange(o.v)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Knob({ label, min, max, step, value, onChange, format }: { label: string; min: number; max: number; step: number; value: number; onChange: (v: number) => void; format: (v: number) => string }) {
  return (
    <label className="fig-knob">
      <span>{label}</span>
      <input type="range" min={min} max={max} step={step} value={value}
        style={{ '--p': `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties}
        onChange={(e) => onChange(+e.target.value)} />
      <output>{format(value)}</output>
    </label>
  );
}

export function PlayButton({ playing, onClick, lang }: { playing: boolean; onClick: () => void; lang: Lang }) {
  return (
    <button type="button" className="fig-play" aria-pressed={playing} onClick={onClick}>
      {playing ? <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2h3v8H2zM7 2h3v8H7z" /></svg> : <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" /></svg>}
      <span>{playing ? 'Stop' : lang === 'da' ? 'Lyt' : 'Listen'}</span>
    </button>
  );
}

/**
 * Start/stop plumbing shared by the figures. `build` wires the graph and returns
 * the nodes to keep plus a stop function; only one figure plays at a time.
 */
export function usePlayer<N>(build: (ac: AudioContext) => { nodes: N; stop: () => void } | Promise<{ nodes: N; stop: () => void }>) {
  const id = useId();
  const [playing, setPlaying] = useState(false);
  const ref = useRef<{ nodes: N; stop: () => void } | null>(null);
  const token = useRef(0);
  const stop = useCallback(() => {
    token.current++;
    if (ref.current) { ref.current.stop(); ref.current = null; }
    setPlaying(false);
  }, []);
  useEffect(() => {
    const onOther = (e: Event) => { if ((e as CustomEvent).detail !== id) stop(); };
    window.addEventListener(FIG_PLAY_EVENT, onOther);
    return () => { window.removeEventListener(FIG_PLAY_EVENT, onOther); stop(); };
  }, [id, stop]);
  const buildRef = useRef(build);
  buildRef.current = build;
  return useMemo(() => ({
    playing,
    toggle: async () => {
      if (playing) { stop(); return; }
      const ac = getAudio();
      announcePlay(id);
      const my = ++token.current;
      try {
        const r = await buildRef.current(ac);
        // stopped (or another figure started) while the audio was loading
        if (my !== token.current) { r.stop(); return; }
        ref.current = r;
        setPlaying(true);
      } catch { /* audio unavailable: stay silent */ }
    },
    nodes: () => ref.current?.nodes ?? null,
  }), [playing, stop, id]);
}

/** Redraw on resize. */
export function useRedraw(draw: () => void, el: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    draw();
    const ro = new ResizeObserver(() => draw());
    if (el.current) ro.observe(el.current);
    return () => ro.disconnect();
  }, [draw, el]);
}
