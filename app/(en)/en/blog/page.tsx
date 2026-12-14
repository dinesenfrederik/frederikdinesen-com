import React from 'react';
import type { Metadata } from 'next';
import { getBlogPosts } from '@/lib/blog';
import BlogNavbar from '@/components/blog/BlogNavbar';
import BlogFooter from '@/components/blog/BlogFooter';
import BlogPostsFilter from '@/components/blog/BlogPostsFilter';
import TestMixCTA from '@/components/blog/TestMixCTA';
import { TestMixModalProvider } from '@/components/blog/TestMixModalContext';

export const metadata: Metadata = {
  title: 'Blog & Audio Guides | Rock & Metal Production',
  description:
    'Learn how to record and prepare your rock and metal songs for mixing. Professional advice, mic techniques and studio knowledge from FD Sound Labs.',
  alternates: {
    canonical: 'https://frederikdinesen.com/en/blog',
    languages: {
      da: 'https://frederikdinesen.com/blog',
      en: 'https://frederikdinesen.com/en/blog',
      'x-default': 'https://frederikdinesen.com/en/blog',
    },
  },
  openGraph: {
    title: 'Blog & Audio Guides | Rock & Metal Production | FD Sound Labs',
    description:
      'Learn how to track, record, and prepare your heavy rock and metal songs for mixing. Studio tips from FD Sound Labs.',
    url: 'https://frederikdinesen.com/en/blog',
    type: 'website',
    images: [{ url: 'https://frederikdinesen.com/assets/og-image-en.jpg', width: 1200, height: 630 }],
  },
};

export default function BlogIndexPage() {
  const posts = getBlogPosts('en');

  return (
    <TestMixModalProvider lang="en">
      <BlogNavbar lang="en" />

      <main className="page">
        <div className="wrap">
          <header className="page-hero">
            <h1>Rock &amp; metal production: guides, tips and techniques</h1>
            <p className="lead">
              Practical advice on DIY recording, gain staging and preparing multitracks, so your production holds up when it is mixed and released.
            </p>
          </header>

          <BlogPostsFilter posts={posts} lang="en" />

          <TestMixCTA lang="en" />
        </div>
      </main>

      <BlogFooter lang="en" />
    </TestMixModalProvider>
  );
}
