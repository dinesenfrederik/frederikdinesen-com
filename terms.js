import { initNavAutoHide } from '/tools/nav-autohide.js';
// terms.html: the page carries both languages in data-da / data-en. Danish is the default
// (and what crawlers see); visitors can switch to English, and the choice is remembered.
const KEY = 'fdsl_terms_lang';

function setLang(lang, save) {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-da]').forEach((el) => {
    const v = el.getAttribute(`data-${lang}`);
    if (v != null) el.innerHTML = v;
  });
  document.querySelectorAll('.lang-btn').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  if (save) { try { localStorage.setItem(KEY, lang); } catch (_) { /* storage blocked */ } }
}

function init() {
  document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang, true)));
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (_) { /* storage blocked */ }
  if (saved === 'en' || (!saved && new URLSearchParams(location.search).get('lang') === 'en')) setLang('en', false);

  const nav = document.getElementById('nav'), btn = document.getElementById('menuBtn');
  initNavAutoHide(nav);
  if (nav && btn) btn.addEventListener('click', () => { const o = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', o); });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
