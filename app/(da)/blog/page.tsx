import React from 'react';
import type { Metadata } from 'next';
import { getBlogPosts } from '@/lib/blog';
import BlogNavbar from '@/components/blog/BlogNavbar';
import BlogFooter from '@/components/blog/BlogFooter';
import BlogPostsFilter from '@/components/blog/BlogPostsFilter';
import TestMixCTA from '@/components/blog/TestMixCTA';
import { TestMixModalProvider } from '@/components/blog/TestMixModalContext';

export const metadata: Metadata = {
  title: 'Blog & Audio Guides | Rock & Metal Produktion',
  description:
    'Lær at tracke, indspille og klargøre dine rock- og metal-sange til mix. Professionelle tips, mikrofonteknikker og studieviden fra FD Sound Labs.',
  alternates: {
    canonical: 'https://frederikdinesen.com/blog',
    languages: {
      da: 'https://frederikdinesen.com/blog',
      en: 'https://frederikdinesen.com/en/blog',
      'x-default': 'https://frederikdinesen.com/en/blog',
    },
  },
  openGraph: {
    title: 'Blog & Audio Guides | Rock & Metal Produktion | FD Sound Labs',
    description:
      'Lær at tracke, indspille og klargøre dine rock- og metal-sange til mix. Professionelle tips fra FD Sound Labs.',
    url: 'https://frederikdinesen.com/blog',
    type: 'website',
    images: [{ url: 'https://frederikdinesen.com/assets/og-image.jpg', width: 1200, height: 630 }],
  },
};

export default function BlogIndexPage() {
  const posts = getBlogPosts('da');

  return (
    <TestMixModalProvider lang="da">
      <BlogNavbar lang="da" />

      <main className="page">
        <div className="wrap">
          <header className="page-hero">
            <h1>Rock &amp; metal produktion: guider, tips og teknikker</h1>
            <p className="lead">
              Praktiske råd om DIY-indspilning, gain staging og klargøring af multitracks, så jeres produktion står stærkt, når den skal mixes og udgives.
            </p>
          </header>

          <BlogPostsFilter posts={posts} lang="da" />

          <TestMixCTA lang="da" />
        </div>
      </main>

      <BlogFooter lang="da" />
    </TestMixModalProvider>
  );
}
