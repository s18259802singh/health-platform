// Runs after `vite build` (see the "build" script in package.json).
//
// The site is a single-page React app, so every address is served the same
// dist/index.html and the page title is only changed by JavaScript. Search
// engines that do not run JavaScript, and link previews on WhatsApp or
// LinkedIn, would see the home page's title on every page.
//
// This writes one copy of index.html per public page (dist/near-me.html,
// dist/camps.html, ...) with that page's own title, description, canonical
// link and sharing tags. vercel.json serves each copy at its address; the
// React app then loads exactly as before.

import { readFileSync, writeFileSync } from 'node:fs';
import { PAGE_META } from '../src/lib/pageMeta.js';
import { SITE_URL, SITE_NAME } from '../src/lib/siteConfig.js';

const dist = new URL('../dist/', import.meta.url);
const template = readFileSync(new URL('index.html', dist), 'utf8');

const escapeHtml = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;')
  .replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Replace one thing in the HTML, and stop the build if it is not there -
// a silent miss would ship a page with the wrong title.
const swap = (html, pattern, replacement, label) => {
  if (!pattern.test(html)) throw new Error(`prerender-meta: could not find ${label} in dist/index.html`);
  return html.replace(pattern, replacement);
};

const contentOf = (attr, key) =>
  new RegExp(`(<meta[^>]*${attr}="${key}"[^>]*content=")[^"]*(")`);

let count = 0;
for (const [route, { title, description }] of Object.entries(PAGE_META)) {
  const fullTitle = escapeHtml(`${title} · ${SITE_NAME}`);
  const desc = escapeHtml(description);
  const url = escapeHtml(`${SITE_URL}${route}`);

  let html = template;
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${fullTitle}</title>`, '<title>');
  html = swap(html, contentOf('name', 'description'), `$1${desc}$2`, 'meta description');
  html = swap(html, /(<link[^>]*rel="canonical"[^>]*href=")[^"]*(")/, `$1${url}$2`, 'canonical link');
  html = swap(html, contentOf('property', 'og:title'), `$1${fullTitle}$2`, 'og:title');
  html = swap(html, contentOf('property', 'og:description'), `$1${desc}$2`, 'og:description');
  html = swap(html, contentOf('property', 'og:url'), `$1${url}$2`, 'og:url');
  html = swap(html, contentOf('name', 'twitter:title'), `$1${fullTitle}$2`, 'twitter:title');
  html = swap(html, contentOf('name', 'twitter:description'), `$1${desc}$2`, 'twitter:description');

  writeFileSync(new URL(`${route.slice(1)}.html`, dist), html);
  count += 1;
}

console.log(`prerender-meta: wrote ${count} pages with their own title and description`);
