import React from 'react';
import ClipLimitFigure from '@/components/blog/figures/ClipLimitFigure';
import BassSplitFigure from '@/components/blog/figures/BassSplitFigure';
import PolarityFigure from '@/components/blog/figures/PolarityFigure';
import KickBassFigure from '@/components/blog/figures/KickBassFigure';
import TuningFigure from '@/components/blog/figures/TuningFigure';
import SpotifyFigure from '@/components/blog/figures/SpotifyFigure';
import TruePeakFigure from '@/components/blog/figures/TruePeakFigure';
import PalmMuteFigure from '@/components/blog/figures/PalmMuteFigure';
import SpecFigure, { type FigureSpec } from '@/components/blog/figures/SpecFigure';
import { decodeHtml, parseSpec } from '@/components/blog/figures/spec.mjs';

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

// Every id in catalog.json must have a component here (and vice versa).
// Two kinds of figure in the markdown:
//  - a paragraph with only [[figur:<id>]] / [[figure:<id>]] -> a hand-built figure below
//  - a ```figur / ```figure block with JSON -> drawn from data by SpecFigure (see spec.mjs)
const FIGURE = /<p>\[\[(?:figur|figure):([a-z0-9-]+)\]\]<\/p>|<pre><code class="language-(?:figur|figure)">([\s\S]*?)<\/code><\/pre>/g;

/** `preview` (review hub only) shows broken figures as a red box instead of hiding them. */
export default function ArticleBody({ html, lang, preview = false }: { html: string; lang: 'da' | 'en'; preview?: boolean }) {
  const out: React.ReactNode[] = [];
  let n = 0;
  let last = 0;
  let k = 0;
  const prose = (chunk: string) => {
    if (chunk.trim()) out.push(<div key={k++} className="prose" dangerouslySetInnerHTML={{ __html: chunk }} />);
  };
  const broken = (title: string, errors: string[]) => {
    if (preview) out.push(<div key={k++} className="fig-err"><b>{title}</b>{errors.map((e, i) => <div key={i}>{e}</div>)}</div>);
  };
  for (const m of html.matchAll(FIGURE)) {
    prose(html.slice(last, m.index));
    last = (m.index ?? 0) + m[0].length;
    if (m[1] !== undefined) {
      const Fig = FIGURES[m[1]];
      if (Fig) out.push(<Fig key={k++} lang={lang} n={++n} />);
      else broken(`Ukendt figur "${m[1]}" (vises ikke på siden)`, []);
    } else {
      const { spec, errors } = parseSpec(decodeHtml(m[2]));
      if (spec && !errors.length) out.push(<SpecFigure key={k++} spec={spec as FigureSpec} lang={lang} n={++n} />);
      else broken('Figuren kan ikke tegnes (vises ikke på siden)', errors);
    }
  }
  prose(html.slice(last));
  return <>{out}</>;
}
