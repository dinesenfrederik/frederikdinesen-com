'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { BlogPostMeta } from '@/lib/blog';

interface BlogPostsFilterProps {
  posts: BlogPostMeta[];
  lang: 'da' | 'en';
}

const CANONICAL_PILLARS: Record<'da' | 'en', string[]> = {
  da: [
    'DIY Indspilning & Tracking',
    'Mixing & Audio-tips',
    'Musikudgivelse & Business',
  ],
  en: [
    'DIY Recording & Tracking',
    'Mixing & Audio Tips',
    'Music Release & Business',
  ],
};

function normalizePillar(value: string): string {
  return value.trim().toLowerCase();
}

/** Interactive topic filter bar with live counts and filtered article grid. */
export default function BlogPostsFilter({ posts, lang }: BlogPostsFilterProps) {
  const isDa = lang === 'da';
  const blogBasePath = isDa ? '/blog' : '/en/blog';

  const categories = useMemo(() => {
    const ordered: string[] = [...CANONICAL_PILLARS[lang]];
    const seen = new Set(ordered.map(normalizePillar));

    for (const post of posts) {
      const normalized = normalizePillar(post.pillar);
      if (normalized && !seen.has(normalized)) {
        seen.add(normalized);
        ordered.push(post.pillar.trim());
      }
    }

    return ordered.map((label) => {
      const normalized = normalizePillar(label);
      const count = posts.filter((p) => normalizePillar(p.pillar) === normalized).length;
      return { label, normalized, count };
    });
  }, [posts, lang]);

  const [selectedPillar, setSelectedPillar] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramPillar = params.get('pillar') || params.get('tema') || params.get('topic');
    if (!paramPillar) return;

    const normalizedParam = normalizePillar(paramPillar);
    const match = categories.find((cat) => cat.normalized === normalizedParam);
    if (match) {
      setSelectedPillar(match.normalized);
    }
  }, [categories]);

  const selectPillar = (normalizedPillar: string | null, allowToggle = true) => {
    const nextValue =
      allowToggle && normalizedPillar !== null && selectedPillar === normalizedPillar
        ? null
        : normalizedPillar;

    setSelectedPillar(nextValue);

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('tema');
      url.searchParams.delete('topic');
      if (nextValue === null) {
        url.searchParams.delete('pillar');
      } else {
        const matched = categories.find((cat) => cat.normalized === nextValue);
        url.searchParams.set('pillar', matched ? matched.label : nextValue);
      }
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    }
  };

  const filteredPosts = useMemo(() => {
    if (!selectedPillar) return posts;
    return posts.filter((p) => normalizePillar(p.pillar) === selectedPillar);
  }, [posts, selectedPillar]);

  const activeCategory = categories.find((cat) => cat.normalized === selectedPillar);

  return (
    <>
      <div className="topic-filter" role="group" aria-label={isDa ? 'Filtrér artikler efter emne' : 'Filter articles by topic'}>
        <button type="button" onClick={() => selectPillar(null, false)} aria-pressed={selectedPillar === null}>
          {isDa ? 'Alle' : 'All'}<span className="c">{posts.length}</span>
        </button>
        {categories.map((cat) => (
          <button
            key={cat.normalized}
            type="button"
            onClick={() => selectPillar(cat.normalized, true)}
            aria-pressed={selectedPillar === cat.normalized}
          >
            {cat.label}<span className="c">{cat.count}</span>
          </button>
        ))}
      </div>

      {filteredPosts.length > 0 ? (
        <ol className="posts">
          {filteredPosts.map((post) => (
            <li key={post.slug} className="post-row">
              <time dateTime={post.date}>{post.date}</time>
              <div>
                <h2><Link href={`${blogBasePath}/${post.slug}`}>{post.title}</Link></h2>
                <p>{post.description}</p>
              </div>
              <div className="side">
                <button
                  type="button"
                  className="pillar"
                  onClick={() => selectPillar(normalizePillar(post.pillar), false)}
                  title={isDa ? `Vis kun ${post.pillar}` : `Show only ${post.pillar}`}
                >
                  {post.pillar}
                </button>
                <span className="rt">{post.readingTime}</span>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <div className="empty">
          <p>
            {isDa
              ? `Der er endnu ingen artikler under "${activeCategory?.label ?? selectedPillar}".`
              : `No articles under "${activeCategory?.label ?? selectedPillar}" yet.`}
          </p>
          <button type="button" className="btn btn-line" onClick={() => selectPillar(null, false)}>
            {isDa ? 'Vis alle artikler' : 'Show all articles'}
          </button>
        </div>
      )}
    </>
  );
}
