import type { Metadata } from 'next';
import '../site.css';
import { FAVICON } from '@/lib/rootLayout';

export const metadata: Metadata = {
  title: '404 – Siden findes ikke | FD Sound Labs',
  description: 'Siden findes ikke. / This page does not exist.',
  icons: { icon: FAVICON },
};

export default function GlobalNotFound() {
  return (
    <html lang="da">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <main className="notfound">
          <div className="wrap">
            <p className="code">404</p>
            <div className="page-hero" style={{ marginBottom: 0 }}>
              <h1>Siden findes ikke</h1>
              <p className="lead">This page does not exist.</p>
            </div>
            <nav aria-label="Sider">
              <a className="textlink" href="/">Forside</a>
              <a className="textlink" href="/blog">Blog</a>
              <a className="textlink" href="/en">English</a>
            </nav>
          </div>
        </main>
      </body>
    </html>
  );
}
