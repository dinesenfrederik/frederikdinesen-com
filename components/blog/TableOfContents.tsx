import React from 'react';
import type { TOCItem } from '@/lib/blog';

export default function TableOfContents({ toc, lang }: { toc: TOCItem[]; lang: 'da' | 'en' }) {
  if (!toc || toc.length === 0) return null;
  const label = lang === 'da' ? 'Indhold' : 'Contents';
  return (
    <nav className="toc" aria-label={label}>
      <h2>{label}</h2>
      <ol>
        {toc.map((item, i) => (
          <li key={item.id}>
            <a href={`#${item.id}`}><span className="n">{i + 1}</span>{item.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
