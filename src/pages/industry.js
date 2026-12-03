import { brand, waUrl } from '../content/brand.js';
import { industries } from '../content/industries.js';
import { esc, icon, renderCta, renderBreadcrumbs } from '../layout.js';

export function industryPage(ind) {
  const others = industries.filter((o) => o.slug !== ind.slug);

  const problems = ind.problems
    .map((p) => `
      <article class="problem">
        <h3 class="problem-title">${esc(p.title)}</h3>
        <p class="problem-text">${esc(p.text)}</p>
      </article>`)
    .join('\n');

  const automations = ind.automations
    .map((a) => `
      <article class="automation">
        <span class="automation-icon">${icon('check')}</span>
        <div>
          <h3 class="automation-title">${esc(a.title)}</h3>
          <p class="automation-text">${esc(a.text)}</p>
        </div>
      </article>`)
    .join('\n');

  const example = ind.example
    .map((s, i) => `
      <li class="example-step">
        <span class="example-num">${i + 1}</span>
        <span class="example-text">${esc(s)}</span>
      </li>`)
    .join('\n');

  const otherLinks = others
    .map((o) => `<a class="chip" href="/industries/${o.slug}">${icon(o.icon)}<span>${esc(o.nav)}</span></a>`)
    .join('\n');

  const breadcrumbJson = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${brand.canonical}/` },
      { '@type': 'ListItem', position: 2, name: 'Industries', item: `${brand.canonical}/#industries` },
      { '@type': 'ListItem', position: 3, name: ind.nav },
    ],
  };

  const body = `
  <section class="page-hero">
    <div class="container">
      ${renderBreadcrumbs([
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/#industries' },
        { label: ind.nav },
      ])}
      <h1 class="h1">${esc(ind.headline)}</h1>
      <p class="page-hero-intro">${esc(ind.intro)}</p>
      <div class="page-hero-actions">
        <a class="btn btn-primary btn-lg" href="${waUrl(ind.waMessage)}">${icon('message-circle')}<span>Book a free demo on WhatsApp</span></a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container split-sections">
      <div class="section-head">
        <p class="kicker">The problem</p>
        <h2 class="h2">What gets in the way today</h2>
      </div>
      <div class="problem-list">${problems}</div>
    </div>
  </section>

  <section class="section section-tint">
    <div class="container split-sections">
      <div class="section-head">
        <p class="kicker">The fix</p>
        <h2 class="h2">What we\u2019d set up first</h2>
      </div>
      <div class="automation-list">${automations}</div>
    </div>
  </section>

  <section class="section">
    <div class="container split-sections">
      <div class="section-head">
        <p class="kicker">In action</p>
        <h2 class="h2">How it plays out</h2>
      </div>
      <ol class="example-list">${example}</ol>
    </div>
  </section>

  <section class="section section-tint">
    <div class="container">
      <p class="kicker">More</p>
      <h2 class="h2">Other industries</h2>
      <div class="chips">${otherLinks}</div>
    </div>
  </section>

  ${renderCta({
    headline: 'Want this for your business?',
    text: "Send one message and we'll show you a free demo on your own chats.",
    message: ind.waMessage,
    note: `Or call <a class="cta-tel" href="tel:${brand.phoneTel}">${brand.phoneDisplay}</a>`,
  })}
  `;

  return {
    path: `/industries/${ind.slug}`,
    title: `${ind.seo.title} | Havlen`,
    description: ind.seo.description,
    active: 'industry',
    jsonLd: `<script type="application/ld+json">${JSON.stringify(breadcrumbJson)}</script>`,
    body,
  };
}
