import { useEffect } from 'react';

interface PageMetaOptions {
  title: string;
  description: string;
  route: string;
}

export function usePageMeta({ title, description, route }: PageMetaOptions) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attr: string, value: string, createAttrs?: Record<string, string>) => {
      let el = document.querySelector(selector);
      if (!el && createAttrs) {
        el = document.createElement('meta');
        Object.entries(createAttrs).forEach(([k, v]) => el!.setAttribute(k, v));
        document.head.appendChild(el);
      }
      if (el) {
        el.setAttribute(attr, value);
      }
    };

    const canonicalUrl = `https://wpmmeter.com${route === '/' ? '/' : route}`;

    setMeta('meta[name="description"]', 'content', description, { name: 'description' });
    setMeta('meta[property="og:title"]', 'content', title, { property: 'og:title' });
    setMeta('meta[property="og:description"]', 'content', description, { property: 'og:description' });
    setMeta('meta[property="og:url"]', 'content', canonicalUrl, { property: 'og:url' });

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, route]);
}
