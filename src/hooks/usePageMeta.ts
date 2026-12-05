import { useEffect } from 'react';

const SITE = 'https://hamdankhan.dev';

interface PageMeta {
  /** Page title. Omit to use the site's default title from index.html. */
  title?: string;
  /** Meta/social description. Omit to use the default from index.html. */
  description?: string;
  /** Path for canonical and og:url, e.g. "/blog". */
  path: string;
}

const selectors = {
  description: 'meta[name="description"]',
  ogTitle: 'meta[property="og:title"]',
  ogDescription: 'meta[property="og:description"]',
  ogUrl: 'meta[property="og:url"]',
  twitterTitle: 'meta[name="twitter:title"]',
  twitterDescription: 'meta[name="twitter:description"]',
  canonical: 'link[rel="canonical"]',
} as const;

const read = (sel: string, attr: 'content' | 'href') =>
  document.querySelector(sel)?.getAttribute(attr) ?? '';

// Defaults captured once from the static tags in index.html.
const defaults = {
  title: document.title,
  description: read(selectors.description, 'content'),
  socialDescription: read(selectors.ogDescription, 'content'),
};

const set = (sel: string, attr: 'content' | 'href', value: string) =>
  document.querySelector(sel)?.setAttribute(attr, value);

/**
 * Sets the document title, description, canonical URL and Open Graph/Twitter
 * tags for the current page. Google renders JavaScript, so it sees these;
 * social link previews read only the static tags in index.html.
 */
export function usePageMeta({ title, description, path }: PageMeta) {
  useEffect(() => {
    const fullTitle = title ? `${title} | Hamdan Khan` : defaults.title;
    const url = `${SITE}${path}`;
    document.title = fullTitle;
    set(selectors.description, 'content', description ?? defaults.description);
    set(selectors.ogTitle, 'content', fullTitle);
    set(selectors.ogDescription, 'content', description ?? defaults.socialDescription);
    set(selectors.twitterTitle, 'content', fullTitle);
    set(selectors.twitterDescription, 'content', description ?? defaults.socialDescription);
    set(selectors.ogUrl, 'content', url);
    set(selectors.canonical, 'href', url);
  }, [title, description, path]);
}
