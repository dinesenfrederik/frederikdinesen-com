'use client';

import React, { useRef, useState } from 'react';

export interface AudioCompareData {
  title: string;
  before: string;
  after: string;
  caption?: string;
}

type Gtag = (cmd: 'event', name: string, params: Record<string, unknown>) => void;

/** Same GA4 events as the homepage portfolio (tools/site.js), sent only while statistics consent is given,
 *  once per event and page view. `location` says where the player sits (e.g. landing_remote_mixing). */
function useTrack(track: string, location?: string) {
  const sent = useRef(new Set<string>());
  return (name: 'portfolio_play' | 'ab_compare') => {
    if (!location || sent.current.has(name)) return;
    const w = window as unknown as { fdslAnalytics?: boolean; gtag?: Gtag };
    // Before consent, gtag() only queues and GA4 drops the event, so don't mark it as sent.
    if (!w.fdslAnalytics || typeof w.gtag !== 'function') return;
    sent.current.add(name);
    w.gtag('event', name, { track, section: location });
  };
}

/** Before/after player: one shared play position, switch between the raw and the finished mix.
 *  preload="none": nothing is fetched from GitHub until the visitor presses play (see the privacy policy). */
export default function AudioCompare({ data, lang, location }: { data: AudioCompareData; lang: 'da' | 'en'; location?: string }) {
  const isDa = lang === 'da';
  const beforeRef = useRef<HTMLAudioElement>(null);
  const afterRef = useRef<HTMLAudioElement>(null);
  const [version, setVersion] = useState<'before' | 'after'>('after');
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Same track name as the homepage portfolio ("Rise Upon - Lost Track"), so GA4 groups them.
  const track = useTrack(data.title.replace(' – ', ' - ').replace(/\s*\(.*\)$/, ''), location);

  const active = () => (version === 'before' ? beforeRef.current : afterRef.current);

  const toggle = async () => {
    const el = active();
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      try {
        await el.play();
        setPlaying(true);
        track('portfolio_play');
        if (version === 'before') track('ab_compare');
      } catch {
        setPlaying(false);
      }
    }
  };

  const switchTo = async (v: 'before' | 'after') => {
    if (v === version) return;
    const from = active();
    const to = v === 'before' ? beforeRef.current : afterRef.current;
    if (!from || !to) return;
    to.currentTime = from.currentTime;
    from.pause();
    setVersion(v);
    if (playing && v === 'before') track('ab_compare');
    if (playing) {
      try {
        await to.play();
      } catch {
        setPlaying(false);
      }
    }
  };

  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const t = Number(e.target.value);
    [beforeRef.current, afterRef.current].forEach((el) => {
      if (el) el.currentTime = t;
    });
    setTime(t);
  };

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const onTime = (v: 'before' | 'after') => (e: React.SyntheticEvent<HTMLAudioElement>) => {
    if (v === version) setTime(e.currentTarget.currentTime);
  };
  const onMeta = (e: React.SyntheticEvent<HTMLAudioElement>) => {
    const dur = e.currentTarget.duration || 0;
    setDuration((d) => d || dur);
  };

  const btn = (v: 'before' | 'after', label: string) => (
    <button type="button" data-side={v === 'before' ? 'pre' : 'mix'} onClick={() => switchTo(v)} aria-pressed={version === v}>
      {label}
    </button>
  );

  return (
    <figure className="compare">
      <p className="t">{data.title}</p>
      <div className="controls">
        <button
          type="button"
          className="play"
          onClick={toggle}
          aria-label={playing ? 'Pause' : isDa ? 'Afspil' : 'Play'}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            {playing ? <path d="M5 3h4v14H5zM11 3h4v14h-4z" /> : <path d="M5 3l12 7-12 7z" />}
          </svg>
        </button>
        <div className="ab" role="group" aria-label={isDa ? 'Vælg version' : 'Choose version'}>
          {btn('before', isDa ? 'Råt spor' : 'Raw tracks')}
          {btn('after', isDa ? 'Færdigt mix' : 'Final mix')}
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={duration || 0}
        step={0.1}
        value={time}
        onChange={seek}
        aria-label={isDa ? 'Afspilningsposition' : 'Playback position'}
      />
      <div className="times">
        <span>{fmt(time)}</span>
        <span>{duration ? fmt(duration) : '–:––'}</span>
      </div>
      {data.caption && <figcaption>{data.caption}</figcaption>}
      <audio ref={beforeRef} src={data.before} preload="none" onTimeUpdate={onTime('before')} onLoadedMetadata={onMeta} onEnded={() => setPlaying(false)} />
      <audio ref={afterRef} src={data.after} preload="none" onTimeUpdate={onTime('after')} onLoadedMetadata={onMeta} onEnded={() => setPlaying(false)} />
    </figure>
  );
}
