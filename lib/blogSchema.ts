import type { BlogPost } from '@/lib/blog';

const BASE = 'https://frederikdinesen.com';

/**
 * Date-only frontmatter ("2026-11-16") as a full ISO 8601 datetime with the Copenhagen offset
 * ("2026-11-16T00:00:00+01:00"); Google recommends a time zone on datePublished/dateModified.
 */
export function isoDateTime(date: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
  const noonUtc = new Date(`${date}T12:00:00Z`);
  const tz = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Copenhagen', timeZoneName: 'longOffset' })
    .formatToParts(noonUtc)
    .find((p) => p.type === 'timeZoneName')?.value; // e.g. "GMT+01:00"
  const offset = tz && tz !== 'GMT' ? tz.replace('GMT', '') : '+00:00';
  return `${date}T00:00:00${offset}`;
}

export function ogImageFor(lang: 'da' | 'en'): string {
  return lang === 'da' ? `${BASE}/assets/og-image.jpg` : `${BASE}/assets/og-image-en.jpg`;
}

export function articleUrl(slug: string, lang: 'da' | 'en'): string {
  return lang === 'da' ? `${BASE}/blog/${slug}` : `${BASE}/en/blog/${slug}`;
}

/**
 * One JSON-LD @graph per article: the article, its FAQ and its breadcrumb trail.
 * Author and publisher point to the same entities (#frederik, #studio) that the
 * homepages define, so search engines and AI answer engines connect the content
 * to FD Sound Labs and Frederik Dinesen.
 */
export function buildArticleGraph(post: BlogPost, lang: 'da' | 'en') {
  const url = articleUrl(post.slug, lang);
  const homeUrl = lang === 'da' ? `${BASE}/` : `${BASE}/en`;
  const blogUrl = lang === 'da' ? `${BASE}/blog` : `${BASE}/en/blog`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: post.title,
      description: post.description,
      image: { '@type': 'ImageObject', url: post.coverImage || ogImageFor(lang), width: 1200, height: 630 },
      datePublished: isoDateTime(post.date),
      dateModified: isoDateTime(post.updated || post.date),
      inLanguage: lang === 'da' ? 'da-DK' : 'en',
      wordCount: post.rawContent.trim().split(/\s+/).length,
      articleSection: post.pillar,
      author: {
        '@type': 'Person',
        '@id': `${BASE}/#frederik`,
        name: post.author,
        url: `${BASE}/`,
        jobTitle: 'Mix Engineer & Producer',
      },
      publisher: {
        '@type': 'LocalBusiness',
        '@id': `${BASE}/#studio`,
        name: 'FD Sound Labs',
        url: `${BASE}/`,
        logo: { '@type': 'ImageObject', url: `${BASE}/assets/logo.png`, width: 512, height: 512 },
        // LocalBusiness requires an address for Google's rich results; without it the
        // validator flags every article (Ahrefs Site Audit, Nov.–Dec. 2026). Same as index.html.
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Ceresbyen 10E, st.',
          addressLocality: 'Aarhus C',
          postalCode: '8000',
          addressRegion: 'Region Midtjylland',
          addressCountry: 'DK',
        },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      isPartOf: { '@id': `${BASE}/#website` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: lang === 'da' ? 'Forside' : 'Home', item: homeUrl },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: blogUrl },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ];

  if (post.faq.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: post.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

/**
 * <title> for an article: the short seoTitle if set, otherwise the title. The brand suffix is only
 * added when the result stays within ~65 characters (Bing flags titles over 70; Google truncates ~60).
 */
export function documentTitle(post: Pick<BlogPost, 'title' | 'seoTitle'>): string {
  const base = (post.seoTitle || post.title).trim();
  const withBrand = `${base} | FD Sound Labs`;
  return withBrand.length <= 65 ? withBrand : base;
}
