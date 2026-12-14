import React from 'react';
import type { TOCItem } from '@/lib/blog';

export default function TableOfContents({ toc, lang }: { toc: TOCItem[]; lang: 'da' | 'en' }) {
  if (!toc || toc.length === 0) return null;
  const label = lang === 'da' ? 'Indhold' : 'Contents';
  return (
    <nav className="toc" aria-label={label}>
      <h2>{label}</h2>
      <ol>
        {toc.map((item, i) => {
          // Headings that already start with "1." etc. keep their own number.
          const m = item.text.match(/^(\d+)\.\s+(.*)$/);
          return (
            <li key={item.id}>
              <a href={`#${item.id}`}><span className="n">{m ? m[1] : i + 1}</span>{m ? m[2] : item.text}</a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
