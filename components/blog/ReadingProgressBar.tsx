'use client';

import React, { useEffect, useRef } from 'react';

/** Thin amber line at the top of the page showing how far the reader has scrolled. */
export default function ReadingProgressBar() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.width = `${total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0}%`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return <div className="reading-bar" ref={bar} aria-hidden="true" />;
}
