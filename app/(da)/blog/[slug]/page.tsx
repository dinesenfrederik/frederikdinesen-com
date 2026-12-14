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
  const slugs = getAllBlogSlugs('da');
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug, 'da');

  if (!post) {
    return {
      title: 'Artikel ikke fundet',
    };
  }

  const enSlug = post.alternateSlug || slug;

  return {
    title: { absolute: documentTitle(post) },
    description: post.description,
    authors: [{ name: post.author }],
    alternates: {
      canonical: `https://frederikdinesen.com/blog/${slug}`,
      languages: {
        da: `https://frederikdinesen.com/blog/${slug}`,
        en: `https://frederikdinesen.com/en/blog/${enSlug}`,
        'x-default': `https://frederikdinesen.com/en/blog/${enSlug}`,
      },
    },
    openGraph: {
      title: `${post.title} | FD Sound Labs`,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
      locale: 'da_DK',
      siteName: 'FD Sound Labs',
      authors: [post.author],
      url: `https://frederikdinesen.com/blog/${slug}`,
      images: [
        {
          url: post.coverImage || ogImageFor('da'),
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
  const post = await getBlogPostBySlug(slug, 'da');

  if (!post) {
    notFound();
  }

  // Schema.org structured data: article + breadcrumb + FAQ in one @graph
  const articleGraph = buildArticleGraph(post, 'da');

  return (
    <TestMixModalProvider lang="da">
      <ReadingProgressBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleGraph) }} />

      <BlogNavbar lang="da" currentSlug={post.slug} alternateSlug={post.alternateSlug} />

      <main className="page">
        <div className="wrap">
          <nav aria-label="Brødkrumme">
            <ol className="crumbs">
              <li><Link href="/">Forside</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href={`/blog?pillar=${encodeURIComponent(post.pillar)}`}>{post.pillar}</Link></li>
            </ol>
          </nav>

          <article className="article">
            <header className="post-head">
              <h1>{post.title}</h1>
              <p className="lead">{post.description}</p>
              <div className="meta">
                <span>Af {post.author}</span>
                <time dateTime={post.date}>{post.date}</time>
                <span>{post.readingTime}</span>
              </div>
            </header>

            {post.toc && post.toc.length > 0 && <TableOfContents toc={post.toc} lang="da" />}

            {post.audioCompare && <AudioCompare data={post.audioCompare} lang="da" />}

            <ArticleBody html={post.contentHtml} lang="da" />

            {post.faq.length > 0 && (
              <section className="post-faq" aria-labelledby="post-faq-h">
                <h2 id="post-faq-h">Spørgsmål og svar</h2>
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

            <TestMixCTA lang="da" />
          </article>
        </div>
      </main>

      <BlogFooter lang="da" />
    </TestMixModalProvider>
  );
}
