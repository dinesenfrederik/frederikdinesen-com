import React from 'react';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

// Same tracking as the static homepages (index.html / en/index.html), so blog and landing
// pages show up in GA4, Ahrefs and Vercel Analytics, and test-mix form leads (generate_lead) are counted.
const GA_ID = 'G-3X6GTKVN5Y';

export const FAVICON =
  "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><g stroke='%23ECEAE4' stroke-width='2' stroke-linecap='round'><path d='M5 3v18M12 3v18M19 3v18'/></g><g fill='%23F2A541'><rect x='2' y='13' width='6' height='3' rx='1'/><rect x='9' y='6' width='6' height='3' rx='1'/><rect x='16' y='10' width='6' height='3' rx='1'/></g></svg>";

/** Shared <html> shell for the Danish and English root layouts; only the lang attribute differs. */
export function RootShell({ lang, children }: { lang: 'da' | 'en'; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Script src="https://analytics.ahrefs.com/analytics.js" data-key="hDrMwZG4/TXGCW9D8oYL/A" strategy="afterInteractive" />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
