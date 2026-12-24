// Checks the pages in src/ for mistakes a visitor would notice.
//   npm run check          links, anchors, images, sitemap and page details
//   npm run check:links    the same, then opens every outside link (needs internet)
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const SITE = 'https://havlen-studio.vercel.app';
const problems = [];
const note = (page, message) => problems.push(`${page}: ${message}`);
const all = (text, pattern) => [...text.matchAll(pattern)].map(m => m[1].replaceAll('&amp;', '&'));

const files = readdirSync('src', { recursive: true }).filter(f => f.endsWith('.html'));
const pages = new Map(files.map(f => {
  const route = '/' + relative('.', f).replaceAll('\\', '/').replace(/\.html$/, '').replace(/^index$/, '');
  return [route, readFileSync(join('src', f), 'utf8')];
}));
const hasId = (html, id) => all(html, /\sid="([^"]+)"/g).includes(id);
const built = ['/gradient-ascii.js', '/gradient-ascii.css']; // made by build.mjs
const outside = new Map();
const seen = { title: new Map(), description: new Map() };

for (const [route, html] of pages) {
  const refs = [
    ...all(html, /\s(?:href|src|data-src)="([^"]+)"/g),
    ...all(html, /url\((\/[^)"']+)\)/g),
  ];
  for (const ref of refs) {
    if (/^(mailto|tel|data):/.test(ref) || ref.startsWith('/_vercel/')) continue;
    const url = new URL(ref, SITE + route);
    if (url.origin !== SITE) { outside.set(url.href, route); continue; }
    const target = pages.get(url.pathname);
    if (!target && !built.includes(url.pathname) && !existsSync(join('src', url.pathname))) note(route, `broken link ${ref}`);
    else if (target && url.hash && !hasId(target, url.hash.slice(1))) note(route, `no such section ${ref}`);
  }

  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    for (const name of ['alt', 'width', 'height']) if (!new RegExp(`\\s${name}=`).test(tag)) note(route, `image has no ${name}: ${tag.slice(0, 70)}`);
  }

  if (route === '/404') continue;
  const canonical = all(html, /rel="canonical" href="([^"]+)"/g)[0];
  if (canonical !== SITE + route) note(route, `canonical link is ${canonical}`);
  const details = { title: all(html, /<title>([^<]+)/g)[0], description: all(html, /name="description" content="([^"]+)"/g)[0] };
  for (const [name, value] of Object.entries(details)) {
    if (!value) note(route, `no ${name}`);
    else if (seen[name].has(value)) note(route, `same ${name} as ${seen[name].get(value)}`);
    else seen[name].set(value, route);
  }
}

const listed = all(readFileSync('src/sitemap.xml', 'utf8'), /<loc>([^<]+)/g);
for (const route of pages.keys()) if (route !== '/404' && !listed.includes(SITE + route)) note(route, 'missing from sitemap.xml');
for (const url of listed) if (!pages.has(new URL(url).pathname)) note('sitemap.xml', `lists a page that does not exist: ${url}`);

if (process.argv.includes('--links')) {
  const open = async ([url, route]) => {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
      await res.body?.cancel();
      if (new URL(res.url).hostname === 'vercel.com' && !url.startsWith('https://vercel.com')) note(route, `needs a Vercel login: ${url}`);
      else if (res.status === 999) console.log(`not checked, LinkedIn blocks scripts: ${url}`);
      else if (!res.ok) note(route, `answered ${res.status}: ${url}`);
    } catch (error) { note(route, `did not answer (${error.name}): ${url}`); }
  };
  // The font hosts are only named to connect early. They have no home page to open.
  await Promise.all([...outside].filter(([url]) => new URL(url).pathname !== '/' || !/\bfonts\./.test(url)).map(open));
}

for (const problem of problems) console.error(problem);
console.log(problems.length ? `${problems.length} problem(s) in ${pages.size} pages` : `${pages.size} pages checked, no problems`);
process.exitCode = problems.length ? 1 : 0;
