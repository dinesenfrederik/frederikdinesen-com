import React from 'react';

interface BlogFooterProps {
  lang: 'da' | 'en';
}

/** Same footer as the static homepage. */
export default function BlogFooter({ lang }: BlogFooterProps) {
  const isDa = lang === 'da';
  const links: [string, string][] = isDa
    ? [['/remote-mixing', 'Remote mixing'], ['/indspilning-aarhus', 'Indspilning i Aarhus'], ['/blog', 'Blog'], ['/terms.html', 'Handelsbetingelser']]
    : [['/en/remote-mixing', 'Remote mixing'], ['/en/blog', 'Blog'], ['/terms.html?lang=en', 'Terms of service']];

  return (
    <footer>
      <div className="wrap">
        <div>
          {isDa ? 'FD Sound Labs, Ceresbyen 10E, st., 8000 Aarhus C' : 'FD Sound Labs, Ceresbyen 10E, 8000 Aarhus C, Denmark'}
          <br />
          <a href="tel:+4530138975">+45 30 13 89 75</a>
        </div>
        <nav aria-label={isDa ? 'Sider' : 'Pages'}>
          {links.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
