import { mkdirSync, writeFileSync, copyFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { doc } from './src/layout.js';
import home from './src/pages/home.js';
import { industryPage } from './src/pages/industry.js';
import about from './src/pages/about.js';
import contact from './src/pages/contact.js';
import notfound from './src/pages/notfound.js';
import { industries } from './src/content/industries.js';
import { brand } from './src/content/brand.js';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

// Pages: cleanUrls + trailingSlash:false on Vercel, so flat .html files.
const pages = [
  { file: 'index.html', page: home },
  ...industries.map((i) => ({ file: `industries/${i.slug}.html`, page: industryPage(i) })),
  { file: 'about.html', page: about },
  { file: 'contact.html', page: contact },
  { file: '404.html', page: notfound },
];

for (const { file, page } of pages) {
  const out = join(dist, file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, doc(page));
}

// Static assets.
copyFileSync(join(root, 'src', 'styles.css'), join(dist, 'styles.css'));
copyFileSync(join(root, 'src', 'main.js'), join(dist, 'main.js'));
copyFileSync(join(root, 'src', 'content', 'demo.js'), join(dist, 'demo.js'));
for (const f of ['favicon.svg', 'favicon.png', 'apple-touch-icon.png', 'og.png']) {
  copyFileSync(join(root, 'src', 'assets', f), join(dist, f));
}
mkdirSync(join(dist, 'team'), { recursive: true });
copyFileSync(join(root, 'src', 'assets', 'team', 'haider.webp'), join(dist, 'team', 'haider.webp'));
copyFileSync(join(root, 'src', 'assets', 'team', 'hafi.webp'), join(dist, 'team', 'hafi.webp'));

// Sitemap + robots.
const urls = ['/', ...industries.map((i) => `/industries/${i.slug}`), '/about', '/contact'];
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `  <url><loc>${brand.canonical}${u}</loc></url>`).join('\n') +
  '\n</urlset>\n';
writeFileSync(join(dist, 'sitemap.xml'), sitemap);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${brand.canonical}/sitemap.xml\n`);

console.log(`Built ${pages.length} pages -> ${dist}`);
