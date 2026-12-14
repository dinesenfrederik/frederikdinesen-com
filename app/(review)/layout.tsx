import type { Metadata } from 'next';
import '../../site.css';
import './review.css';
import { FAVICON } from '@/lib/rootLayout';

export const metadata: Metadata = {
  title: 'Redaktionen · FD Sound Labs',
  robots: { index: false, follow: false, nocache: true },
  icons: { icon: FAVICON },
};

/** Own root shell for the private review hub: no analytics, never indexed. Same tokens and fonts as the live blog. */
export default function ReviewRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="da">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="rv">{children}</div>
      </body>
    </html>
  );
}
