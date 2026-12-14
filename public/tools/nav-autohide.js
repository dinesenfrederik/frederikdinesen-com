// Sticky header that slides away while scrolling down and comes back as soon as the visitor
// scrolls up, so the menu is always one flick away without covering the content.
// Shared by the static pages (site.js, terms.js) and the Next.js navbar (BlogNavbar.tsx).

const SHOW_ZONE = 120; // always visible this close to the top of the page
const DELTA = 6; // ignore tiny scroll jitter (trackpads, iOS bounce)

/** Wire up auto-hide on a `.nav` element. Returns a cleanup function. */
export function initNavAutoHide(nav) {
  if (!nav) return () => {};
  let lastY = window.scrollY;
  let ticking = false;

  const update = () => {
    ticking = false;
    const y = window.scrollY;
    if (Math.abs(y - lastY) < DELTA) return;
    const goingDown = y > lastY;
    lastY = y;
    // Never hide an open mobile menu or while focus is inside the header (keyboard users).
    const keep = y < SHOW_ZONE || nav.classList.contains('open') || nav.contains(document.activeElement);
    nav.classList.toggle('nav-hidden', goingDown && !keep);
  };

  const onScroll = () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  };
  const onFocus = () => nav.classList.remove('nav-hidden');

  window.addEventListener('scroll', onScroll, { passive: true });
  nav.addEventListener('focusin', onFocus);
  return () => {
    window.removeEventListener('scroll', onScroll);
    nav.removeEventListener('focusin', onFocus);
  };
}
