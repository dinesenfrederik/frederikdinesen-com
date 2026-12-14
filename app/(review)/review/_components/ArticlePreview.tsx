import React from 'react';
import ArticleBody from '@/components/blog/ArticleBody';

export interface PreviewArticle {
  lang: 'da' | 'en';
  title: string;
  description: string;
  date: string;
  pillar: string;
  faq: { question: string; answer: string }[];
}

/**
 * Same markup, classes and figure renderer as app/(da)/blog/[slug]/page.tsx, so what Frederik reads
 * here is what readers will see, including the interactive figures. Only the test-mix box is a stub.
 */
export default function ArticlePreview({ article, html }: { article: PreviewArticle; html: string }) {
  const da = article.lang === 'da';
  const words = html.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
  return (
    <article className="article">
      <ol className="crumbs">
        <li>{da ? 'Forside' : 'Home'}</li>
        <li>Blog</li>
        <li>{article.pillar}</li>
      </ol>
      <header className="post-head">
        <h1>{article.title}</h1>
        <p className="lead">{article.description}</p>
        <div className="meta">
          <span>{da ? 'Af' : 'By'} Frederik Dinesen</span>
          <time dateTime={article.date}>{article.date}</time>
          <span>{Math.max(1, Math.round(words / 220))} min {da ? 'læsning' : 'read'}</span>
        </div>
      </header>

      <ArticleBody html={html} lang={article.lang} preview />

      {article.faq.length > 0 && (
        <section className="post-faq">
          <h2>{da ? 'Spørgsmål og svar' : 'Questions and answers'}</h2>
          <div className="faq-list">
            {article.faq.map((item, idx) => (
              <details key={idx}>
                <summary>
                  {item.question}
                  <span className="pm" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <div className="ws-cta-stub">{da ? 'Test-mix-boksen vises her automatisk på siden' : 'The test-mix box appears here automatically'}</div>
    </article>
  );
}
