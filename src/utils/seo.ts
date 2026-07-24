import type { Thing, WithContext } from 'schema-dts';
import { SITE } from './site';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
}

export function getPageTitle(title?: string): string {
  if (!title) return SITE.title;
  return `${title} — ${SITE.name}`;
}

export function getCanonical(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return new URL(normalized, SITE.url).href;
}

export function buildJsonLd(props: SEOProps): WithContext<Thing> {
  const url = props.canonical ?? SITE.url;

  if (props.type === 'article') {
    return {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: props.title,
      description: props.description,
      datePublished: props.publishedTime,
      dateModified: props.modifiedTime ?? props.publishedTime,
      author: {
        '@type': 'Person',
        name: SITE.author,
        url: SITE.url,
      },
      publisher: {
        '@type': 'Person',
        name: SITE.author,
      },
      url,
      keywords: props.tags?.join(', '),
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    description: props.description ?? SITE.description,
    url: SITE.url,
    author: {
      '@type': 'Person',
      name: SITE.author,
    },
  };
}
