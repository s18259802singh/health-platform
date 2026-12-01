// Sets the browser tab title, meta description, canonical link and social
// sharing tags for the current page. Search engines read these when they
// render the page, so every public page gets its own title and description.
//
//   usePageMeta('Find blood donors', 'Search willing blood donors by group and town.');
//   usePageMeta('My profile', '', { noindex: true });   // private pages

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const SITE_NAME = 'LifeLink';
export const SITE_URL = 'https://health-platform-iota-six.vercel.app';
const DEFAULT_TITLE = 'LifeLink — Health Emergency & Blood Donor Platform';
const DEFAULT_DESCRIPTION =
  'LifeLink connects blood donors, patients, hospitals and blood banks — blood stock search, donor search, emergency QR profiles, blood requests and doctor appointments.';

// Finds a <meta>/<link> tag by selector, creating it if the page has none.
const ensureTag = (selector, create) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  return el;
};

const setMeta = (attr, key, content) => {
  const el = ensureTag(`meta[${attr}="${key}"]`, () => {
    const m = document.createElement('meta');
    m.setAttribute(attr, key);
    return m;
  });
  el.setAttribute('content', content);
};

export default function usePageMeta(title, description, { noindex = false } = {}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} · ${SITE_NAME}` : DEFAULT_TITLE;
    const desc = description || DEFAULT_DESCRIPTION;
    const url = `${SITE_URL}${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}`;

    document.title = fullTitle;
    setMeta('name', 'description', desc);
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', url);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', desc);

    const canonical = ensureTag('link[rel="canonical"]', () => {
      const l = document.createElement('link');
      l.setAttribute('rel', 'canonical');
      return l;
    });
    canonical.setAttribute('href', url);
  }, [title, description, noindex, pathname]);
}
