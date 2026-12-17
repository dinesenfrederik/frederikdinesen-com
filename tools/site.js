// Homepage behaviour for index.html and en/index.html: the A/B monitor (two synced <audio> elements
// switched by gain), LED meters, waveform, docked player, tracklist, price estimator and menu.
// The tracklist itself is static HTML (crawlable); this file only wires it up.
import { PEAKS } from './peaks.js';
import { initNavAutoHide } from './nav-autohide.js';

const BASE = 'https://raw.githubusercontent.com/dinesenfrederik/fdsl-website-antigravity/main/';
const EN = document.documentElement.lang === 'en';

const T = EN ? {
  play: 'Play', pause: 'Pause', of: 'of', noRaw: 'No raw tracks for this song',
  example: g => `${g}. Mix example from a mixing course, not client work.`,
  onlyMix: g => `${g}. Rise Upon, recorded and mixed by me. Only the final mix exists.`,
  lostSub: 'From The Dimming Effect (2024). Recorded and mixed by me. <a href="/en/blog/case-study-the-dimming-effect">Read the case study</a>',
  perSong: 'per song', discount: ', discount for 3+ songs',
  book: n => `Book a mix of ${n} ${n === 1 ? 'song' : 'songs'}`,
  notes: n => `Mix of ${n} ${n === 1 ? 'song' : 'songs'}. `,
} : {
  play: 'Afspil', pause: 'Pause', of: 'af', noRaw: 'Intet råt spor til dette nummer',
  example: g => `${g}. Mix-eksempel fra et mixing-kursus, ikke kundearbejde.`,
  onlyMix: g => `${g}. Rise Upon, indspillet og mixet af mig. Kun det færdige mix findes.`,
  lostSub: 'Fra The Dimming Effect (2024). Indspillet og mixet af mig. <a href="/blog/case-the-dimming-effect">Læs casen</a>',
  perSong: 'pr. sang', discount: ', rabat ved 3+ sange',
  book: n => `Book mix af ${n} ${n === 1 ? 'sang' : 'sange'}`,
  notes: n => `Mix af ${n} ${n === 1 ? 'sang' : 'sange'}. `,
};

const TRACKS = [
  { k: 'lost', artist: 'Rise Upon', title: 'Lost Track', genre: 'Alternative metal', pre: 'Lost%20Track%20-%20f%C3%B8r%20mix.mp3', mix: 'Lost%20Track.mp3', sub: T.lostSub },
  { k: 'illuminate', artist: 'Illuminate The Sky', title: 'Everything Happens', genre: 'Metalcore', pre: 'Illuminate%20The%20Sky%20-%20f%C3%B8r%20mix.mp3', mix: 'Illuminate%20The%20Sky(2).mp3' },
  { k: 'kingdoms', artist: 'Kingdoms', title: 'Split The Sky', genre: 'Metalcore', pre: 'Kingdoms%20-%20f%C3%B8r%20mix.mp3', mix: 'Kingdoms(2).mp3' },
  { k: 'prophers', artist: 'Prophers', title: 'Stand Tall', genre: 'Hardcore', pre: 'Prophers%20-%20Stand%20Tall%20-%20f%C3%B8r%20mix.mp3', mix: 'Prophers%20-%20Stand%20Tall(2).mp3' },
  { k: 'bastion', artist: 'The Year', title: 'Bastion', genre: 'Metalcore', pre: 'Bastion%20-%20f%C3%B8r%20mix.mp3', mix: 'Bastion.mp3' },
  { k: 'curse', artist: 'Acrid', title: 'Curse', genre: 'Death metal', pre: 'Acrid%20-%20Curse%20-%20f%C3%B8r%20mix.mp3', mix: 'Acrid%20-%20Curse(2).mp3' },
  { k: 'wolves', artist: 'Raised With Wolves', title: 'In Numbers', genre: 'Hardcore', pre: 'Raised%20With%20Wolves%20-%20f%C3%B8r%20mix.mp3', mix: 'Raised%20With%20Wolves(2).mp3' },
  { k: 'sweaty', artist: 'The Year', title: 'Sweaty Palms', genre: 'Metalcore', pre: 'Sweaty%20Palms%20v3%20-%20f%C3%B8r%20mix.mp3', mix: 'Sweaty%20Palms%20v3.mp3' },
  { k: 'cold', artist: 'Rise Upon', title: "I'm So Cold", genre: 'Alternative metal', pre: null, mix: "I'm%20So%20Cold.mp3" },
];

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const fmt = (s) => (!isFinite(s) ? '0:00' : Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initSite() {
  initMenu();
  initEstimator();
  initServicePreselect();
  if ($('#monitor')) initPlayer();
}

/* ---------- Mobile menu ---------- */
function initMenu() {
  const nav = $('#nav'), btn = $('#menuBtn');
  initNavAutoHide(nav);
  if (!nav || !btn) return;
  btn.addEventListener('click', () => { const o = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', o); });
  $$('.nav-links a').forEach((a) => a.addEventListener('click', () => { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); }));
}

/* ---------- CTAs pre-select the service in the contact form ---------- */
function initServicePreselect() {
  $$('[data-service]').forEach((a) => a.addEventListener('click', () => {
    const r = document.getElementById('s-' + a.dataset.service);
    if (r) r.checked = true;
  }));
}

/* ---------- Price estimator ----------
   One currency per language, no switch: the Danish page is DKK only, the English page EUR only. */
const cur = EN ? 'eur' : 'dkk';
let songs = 1;

function money(n) {
  return cur === 'dkk' ? n.toLocaleString('da-DK') + ' kr.' : '€' + n.toLocaleString(EN ? 'en-GB' : 'da-DK');
}
function est() {
  if (!$('#est-songs')) return;
  const per = cur === 'dkk' ? (songs >= 3 ? 2195 : 2499) : (songs >= 3 ? 295 : 335);
  $('#est-songs').textContent = songs;
  $('#est-sum').textContent = money(per * songs);
  $('#est-per').textContent = `${money(per)} ${T.perSong}` + (songs >= 3 ? T.discount : '');
  $('#est-book').textContent = T.book(songs);
}
function initEstimator() {
  $$('[data-step]').forEach((b) => b.addEventListener('click', () => { songs = Math.max(1, Math.min(20, songs + +b.dataset.step)); est(); }));
  const book = $('#est-book');
  if (book) book.addEventListener('click', () => { const n = $('#cf-notes'); if (n && !n.value) n.value = T.notes(songs); });
  est();
}

/* ---------- Player ---------- */
function initPlayer() {
  // Tracklist rows are in the HTML; bind clicks and genre filters.
  $$('.track').forEach((li) => {
    const t = TRACKS.find((x) => x.k === li.dataset.k);
    if (!t) return;
    li.querySelector('button').addEventListener('click', () => {
      if (current.k === t.k) { togglePlay(); return; }
      load(t, true);
    });
  });
  $$('#filters button').forEach((b) => b.addEventListener('click', () => {
    $$('#filters button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    $$('.track').forEach((li) => { li.hidden = !(b.dataset.g === 'all' || li.dataset.g === b.dataset.g); });
  }));

  /* Meters with peak hold */
  const SEGS = 18;
  ['#meterL', '#meterR'].forEach((id) => {
    const m = $(id);
    for (let i = 0; i < SEGS; i++) { const s = document.createElement('span'); s.className = 'seg ' + (i >= SEGS - 1 ? 'r' : i >= SEGS - 4 ? 'y' : 'g'); m.appendChild(s); }
  });
  const hold = {};
  function setMeter(id, lvl) {
    const segs = $(id).children, n = Math.floor(lvl * SEGS + 0.02), now = performance.now();
    const h = hold[id] || (hold[id] = { i: 0, t: 0 });
    if (n >= h.i) { h.i = n; h.t = now; } else if (now - h.t > 600) { h.i = Math.max(n, h.i - 1); h.t = now - 520; }
    if (lvl === 0) h.i = 0;
    for (let i = 0; i < SEGS; i++) segs[i].classList.toggle('on', i < n || (h.i > 0 && i === h.i - 1));
  }
  {
    const m = $('.meters'), sc = document.createElement('div');
    sc.className = 'scale'; sc.setAttribute('aria-hidden', 'true');
    [0, -6, -12, -24].forEach((db) => { const s = document.createElement('span'); s.textContent = db; s.style.bottom = `calc(${((db + 42) / 42) * 100}% - 6px)`; sc.appendChild(s); });
    m.appendChild(sc);
  }

  /* Audio engine: two synced elements, switched by gain */
  let ctx, anL, anR, merger, current = {}, side = 'mix', els = {}, gains = {}, nodes = [];
  let playing = false, progress = 0, monitorVisible = true, everPlayed = false;
  function ensureCtx() {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const split = ctx.createChannelSplitter(2);
    merger = ctx.createGain();
    anL = ctx.createAnalyser(); anR = ctx.createAnalyser(); anL.fftSize = anR.fftSize = 1024;
    merger.connect(split); split.connect(anL, 0); split.connect(anR, 1);
    merger.connect(ctx.destination);
  }
  function makeEl(file) { const a = new Audio(); a.crossOrigin = 'anonymous'; a.preload = 'none'; a.src = BASE + file; return a; }
  function teardown() {
    Object.values(els).forEach((a) => { a.pause(); a.removeAttribute('src'); a.load(); });
    nodes.forEach((n) => { try { n.disconnect(); } catch (_) { /* already disconnected */ } });
    els = {}; gains = {}; nodes = [];
  }
  function load(t, autoplay) {
    teardown();
    current = t;
    if (!t.pre && side === 'pre') side = 'mix';
    els.mix = makeEl(t.mix);
    if (t.pre) els.pre = makeEl(t.pre);
    els.mix.addEventListener('ended', stop);
    els.mix.addEventListener('timeupdate', listened);
    els.mix.addEventListener('loadedmetadata', updateTime);
    $('#monTitle').textContent = `${t.artist} – ${t.title}`;
    $('#monSub').innerHTML = t.sub || (t.pre ? T.example(t.genre) : T.onlyMix(t.genre));
    $('#dockTitle').innerHTML = `${t.artist} <span>– ${t.title}</span>`;
    $$('.ab button[data-side="pre"]').forEach((b) => { b.disabled = !t.pre; });
    $$('.track').forEach((li) => li.classList.toggle('is-current', li.dataset.k === t.k));
    setSide(side);
    progress = 0; drawWave(); updateTime();
    if (autoplay) play();
  }
  function wire() {
    ensureCtx();
    for (const [k, a] of Object.entries(els)) {
      if (gains[k]) continue;
      const src = ctx.createMediaElementSource(a), g = ctx.createGain();
      g.gain.value = k === side ? 1 : 0;
      src.connect(g); g.connect(merger); gains[k] = g; nodes.push(src, g);
    }
  }
  function setLoading(on) { ['#playBtn', '#dockPlay'].forEach((id) => { const b = $(id); b.classList.toggle('loading', on); b.setAttribute('aria-busy', on); }); }
  function ready(a) {
    if (a.readyState >= 3) return Promise.resolve();
    return new Promise((res, rej) => { a.addEventListener('canplay', res, { once: true }); a.addEventListener('error', rej, { once: true }); a.preload = 'auto'; a.load(); });
  }
  async function play() {
    wire(); if (ctx.state === 'suspended') await ctx.resume();
    const target = progress * PEAKS[current.k].dur, tk = current.k;
    setLoading(true);
    try {
      await Promise.all(Object.values(els).map(ready));
      if (tk !== current.k) return;
      Object.values(els).forEach((a) => { a.currentTime = target; });
      await Promise.all(Object.values(els).map((a) => a.play()));
      playing = true;
      track('portfolio_play');
      if (side === 'pre') track('ab_compare');
    } catch (e) { console.warn('[Player]', e); Object.values(els).forEach((a) => a.pause()); playing = false; }
    finally { setLoading(false); }
    syncUI(); if (playing) loop();
  }
  // GA4 (only sends after statistics consent): one event per track and type per page view, so resuming
  // or flipping A/B repeatedly doesn't inflate the counts. ab_compare = the visitor listened to "before".
  // track_position is the song's place in the visible list (1 = top), to judge the portfolio order.
  const sent = new Set();
  function track(name, extra) {
    const id = `${name}:${current.k}:${(extra && extra.percent) || ''}`;
    // Before consent, gtag() only queues into dataLayer and GA4 drops the event, so don't mark it as sent.
    if (!window.fdslAnalytics || sent.has(id) || typeof window.gtag !== 'function') return;
    sent.add(id);
    const rows = Array.from($$('.track'), (li) => li.dataset.k);
    window.gtag('event', name, Object.assign({
      track: `${current.artist} - ${current.title}`,
      track_position: rows.indexOf(current.k) + 1,
    }, extra));
  }
  // portfolio_progress: how much of a song was actually heard (25/50/90 %), counted from real playback
  // time so seeking ahead doesn't count. timeupdate keeps firing in background tabs, unlike rAF.
  const heard = {};
  let lastT = null;
  function listened() {
    const a = els.mix, k = current.k;
    if (!playing || !a || !a.duration) { lastT = null; return; }
    const dt = lastT === null ? 0 : a.currentTime - lastT;
    lastT = a.currentTime;
    if (dt <= 0 || dt > 1.5) return; // a seek or a jump back
    heard[k] = (heard[k] || 0) + dt;
    const frac = heard[k] / a.duration;
    [25, 50, 90].forEach((p) => { if (frac >= p / 100) track('portfolio_progress', { percent: p }); });
  }
  function pause() { Object.values(els).forEach((a) => a.pause()); playing = false; syncUI(); }
  function stop() { pause(); Object.values(els).forEach((a) => { a.currentTime = 0; }); progress = 0; drawWave(); updateTime(); }
  function togglePlay() { if (playing) pause(); else play(); }
  function setSide(s) {
    if (s === 'pre' && !current.pre) return;
    side = s;
    if (s === 'pre' && playing) track('ab_compare');
    if (ctx) for (const [k, g] of Object.entries(gains)) { g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setTargetAtTime(k === s ? 1 : 0, ctx.currentTime, 0.008); }
    $$('.ab button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.side === s));
    $('#lblPre').classList.toggle('active', s === 'pre'); $('#lblMix').classList.toggle('active', s === 'mix');
    drawWave();
  }
  function seek(frac) {
    const d = els.mix.duration || PEAKS[current.k].dur;
    if (els.mix.readyState > 0) Object.values(els).forEach((a) => { a.currentTime = frac * d; });
    progress = frac; drawWave(); updateTime();
  }
  let dockHover = null;
  function updateTime() {
    const d = (els.mix && els.mix.duration) || PEAKS[current.k].dur;
    const c = els.mix && els.mix.readyState > 0 ? els.mix.currentTime : progress * d;
    $('#time').textContent = `${fmt(c)} / ${fmt(d)}`;
    if (dockHover == null) $('#dockTime').textContent = `${fmt(c)} / ${fmt(d)}`;
    $('#waveWrap').setAttribute('aria-valuenow', Math.round(d ? (c / d) * 100 : 0));
  }
  const PLAY = '<path d="M5 3l12 7-12 7z"/>', PAUSE = '<path d="M5 3h4v14H5zM11 3h4v14h-4z"/>';
  function syncUI() {
    $$('#playBtn svg, #dockPlay svg').forEach((s) => { s.innerHTML = playing ? PAUSE : PLAY; });
    ['#playBtn', '#dockPlay'].forEach((id) => $(id).setAttribute('aria-label', playing ? T.pause : T.play));
    $$('.track').forEach((li) => li.classList.toggle('is-playing', playing && li.dataset.k === current.k));
    if (playing) everPlayed = true;
    updateDock();
  }
  const buf = new Float32Array(1024);
  function level(an) {
    an.getFloatTimeDomainData(buf);
    let p = 0; for (let i = 0; i < buf.length; i++) { const v = Math.abs(buf[i]); if (v > p) p = v; }
    const db = 20 * Math.log10(p || 1e-6);
    return Math.max(0, Math.min(1, (db + 42) / 42));
  }
  function loop() {
    if (!playing) { setMeter('#meterL', 0); setMeter('#meterR', 0); return; }
    const m = els.mix;
    if (els.pre && Math.abs(els.pre.currentTime - m.currentTime) > 0.045) els.pre.currentTime = m.currentTime;
    progress = m.duration ? m.currentTime / m.duration : 0;
    drawWave(); updateTime();
    setMeter('#meterL', level(anL)); setMeter('#meterR', level(anR));
    requestAnimationFrame(loop);
  }

  /* Mirrored waveform */
  const cv = $('#wave'), cx = cv.getContext('2d');
  const css = (n) => getComputedStyle(document.body).getPropertyValue(n).trim();
  const ACC = () => css('--acc'), ACCDIM = () => css('--acc-dim');
  let reveal = reduced ? 1 : 0, hoverFrac = null;
  function drawWave() {
    const dpr = window.devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight;
    if (cv.width !== w * dpr || cv.height !== h * dpr) { cv.width = w * dpr; cv.height = h * dpr; }
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, w, h);
    const P = PEAKS[current.k]; if (!P) return;
    const n = P.mix.length, pad = 12, mid = h / 2, room = mid - 26, bw = (w - pad * 2) / n, gap = bw > 4 ? 1.5 : 1;
    const playX = pad + progress * (w - pad * 2), limit = pad + reveal * (w - pad * 2);
    for (let i = 0; i < n; i++) {
      const x = pad + i * bw; if (x > limit) break;
      const played = x < playX;
      if (P.pre) {
        const hp = Math.max(1.5, P.pre[i] * room);
        cx.fillStyle = side === 'pre' ? (played ? '#ECEAE4' : '#7D848D') : (played ? '#59606A' : '#3C424A');
        cx.fillRect(x, mid - 3 - hp, Math.max(1, bw - gap), hp);
      }
      const hm = Math.max(1.5, P.mix[i] * room);
      cx.fillStyle = side === 'mix' ? (played ? ACC() : '#9AA1AA') : (played ? ACCDIM() : '#3C424A');
      cx.fillRect(x, mid + 3, Math.max(1, bw - gap), hm);
    }
    if (!P.pre) { cx.fillStyle = '#8C949E'; cx.font = '13px system-ui, sans-serif'; cx.fillText(T.noRaw, pad, mid - 14); }
    cx.fillStyle = '#3A4048'; cx.fillRect(pad, mid - 0.5, w - pad * 2, 1);
    if (progress > 0) { cx.fillStyle = '#ECEAE4'; cx.fillRect(playX - 1, 6, 2, h - 12); }
    if (hoverFrac !== null) {
      const hx = pad + hoverFrac * (w - pad * 2);
      cx.fillStyle = 'rgba(236,234,228,.45)'; cx.fillRect(hx, 6, 1, h - 12);
      const label = fmt(hoverFrac * P.dur); cx.font = '600 12px system-ui, sans-serif';
      const tw = cx.measureText(label).width + 10, lx = Math.min(Math.max(hx - tw / 2, 4), w - tw - 4);
      cx.fillStyle = '#ECEAE4'; cx.fillRect(lx, h / 2 - 9, tw, 18); cx.fillStyle = '#16181B'; cx.fillText(label, lx + 5, h / 2 + 4);
    }
    drawDock();
  }
  const ww = $('#waveWrap');
  const waveFrac = (e) => { const r = cv.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left - 12) / (r.width - 24))); };
  ww.addEventListener('pointerdown', (e) => { ww.setPointerCapture(e.pointerId); seek(waveFrac(e)); });
  ww.addEventListener('pointermove', (e) => {
    if (ww.hasPointerCapture(e.pointerId)) { seek(waveFrac(e)); return; }
    if (e.pointerType !== 'mouse') return;
    hoverFrac = waveFrac(e); if (!playing) drawWave();
  });
  ww.addEventListener('pointerleave', () => { hoverFrac = null; if (!playing) drawWave(); });
  ww.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const d = els.mix.duration || PEAKS[current.k].dur, c = progress * d;
    seek(Math.max(0, Math.min(1, (c + (e.key === 'ArrowRight' ? 5 : -5)) / d)));
  });
  window.addEventListener('resize', drawWave);

  /* Dock scrub: mini waveform of the active version */
  const dock = $('#dock'), dcv = $('#dockCv'), dcx = dcv.getContext('2d'), dw = $('#dockWave');
  function drawDock() {
    if (!dock.classList.contains('show')) return;
    const dpr = window.devicePixelRatio || 1, w = dcv.clientWidth, h = dcv.clientHeight; if (!w) return;
    if (dcv.width !== w * dpr || dcv.height !== h * dpr) { dcv.width = w * dpr; dcv.height = h * dpr; }
    dcx.setTransform(dpr, 0, 0, dpr, 0, 0); dcx.clearRect(0, 0, w, h);
    const P = PEAKS[current.k]; if (!P) return;
    const arr = side === 'pre' && P.pre ? P.pre : P.mix, n = arr.length, bw = w / n, gap = bw > 3 ? 1 : 0.5, mid = h / 2;
    const playX = progress * w, hx = dockHover == null ? null : dockHover * w;
    for (let i = 0; i < n; i++) {
      const x = i * bw, hh = Math.max(1.5, arr[i] * (h - 4));
      const played = x < playX, hovered = hx != null && x < hx && x >= playX;
      dcx.fillStyle = played ? (side === 'mix' ? ACC() : '#ECEAE4') : hovered ? '#7D848D' : '#4A515A';
      dcx.fillRect(x, mid - hh / 2, Math.max(1, bw - gap), hh);
    }
    dcx.fillStyle = '#ECEAE4'; dcx.fillRect(Math.max(0, playX - 1), 0, 2, h);
    const d = (els.mix && els.mix.duration) || P.dur;
    dw.setAttribute('aria-valuenow', Math.round(progress * 100));
    dw.setAttribute('aria-valuetext', `${fmt(progress * d)} ${T.of} ${fmt(d)}`);
  }
  const dockFrac = (e) => { const r = dcv.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); };
  const dur = () => (els.mix && els.mix.duration) || PEAKS[current.k].dur;
  dw.addEventListener('pointerdown', (e) => { dw.setPointerCapture(e.pointerId); seek(dockFrac(e)); });
  dw.addEventListener('pointermove', (e) => {
    if (dw.hasPointerCapture(e.pointerId)) { seek(dockFrac(e)); return; }
    if (e.pointerType !== 'mouse') return;
    dockHover = dockFrac(e);
    $('#dockTime').textContent = `${fmt(dockHover * dur())} / ${fmt(dur())}`;
    if (!playing) drawDock();
  });
  dw.addEventListener('pointerleave', () => { dockHover = null; updateTime(); if (!playing) drawDock(); });
  dw.addEventListener('keydown', (e) => {
    const d = dur(), c = progress * d;
    const k = { ArrowRight: 5, ArrowLeft: -5, ArrowUp: 5, ArrowDown: -5, PageUp: 30, PageDown: -30 }[e.key];
    if (k != null) { e.preventDefault(); seek(Math.max(0, Math.min(1, (c + k) / d))); }
    if (e.key === 'Home') { e.preventDefault(); seek(0); }
    if (e.key === 'End') { e.preventDefault(); seek(0.999); }
  });

  /* Controls */
  $('#playBtn').addEventListener('click', togglePlay);
  $('#dockPlay').addEventListener('click', togglePlay);
  $$('.ab button').forEach((b) => b.addEventListener('click', () => setSide(b.dataset.side)));
  document.addEventListener('keydown', (e) => {
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'a' || e.key === 'A') setSide('pre');
    if (e.key === 'b' || e.key === 'B') setSide('mix');
  });

  /* Dock shows while something has played and the monitor is off-screen */
  new IntersectionObserver(([en]) => { monitorVisible = en.isIntersecting; updateDock(); }, { threshold: 0.15 }).observe($('#monitor'));
  function updateDock() { dock.classList.toggle('show', everPlayed && !monitorVisible); drawDock(); }

  /* Init + the one orchestrated moment: the waveform renders in */
  load(TRACKS[0], false);
  if (!reduced) {
    const t0 = performance.now();
    (function grow(t) { reveal = Math.min(1, (t - t0) / 1100); reveal = 1 - Math.pow(1 - reveal, 3); drawWave(); if (reveal < 1) requestAnimationFrame(grow); })(t0);
  }
  if (document.fonts) document.fonts.ready.then(drawWave);
}
