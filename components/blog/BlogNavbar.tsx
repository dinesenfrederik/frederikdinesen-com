'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTestMixModal } from './TestMixModalContext';
import { initNavAutoHide } from '@/tools/nav-autohide';

interface BlogNavbarProps {
  lang: 'da' | 'en';
  currentSlug?: string;
  alternateSlug?: string;
  /** Override the DA/EN switch targets (pages outside the blog). */
  languageUrls?: { da: string; en: string };
  /** Highlight "Blog" as the active section (default true). */
  blogActive?: boolean;
}

/** Same header as the static homepage (site.css `.nav`), so the whole site reads as one. */
export default function BlogNavbar({ lang, currentSlug, alternateSlug, languageUrls, blogActive = true }: BlogNavbarProps) {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => initNavAutoHide(navRef.current), []);
  const isDa = lang === 'da';
  const { openModal } = useTestMixModal();

  const daUrl = languageUrls?.da ?? (currentSlug ? `/blog/${isDa ? currentSlug : alternateSlug || currentSlug}` : '/blog');
  const enUrl = languageUrls?.en ?? (currentSlug ? `/en/blog/${!isDa ? currentSlug : alternateSlug || currentSlug}` : '/en/blog');
  const home = isDa ? '/' : '/en';

  const links: [string, string][] = isDa
    ? [['/#portfolio', 'Mixes'], ['/#pricing', 'Priser'], ['/#about', 'Om'], ['/#faq', 'FAQ']]
    : [['/en#portfolio', 'Mixes'], ['/en#pricing', 'Pricing'], ['/en#about', 'About'], ['/en#faq', 'FAQ']];
  const blogUrl = isDa ? '/blog' : '/en/blog';
  const cta = isDa ? 'Gratis test-mix' : 'Free test mix';

  const openTestMix = () => {
    openModal('test');
    setOpen(false);
  };

  return (
    <header ref={navRef} className={`nav${open ? ' open' : ''}`}>
      <div className="wrap">
        <a className="wordmark" href={home}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <g stroke="#ECEAE4" strokeWidth="2" strokeLinecap="round"><path d="M5 3v18M12 3v18M19 3v18" /></g>
            <g style={{ fill: 'var(--acc)' }}>
              <rect x="2" y="13" width="6" height="3" rx="1" />
              <rect x="9" y="6" width="6" height="3" rx="1" />
              <rect x="16" y="10" width="6" height="3" rx="1" />
            </g>
          </svg>
          FD Sound Labs
        </a>
        <nav className="nav-links" aria-label={isDa ? 'Hovedmenu' : 'Main menu'}>
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href={blogUrl} aria-current={blogActive ? 'page' : undefined} onClick={() => setOpen(false)}>Blog</a>
          <a className="drawer-only" href={isDa ? enUrl : daUrl} hrefLang={isDa ? 'en' : 'da'}>{isDa ? 'English' : 'Dansk'}</a>
          <a
            className="drawer-only drawer-cta"
            href={isDa ? '/#contact' : '/en#contact'}
            onClick={(e) => { e.preventDefault(); openTestMix(); }}
          >
            {isDa ? 'Få et gratis test-mix' : 'Get a free test mix'}
          </a>
        </nav>
        <div className="lang">
          <a href={daUrl} aria-current={isDa ? 'page' : undefined} hrefLang="da">DA</a> /{' '}
          <a href={enUrl} aria-current={!isDa ? 'page' : undefined} hrefLang="en">EN</a>
        </div>
        <button type="button" className="btn btn-rec" data-service="test" data-cta="header" onClick={openTestMix}>{cta}</button>
        <button
          type="button"
          className="menu-btn"
          aria-label={isDa ? 'Åbn menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M2 5h16M2 10h16M2 15h16" stroke="#ECEAE4" strokeWidth="2" />
          </svg>
        </button>
      </div>
    </header>
  );
}
