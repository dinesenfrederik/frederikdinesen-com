import React from 'react';
import ClipLimitFigure from '@/components/blog/figures/ClipLimitFigure';
import BassSplitFigure from '@/components/blog/figures/BassSplitFigure';
import PolarityFigure from '@/components/blog/figures/PolarityFigure';
import KickBassFigure from '@/components/blog/figures/KickBassFigure';
import TuningFigure from '@/components/blog/figures/TuningFigure';
import SpotifyFigure from '@/components/blog/figures/SpotifyFigure';
import TruePeakFigure from '@/components/blog/figures/TruePeakFigure';
import PalmMuteFigure from '@/components/blog/figures/PalmMuteFigure';

// A paragraph containing only [[figur:<id>]] (or [[figure:<id>]]) in the markdown
// is replaced by the matching interactive figure.
const FIGURES: Record<string, React.ComponentType<{ lang: 'da' | 'en'; n?: number }>> = {
  'clip-limit': ClipLimitFigure,
  'bass-split': BassSplitFigure,
  polarity: PolarityFigure,
  'kick-bass': KickBassFigure,
  tuning: TuningFigure,
  'spotify-norm': SpotifyFigure,
  'true-peak': TruePeakFigure,
  'palm-mute': PalmMuteFigure,
};

const MARKER = /<p>\[\[(?:figur|figure):([a-z0-9-]+)\]\]<\/p>/g;

export default function ArticleBody({ html, lang }: { html: string; lang: 'da' | 'en' }) {
  const parts = html.split(MARKER);
  let n = 0;
  // split() with a capture group alternates: html, id, html, id, html …
  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 0) {
          return part.trim() ? <div key={i} className="prose" dangerouslySetInnerHTML={{ __html: part }} /> : null;
        }
        const Fig = FIGURES[part];
        return Fig ? <Fig key={i} lang={lang} n={++n} /> : null;
      })}
    </>
  );
}
