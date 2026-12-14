import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllBlogSlugs, getBlogPostBySlug } from '@/lib/blog';
import { buildArticleGraph, documentTitle, ogImageFor } from '@/lib/blogSchema';
import BlogNavbar from '@/components/blog/BlogNavbar';
import BlogFooter from '@/components/blog/BlogFooter';
import TestMixCTA from '@/components/blog/TestMixCTA';
import ReadingProgressBar from '@/components/blog/ReadingProgressBar';
import TableOfContents from '@/components/blog/TableOfContents';
import AudioCompare from '@/components/blog/AudioCompare';
import ArticleBody from '@/components/blog/ArticleBody';
import { TestMixModalProvider } from '@/components/blog/TestMixModalContext';

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Only the articles in content/blog exist; unknown slugs return a real 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = getAllBlogSlugs('en');
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug, 'en');

  if (!post) {
    return {
      title: 'Article Not Found',
    };
  }

  const daSlug = post.alternateSlug || slug;

  return {
    title: { absolute: documentTitle(post) },
    description: post.description,
    authors: [{ name: post.author }],
    alternates: {
      canonical: `https://frederikdinesen.com/en/blog/${slug}`,
      languages: {
        da: `https://frederikdinesen.com/blog/${daSlug}`,
        en: `https://frederikdinesen.com/en/blog/${slug}`,
        'x-default': `https://frederikdinesen.com/en/blog/${slug}`,
      },
    },
    openGraph: {
      title: `${post.title} | FD Sound Labs`,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
      locale: 'en_GB',
      siteName: 'FD Sound Labs',
      authors: [post.author],
      url: `https://frederikdinesen.com/en/blog/${slug}`,
      images: [
        {
          url: post.coverImage || ogImageFor('en'),
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug, 'en');

  if (!post) {
    notFound();
  }

  // Schema.org structured data: article + breadcrumb + FAQ in one @graph
  const articleGraph = buildArticleGraph(post, 'en');

  return (
    <TestMixModalProvider lang="en">
      <ReadingProgressBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleGraph) }} />

      <BlogNavbar lang="en" currentSlug={post.slug} alternateSlug={post.alternateSlug} />

      <main className="page">
        <div className="wrap">
          <nav aria-label="Breadcrumb">
            <ol className="crumbs">
              <li><Link href="/en">Home</Link></li>
              <li><Link href="/en/blog">Blog</Link></li>
              <li><Link href={`/en/blog?pillar=${encodeURIComponent(post.pillar)}`}>{post.pillar}</Link></li>
            </ol>
          </nav>

          <article className="article">
            <header className="post-head">
              <h1>{post.title}</h1>
              <p className="lead">{post.description}</p>
              <div className="meta">
                <span>By {post.author}</span>
                <time dateTime={post.date}>{post.date}</time>
                <span>{post.readingTime}</span>
              </div>
            </header>

            {post.toc && post.toc.length > 0 && <TableOfContents toc={post.toc} lang="en" />}

            {post.audioCompare && <AudioCompare data={post.audioCompare} lang="en" />}

            <ArticleBody html={post.contentHtml} lang="en" />

            {post.faq.length > 0 && (
              <section className="post-faq" aria-labelledby="post-faq-h">
                <h2 id="post-faq-h">Questions and answers</h2>
                <div className="faq-list">
                  {post.faq.map((item, idx) => (
                    <details key={idx}>
                      <summary>{item.question}<span className="pm" /></summary>
                      <p>{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <TestMixCTA lang="en" />
          </article>
        </div>
      </main>

      <BlogFooter lang="en" />
    </TestMixModalProvider>
  );
}
