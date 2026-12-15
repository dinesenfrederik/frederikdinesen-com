import React from 'react';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

// Same tracking as the static homepages (index.html / en/index.html), so blog and landing
// pages show up in GA4, Ahrefs and Vercel Analytics, and test-mix form leads (generate_lead) are counted.
// GA4 (G-3X6GTKVN5Y) is consent-gated: it is loaded by /tools/consent.js after the visitor says yes.
// Ahrefs and Vercel Analytics are cookieless and always run.
const CONSENT_BOOTSTRAP =
  "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;" +
  "gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});";

export const FAVICON =
  "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><g stroke='%23ECEAE4' stroke-width='2' stroke-linecap='round'><path d='M5 3v18M12 3v18M19 3v18'/></g><g fill='%23F2A541'><rect x='2' y='13' width='6' height='3' rx='1'/><rect x='9' y='6' width='6' height='3' rx='1'/><rect x='16' y='10' width='6' height='3' rx='1'/></g></svg>";

/** Shared <html> shell for the Danish and English root layouts; only the lang attribute differs. */
export function RootShell({ lang, children }: { lang: 'da' | 'en'; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <head>
        {/* Cookie consent first: every Google signal starts 'denied' (beforeInteractive = in the initial
            HTML, before any Next.js code). GA4 is injected by /tools/consent.js only after the visitor
            accepts statistics; consent.js runs after hydration and loads the Silktide banner itself. */}
        <Script id="consent-default" strategy="beforeInteractive">{CONSENT_BOOTSTRAP}</Script>
        <link rel="stylesheet" href="/tools/silktide-consent-manager.css" />
        {/* Self-hosted fonts (no visitor IP to Google). */}
        <link rel="preload" href="/assets/fonts/ibm-plex-sans-400-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/assets/fonts/barlow-condensed-700-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link href="/assets/fonts/fonts.css" rel="stylesheet" />
      </head>
      <body>
        {children}
        <Script src="/tools/consent.js" strategy="afterInteractive" />
        {lang === 'da' && <Script src="/tools/lang-hint.js" strategy="afterInteractive" />}
        <Script src="https://analytics.ahrefs.com/analytics.js" data-key="hDrMwZG4/TXGCW9D8oYL/A" strategy="afterInteractive" />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
