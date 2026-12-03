import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { icons } from './content/icons.js';
import { brand, waGeneral, waUrl, ctaLabel } from './content/brand.js';
import { industries } from './content/industries.js';
import { faqs } from './content/faq.js';
import { demoEvents, demoStart, demoFinal } from './content/demo.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

function readSvgInner(rel) {
  const txt = readFileSync(join(__dirname, rel), 'utf8');
  const m = txt.match(/<svg[^>]*>([\s\S]*?)<\/svg>/);
  return m ? m[1].trim() : '';
}
const logoInner = readSvgInner('assets/logo.svg');
const logoWhiteInner = readSvgInner('assets/logo-white.svg');

export const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function icon(name, cls = '') {
  const inner = icons[name] || '';
  return `<svg class="icon${cls ? ' ' + cls : ''}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${inner}</svg>`;
}

export function logoSvg(white = false) {
  const inner = white ? logoWhiteInner : logoInner;
  return `<svg class="logo-svg" viewBox="72 74 3602 694" role="img" aria-label="Havlen" focusable="false">${inner}</svg>`;
}

function phoneLink() {
  return `<a class="tel" href="tel:${brand.phoneTel}">${icon('phone')}<span>${brand.phoneDisplay}</span></a>`;
}

function waButton(message, extra = '') {
  return `<a class="btn btn-primary${extra ? ' ' + extra : ''}" href="${waUrl(message)}">${icon('message-circle')}<span>${ctaLabel}</span></a>`;
}

// ------------------------------------------------------------------- head
export function renderHead({ path, title, description, jsonLd = '', googleVerify = false }) {
  const url = brand.canonical + path;
  const og = brand.canonical + '/og.png';
  const ld = Array.isArray(jsonLd) ? jsonLd.join('\n') : jsonLd;
  return [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<link rel="canonical" href="${esc(url)}">`,
    googleVerify ? `<meta name="google-site-verification" content="${esc(brand.googleVerification)}">` : '',
    '<meta property="og:site_name" content="Havlen">',
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    '<meta property="og:type" content="website">',
    `<meta property="og:url" content="${esc(url)}">`,
    `<meta property="og:image" content="${esc(og)}">`,
    '<meta property="og:locale" content="en_PK">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${esc(title)}">`,
    `<meta name="twitter:description" content="${esc(description)}">`,
    `<meta name="twitter:image" content="${esc(og)}">`,
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
    '<link rel="icon" href="/favicon.png" sizes="64x64" type="image/png">',
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
    '<link rel="preconnect" href="https://fonts.googleapis.com">',
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    '<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400..700&family=Inter:wght@400..700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">',
    '<link rel="stylesheet" href="/styles.css">',
    ld,
  ]
    .filter(Boolean)
    .join('\n');
}

// ----------------------------------------------------------------- header
export function renderHeader(active) {
  const dropdown = industries
    .map(
      (i) => `
      <a class="dropdown-item" href="/industries/${i.slug}">
        <span class="dropdown-item-name">${esc(i.nav)}</span>
        <span class="dropdown-item-sub">${esc(i.serves)}</span>
      </a>`,
    )
    .join('\n');

  const isIndustry = active === 'industry';
  const links = [
    { href: '/#how-it-works', label: 'How it works', key: 'how' },
    { href: '/about', label: 'About', key: 'about' },
    { href: '/contact', label: 'Contact', key: 'contact' },
  ]
    .map((l) => {
      const cur = l.key === active ? ' aria-current="page"' : '';
      return `<a class="nav-link" href="${l.href}"${cur}>${l.label}</a>`;
    })
    .join('\n');

  const mobileIndustryLinks = industries
    .map((i) => `<a class="mobile-sub-link" href="/industries/${i.slug}">${esc(i.nav)}</a>`)
    .join('\n');

  return `
  <header class="site-header" data-header>
    <div class="container header-inner">
      <a class="brand" href="/" aria-label="Havlen — home"><span class="brand-logo">${logoSvg(false)}</span></a>
      <nav class="nav" aria-label="Main">
        <div class="nav-item has-dropdown" data-dropdown>
          <button class="nav-link nav-dropdown-toggle" type="button" aria-expanded="false" aria-haspopup="true" data-dropdown-toggle${isIndustry ? ' aria-current="page"' : ''}>
            <span>Industries</span>${icon('chevron-down', 'nav-caret')}
          </button>
          <div class="dropdown" data-dropdown-menu>${dropdown}</div>
        </div>
        ${links}
      </nav>
      <div class="header-actions">
        <span class="header-phone">${phoneLink()}</span>
        <a class="btn btn-primary btn-header" href="${waUrl(waGeneral)}">${icon('message-circle')}<span>Free demo</span></a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" data-nav-toggle>
          ${icon('menu', 'nav-toggle-open')}${icon('x', 'nav-toggle-close')}<span class="sr-only">Menu</span>
        </button>
      </div>
    </div>
    <div class="mobile-menu" id="mobile-menu" data-mobile-menu hidden>
      <nav class="mobile-nav" aria-label="Mobile">
        <a class="mobile-link" href="/#how-it-works">How it works</a>
        <p class="mobile-heading">Industries</p>
        <div class="mobile-sub">${mobileIndustryLinks}</div>
        <a class="mobile-link" href="/about">About</a>
        <a class="mobile-link" href="/contact">Contact</a>
      </nav>
      <div class="mobile-menu-actions">
        <a class="btn btn-primary btn-block" href="${waUrl(waGeneral)}">${icon('message-circle')}<span>Book a free demo on WhatsApp</span></a>
        <span class="mobile-menu-phone">${phoneLink()}</span>
      </div>
    </div>
  </header>`;
}

// ----------------------------------------------------------------- footer
export function renderFooter() {
  const industryLinks = industries
    .map((i) => `<a href="/industries/${i.slug}">${esc(i.nav)}</a>`)
    .join('\n');
  return `
  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <span class="footer-logo">${logoSvg(true)}</span>
        <p class="footer-tagline">AI automation for businesses in Pakistan, built by Muhammad Hafi and Haider Imran in Islamabad.</p>
      </div>
      <div class="footer-col">
        <h2 class="footer-heading">Industries</h2>
        <div class="footer-links">${industryLinks}</div>
      </div>
      <div class="footer-col">
        <h2 class="footer-heading">Company</h2>
        <div class="footer-links">
          <a href="/#how-it-works">How it works</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </div>
      </div>
      <div class="footer-col">
        <h2 class="footer-heading">Contact</h2>
        <div class="footer-contact">
          <a class="tel" href="${waUrl(waGeneral)}">${icon('message-circle')}<span>WhatsApp</span></a>
          <a class="tel" href="tel:${brand.phoneTel}">${icon('phone')}<span>${brand.phoneDisplay}</span></a>
          <a class="tel" href="mailto:${brand.email}">${icon('mail')}<span>${brand.email}</span></a>
          <span class="tel">${icon('map-pin')}<span>${brand.city}</span></span>
        </div>
      </div>
    </div>
    <div class="container footer-bottom"><span>© 2026 Havlen, Islamabad, Pakistan</span></div>
  </footer>`;
}

// ------------------------------------------------------------ shared pieces
export function renderCta({ headline, text, message, note }) {
  return `
  <section class="cta">
    <div class="container cta-inner">
      <h2 class="cta-title">${esc(headline)}</h2>
      <p class="cta-text">${esc(text)}</p>
      <div class="cta-actions">
        <a class="btn btn-inverse" href="${waUrl(message)}">${icon('message-circle')}<span>Book a free demo on WhatsApp</span></a>
        ${note ? `<span class="cta-or">${note}</span>` : ''}
      </div>
    </div>
  </section>`;
}

export function renderBreadcrumbs(items) {
  const parts = items
    .map((it) => `<li>${it.href ? `<a href="${it.href}">${esc(it.label)}</a>` : `<span aria-current="page">${esc(it.label)}</span>`}</li>`)
    .join('');
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${parts}</ol></nav>`;
}

// Mission-control dashboard (home hero). Static fallback; main.js loops it.
const fmt = (n) => (n == null ? '\u2014' : Number(n).toLocaleString('en-US'));
const DASH_CHIP = { ok: 'is-ok', warn: 'is-warn', muted: 'is-muted' };

function dashTime(add) {
  const t = 12 * 60 + 41 + add;
  const h = Math.floor(t / 60) % 24;
  const m = t % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function renderDashboard() {
  let cum = 0;
  const times = demoEvents.map((e) => (cum += e.minutes));
  const last = demoEvents.slice(-4);
  const si = demoEvents.length - last.length;
  const rows = last
    .map(
      (e, i) => `
    <div class="dash-row">
      <span class="dash-time">${dashTime(times[si + i])}</span>
      <span class="dash-entry">${esc(e.entry)}</span>
      <span class="dash-amount">${fmt(e.amount)}</span>
      <span class="dash-chip ${DASH_CHIP[e.type] || 'is-muted'}">${esc(e.status)}</span>
    </div>`,
    )
    .join('\n');

  const latest = demoEvents[demoEvents.length - 1];
  const msg = `
    <div class="bubble bubble-customer"><span class="bubble-name">${esc(latest.name)}</span>${esc(latest.msg)}</div>
    <div class="bubble bubble-assistant">${esc(latest.reply)}</div>`;

  return `
  <div class="dashboard" data-demo aria-label="A live example of the Havlen dashboard with sample data">
    <div class="dash-top">
      <span class="dash-brand"><span class="mark">H</span> Havlen</span>
      <span class="dash-store">Clothing store \u00b7 Lahore</span>
      <span class="dash-live"><span class="dot"></span> Live</span>
      <span class="dash-clock" data-dash-clock>${dashTime(times[times.length - 1])}</span>
    </div>
    <div class="dash-msg" data-dash-msg>${msg}</div>
    <div class="dash-metrics">
      <div class="dash-metric"><span class="dash-value" data-dash-orders>${fmt(demoFinal.orders)}</span><span class="dash-label">Orders</span></div>
      <div class="dash-metric"><span class="dash-value" data-dash-received>${fmt(demoFinal.received)}</span><span class="dash-label">Received \u00b7 Rs</span></div>
      <div class="dash-metric is-warn"><span class="dash-value" data-dash-pending>${fmt(demoFinal.pending)}</span><span class="dash-label">Pending \u00b7 Rs</span></div>
    </div>
    <div class="dash-feed-head">Live activity</div>
    <div class="dash-feed" data-dash-feed>${rows}</div>
    <p class="dash-note">A live example with sample data. Amounts in rupees.</p>
  </div>`;
}

export function renderIndustries() {
  const cards = industries
    .map(
      (i) => `
      <a class="industry" href="/industries/${i.slug}">
        <span class="industry-icon">${icon(i.icon)}</span>
        <span class="industry-body">
          <span class="industry-name">${esc(i.nav)}</span>
          <span class="industry-line">${esc(i.line)}</span>
        </span>
        <span class="industry-arrow">${icon('arrow-right')}</span>
      </a>`,
    )
    .join('\n');
  return `<div class="industries">${cards}</div>`;
}

export function renderFaq() {
  const items = faqs
    .map(
      (f, idx) => `
      <details class="faq-item"${idx === 0 ? ' open' : ''}>
        <summary>${esc(f.q)}${icon('chevron-down', 'faq-caret')}</summary>
        <div class="faq-answer"><p>${esc(f.a)}</p></div>
      </details>`,
    )
    .join('\n');
  return `<div class="faq-list">${items}</div>`;
}

export function renderPartners({ variant = 'home' } = {}) {
  const about = variant === 'about';
  const people = [
    {
      img: '/team/haider.webp',
      name: 'Haider Imran',
      role: 'Partner · Clients & AI',
      line: about
        ? 'Learns how a client\u2019s business runs and shapes what the assistant says and does. He is the first call and stays the contact after launch.'
        : 'Your first call. Learns how your business runs and shapes what the assistant says and does.',
      linkedin: brand.linkedin.haider,
    },
    {
      img: '/team/hafi.webp',
      name: 'Muhammad Hafi',
      role: 'Partner · Engineering',
      line: about
        ? 'Builds the assistants, the WhatsApp connection and the dashboard, and keeps them running.'
        : 'Builds the assistant, the WhatsApp connection and the dashboard, and keeps them running.',
      linkedin: brand.linkedin.hafi,
    },
  ];
  const cards = people
    .map(
      (p) => `
      <article class="person">
        <div class="person-photo"><img src="${p.img}" alt="${esc(p.name)}" width="440" height="550" loading="lazy"></div>
        <div class="person-body">
          <h3 class="person-name">${esc(p.name)}</h3>
          <p class="person-role">${esc(p.role)}</p>
          <p class="person-line">${esc(p.line)}</p>
          <a class="person-linkedin" href="${p.linkedin}" target="_blank" rel="noopener">${icon('arrow-up-right')}<span>LinkedIn</span></a>
        </div>
      </article>`,
    )
    .join('\n');
  return `<div class="people">${cards}</div>`;
}

// ------------------------------------------------------------ full document
export function doc({ path, title, description, active, jsonLd, googleVerify, body }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${renderHead({ path, title, description, jsonLd, googleVerify })}
</head>
<body data-page="${active.replace('industry:', '')}">
<a class="skip-link" href="#main">Skip to content</a>
${renderHeader(active)}
<main id="main" tabindex="-1">
${body}
</main>
${renderFooter()}
<a class="wa-bar" href="${waUrl(waGeneral)}">${icon('message-circle')}<span>Book a free demo on WhatsApp</span></a>
<script type="module" src="/main.js"></script>
</body>
</html>`;
}
