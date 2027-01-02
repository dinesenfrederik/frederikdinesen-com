import React from 'react';
import type { TOCItem } from '@/lib/blog';

export default function TableOfContents({ toc, lang }: { toc: TOCItem[]; lang: 'da' | 'en' }) {
  if (!toc || toc.length === 0) return null;
  const label = lang === 'da' ? 'Indhold' : 'Contents';
  // Headings that already start with "1." etc. keep their own number. If any heading is numbered,
  // the unnumbered ones (intro, summary) get no number, so the list never reads 1, 1, 2 … 7, 9.
  const numbered = toc.map((item) => item.text.match(/^(\d+)\.\s+(.*)$/));
  const anyNumbered = numbered.some(Boolean);
  return (
    <nav className="toc" aria-label={label}>
      <h2>{label}</h2>
      <ol>
        {toc.map((item, i) => {
          const m = numbered[i];
          const n = m ? m[1] : anyNumbered ? '' : String(i + 1);
          return (
            <li key={item.id}>
              <a href={`#${item.id}`}>{n && <span className="n">{n}</span>}{m ? m[2] : item.text}</a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
