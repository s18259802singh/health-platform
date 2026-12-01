// Builds public/sitemap.xml from the site's main pages plus every published
// blog article, guide and donor story.
//
//   npm run sitemap
//
// Run it after publishing or deleting articles, guides or stories, then
// commit the updated public/sitemap.xml. It reads the live API, so the
// backend must be running (set API_URL to use a different one).

import { writeFileSync } from 'node:fs';

const SITE = 'https://health-platform-iota-six.vercel.app';
const API = process.env.API_URL || 'https://health-platform-brqp.onrender.com/api';

// Public pages, with how often they change and how important they are.
const PAGES = [
  ['/', 'daily', '1.0'],
  ['/availability', 'daily', '0.9'],
  ['/near-me', 'weekly', '0.8'],
  ['/camps', 'daily', '0.8'],
  ['/blogs', 'weekly', '0.7'],
  ['/guides', 'monthly', '0.7'],
  ['/stories', 'monthly', '0.6'],
  ['/leaderboard', 'weekly', '0.5'],
  ['/register', 'yearly', '0.6'],
  ['/login', 'yearly', '0.3'],
  ['/about', 'yearly', '0.4'],
  ['/privacy', 'yearly', '0.3'],
];

const get = async (path) => {
  const res = await fetch(`${API}${path}`);
  if (!res.ok) throw new Error(`${path} returned ${res.status}`);
  return res.json();
};

const day = (d) => (d ? String(d).slice(0, 10) : new Date().toISOString().slice(0, 10));

const entry = (loc, changefreq, priority, lastmod) => [
  '  <url>',
  `    <loc>${SITE}${loc}</loc>`,
  lastmod ? `    <lastmod>${lastmod}</lastmod>` : null,
  `    <changefreq>${changefreq}</changefreq>`,
  `    <priority>${priority}</priority>`,
  '  </url>',
].filter(Boolean).join('\n');

const [blogs, guides, stories] = await Promise.all([get('/blogs'), get('/guides'), get('/stories')]);

const urls = [
  ...PAGES.map(([loc, f, p]) => entry(loc, f, p)),
  ...blogs.map((b) => entry(`/blogs/${b._id}`, 'monthly', '0.6', day(b.updatedAt || b.createdAt))),
  ...guides.categories.flatMap((c) => c.items)
    .map((g) => entry(`/guides/${g._id}`, 'monthly', '0.6', day(g.updatedAt || g.createdAt))),
  ...stories.map((s) => entry(`/stories/${s._id}`, 'yearly', '0.4', day(s.updatedAt || s.createdAt))),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;

writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml);
console.log(`sitemap.xml written with ${urls.length} URLs`);
