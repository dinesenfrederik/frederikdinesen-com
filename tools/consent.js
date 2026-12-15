// Cookie consent (Silktide Consent Manager v2.0.1, self-hosted in /tools so no visitor data goes to a CDN
// before consent). Loaded with `defer` on every page, after the inline consent bootstrap in <head>.
//
// How tracking is gated:
// - The <head> bootstrap defines gtag() and sets every Google Consent Mode signal to 'denied'.
// - Google Analytics (gtag.js) is NOT on the page until the visitor accepts "Statistik/Statistics".
//   Only then do we grant analytics_storage, queue the GA config and inject gtag.js ("basic" consent mode,
//   so no cookieless pings are sent before consent).
// - Ahrefs and Vercel Analytics are cookieless and run regardless.
// - Silktide stores the choice in localStorage and calls onAccept/onReject again on every page load.
(function () {
  'use strict';

  var GA_ID = 'G-3X6GTKVN5Y';
  // terms.html is one bilingual page that switches to English in JS (terms.js), possibly after this runs,
  // so read the same signals it uses: the saved choice, else ?lang=en.
  function termsInEnglish() {
    if (!/^\/terms/.test(location.pathname)) return false;
    var saved = null;
    try { saved = localStorage.getItem('fdsl_terms_lang'); } catch (_) { /* storage blocked */ }
    return saved === 'en' || (!saved && new URLSearchParams(location.search).get('lang') === 'en');
  }
  var EN = document.documentElement.lang === 'en' || termsInEnglish();
  var gaLoaded = false;

  function gtag() {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(arguments);
  }
  if (typeof window.gtag !== 'function') window.gtag = gtag;

  function grantAnalytics() {
    window.fdslAnalytics = true; // site.js only sends its own events while this is true
    window['ga-disable-' + GA_ID] = false;
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    if (gaLoaded) return;
    gaLoaded = true;
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function denyAnalytics() {
    window.fdslAnalytics = false;
    // If gtag.js is already loaded (consent withdrawn on this page), stop it completely instead of
    // letting it fall back to cookieless pings until the next page load.
    window['ga-disable-' + GA_ID] = true;
    window.gtag('consent', 'update', { analytics_storage: 'denied' });
    // Remove GA cookies left from an earlier "yes" (_ga, _ga_<id>).
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^_ga/.test(name)) return;
      ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
        document.cookie = name + '=; Max-Age=0; path=/' + d;
      });
    });
  }

  var T = EN ? {
    essential: 'Necessary',
    essentialDesc: '<p>Remembers your cookie choice so this banner doesn’t show again. Cannot be switched off.</p>',
    stats: 'Statistics',
    statsDesc: '<p>Google Analytics shows which pages are used and how visitors find the site. It sets cookies and the data is processed by Google. Only if you say yes.</p>',
    prompt: '<p>I’d like to use Google Analytics to see how the site is used. It sets cookies, and only if you say yes. The site also uses cookie-free statistics (Ahrefs and Vercel). <a href="/terms.html?lang=en#privatliv">Privacy policy</a></p>',
    accept: 'Accept', acceptLabel: 'Accept statistics cookies',
    reject: 'Reject', rejectLabel: 'Reject all non-necessary cookies',
    prefs: 'Settings', prefsLabel: 'Open cookie settings',
    title: 'Cookie settings',
    prefsDesc: '<p>Choose which cookies you allow. You can change your choice at any time with the cookie button in the corner or the “Cookie settings” link at the bottom of every page.</p>',
    save: 'Save and close', saveLabel: 'Save your cookie settings', closeLabel: 'Close cookie settings',
    credit: 'Get this banner for free',
  } : {
    essential: 'Nødvendige',
    essentialDesc: '<p>Husker dit cookie-valg, så banneret ikke vises igen. Kan ikke slås fra.</p>',
    stats: 'Statistik',
    statsDesc: '<p>Google Analytics viser, hvilke sider der bliver brugt, og hvordan besøgende finder siden. Det sætter cookies, og data behandles af Google. Kun hvis du siger ja.</p>',
    prompt: '<p>Jeg vil gerne bruge Google Analytics til at se, hvordan siden bliver brugt. Det sætter cookies, og kun hvis du siger ja. Siden bruger også cookiefri statistik (Ahrefs og Vercel). <a href="/terms.html#privatliv">Privatlivspolitik</a></p>',
    accept: 'Accepter', acceptLabel: 'Accepter statistik-cookies',
    reject: 'Afvis', rejectLabel: 'Afvis alle cookies, der ikke er nødvendige',
    prefs: 'Indstillinger', prefsLabel: 'Åbn cookie-indstillinger',
    title: 'Cookie-indstillinger',
    prefsDesc: '<p>Vælg, hvilke cookies du tillader. Du kan altid ændre dit valg med cookie-knappen i hjørnet eller linket “Cookie-indstillinger” nederst på alle sider.</p>',
    save: 'Gem og luk', saveLabel: 'Gem dine cookie-indstillinger', closeLabel: 'Luk cookie-indstillinger',
    credit: 'Få dette banner gratis',
  };

  // The static pages load silktide-consent-manager.js first (both `defer`, so in order). The Next.js pages
  // load only this file after hydration (so Silktide's DOM can't clash with React), and we fetch it here.
  function withManager(cb) {
    var m = window.silktideConsentManager;
    if (m && typeof m.init === 'function') { cb(); return; }
    var existing = document.querySelector('script[src="/tools/silktide-consent-manager.js"]');
    var s = existing || document.createElement('script');
    s.addEventListener('load', cb, { once: true });
    if (!existing) { s.src = '/tools/silktide-consent-manager.js'; document.head.appendChild(s); }
  }

  function init() {
    window.silktideConsentManager.init({
      backdrop: { show: false },
      icon: { position: 'bottomLeft' },
      prompt: { position: 'bottomCenter' },
      consentTypes: [
        { id: 'essential', label: T.essential, description: T.essentialDesc, required: true },
        {
          id: 'analytics',
          label: T.stats,
          description: T.statsDesc,
          required: false,
          defaultValue: false, // never pre-ticked: a pre-ticked box is not valid consent (CJEU, Planet49)
          onAccept: grantAnalytics,
          onReject: denyAnalytics,
        },
      ],
      text: {
        prompt: {
          description: T.prompt,
          acceptAllButtonText: T.accept,
          acceptAllButtonAccessibleLabel: T.acceptLabel,
          rejectNonEssentialButtonText: T.reject,
          rejectNonEssentialButtonAccessibleLabel: T.rejectLabel,
          preferencesButtonText: T.prefs,
          preferencesButtonAccessibleLabel: T.prefsLabel,
        },
        preferences: {
          title: T.title,
          description: T.prefsDesc,
          saveButtonText: T.save,
          saveButtonAccessibleLabel: T.saveLabel,
          closeButtonAccessibleLabel: T.closeLabel,
          creditLinkText: T.credit,
          creditLinkAccessibleLabel: T.credit,
        },
      },
    });
  }

  // "Cookie-indstillinger" buttons in the footers (static pages and BlogFooter) reopen the preferences.
  // Delegated, so it also works for footers React renders after this script ran.
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (!btn) return;
    var m = window.silktideConsentManager;
    var inst = m && typeof m.getInstance === 'function' && m.getInstance();
    if (inst) inst.toggleModal(true);
  });

  function start() { withManager(init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
