/* "Also available in English" strip for the Danish pages.
   Shown only to browsers with no Danish in their language list. It never redirects, so
   search engines (and Googlebot, which crawls as en-US) always see the Danish page as-is.
   The choice is remembered. Add ?langhint to the URL to preview it. */
(function () {
  try {
    var KEY = 'fdsl-lang-hint';
    var force = /[?&]langhint\b/.test(location.search);
    if (document.documentElement.lang !== 'da') return;
    if (location.pathname.indexOf('/review') === 0) return;
    if (!force) {
      if (/bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(navigator.userAgent)) return;
      var langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''])
        .map(function (l) { return String(l).toLowerCase(); });
      if (langs.some(function (l) { return l.indexOf('da') === 0; })) return;
      if (localStorage.getItem(KEY)) return;
    }
    var alt = document.querySelector('link[rel="alternate"][hreflang="en"]');
    var href = alt ? new URL(alt.href, location.href).pathname : '/en';

    var bar = document.createElement('div');
    bar.className = 'lang-hint';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Language');
    bar.lang = 'en';
    bar.innerHTML =
      '<div class="wrap"><i aria-hidden="true"></i>' +
      '<p><b>This page is in Danish.</b> <span>' + (alt ? 'It is also available in English.' : 'The rest of the site is available in English.') + '</span></p>' +
      '<a class="lang-hint-go" hreflang="en" href="' + href + '">' + (alt ? 'Switch to English' : 'Go to the English site') + ' →</a>' +
      '<button type="button" class="lang-hint-x" aria-label="Close, stay on the Danish page">' +
      '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>' +
      '</button></div>';
    var remember = function (v) { try { localStorage.setItem(KEY, v); } catch (e) {} };
    bar.querySelector('.lang-hint-go').addEventListener('click', function () { remember('en'); });
    bar.querySelector('.lang-hint-x').addEventListener('click', function () { remember('dismissed'); bar.remove(); });
    document.body.insertBefore(bar, document.body.firstChild);
  } catch (e) { /* never break the page over a hint */ }
})();
