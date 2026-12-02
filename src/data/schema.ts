// Small helpers for page-level structured data. The practice, Dr. Olsen and
// the website are added to every page by Base.astro (see siteSchema in site.ts).
import type { FaqItem } from '../components/Faq.astro';

const ORIGIN = 'https://www.askdrolsen.com';

export const faqSchema = (items: FaqItem[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

/** crumbs: [['Services', null], ['Shockwave Therapy', '/shockwave-therapy/']] — Home is added first. */
export const breadcrumbSchema = (crumbs: [string, string | null][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'] as [string, string | null], ...crumbs].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    ...(path ? { item: `${ORIGIN}${path}` } : {}),
  })),
});
