import { brand, waGeneral, waUrl, waFaq, ctaLabel } from '../content/brand.js';
import { faqs } from '../content/faq.js';
import {
  esc,
  icon,
  renderCta,
  renderDashboard,
  renderIndustries,
  renderFaq,
  renderPartners,
} from '../layout.js';

const promises = [
  { title: 'Spend less', text: 'The assistant takes the repeat messages, so your time \u2014 and your team\u2019s \u2014 goes to the work that makes money.' },
  { title: 'See everything', text: 'Every order, payment and conversation on your phone, updated as it happens.' },
];

const caps = [
  { icon: 'message-circle', title: 'Answers customers', text: 'Price, stock and delivery questions, in English or Roman Urdu, day and night.' },
  { icon: 'clipboard-list', title: 'Takes orders', text: 'Name, address and amount captured from the chat, into one place.' },
  { icon: 'wallet', title: 'Chases payments', text: 'Polite reminders on time, matched to the right bill.' },
  { icon: 'circle-check', title: 'Confirms before you send', text: 'Customers confirm COD orders and appointments, so fewer parcels come back.' },
  { icon: 'user-check', title: 'Follows up leads', text: 'Every new lead gets a reply in a minute.' },
  { icon: 'file-text', title: 'Reports to you', text: 'A short evening summary of the day\u2019s orders and payments.' },
];

const steps = [
  { title: 'Talk to us', text: 'A short call. We look at how your business runs today.' },
  { title: 'We set it up', text: 'On your WhatsApp and the tools you already use.' },
  { title: 'You approve, it goes live', text: 'Nothing reaches a customer until you\u2019ve read it and said yes.' },
];

const control = [
  'You approve first \u2014 nothing talks to a customer until you\u2019ve read the replies.',
  'Your number stays yours \u2014 it works on your business number, and you can switch it off.',
  'Every message is recorded \u2014 see what was sent, when, and to whom.',
  'It runs on your machine \u2014 the system and its database sit on hardware you control.',
];

function jsonLd() {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Havlen',
    url: brand.canonical,
    email: brand.email,
    telephone: brand.phoneTel,
    address: { '@type': 'PostalAddress', addressLocality: 'Islamabad', addressCountry: 'PK' },
    founder: [{ '@type': 'Person', name: 'Muhammad Hafi' }, { '@type': 'Person', name: 'Haider Imran' }],
    availableLanguage: ['English', 'Urdu'],
    sameAs: [brand.linkedin.company],
  };
  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return [
    `<script type="application/ld+json">${JSON.stringify(org)}</script>`,
    `<script type="application/ld+json">${JSON.stringify(faqPage)}</script>`,
  ].join('\n');
}

const body = `
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <h1 class="hero-title">Your WhatsApp, <span class="grad">running itself.</span></h1>
        <p class="hero-sub">Havlen drops an AI assistant into your WhatsApp that answers customers, logs orders and chases payments \u2014 and you watch every move live, on your phone.</p>
        <div class="hero-actions">
          <a class="btn btn-primary btn-lg" href="${waUrl(waGeneral)}">${icon('message-circle')}<span>${ctaLabel}</span></a>
          <a class="btn btn-ghost btn-lg" href="/#how-it-works">See how it works${icon('arrow-right')}</a>
        </div>
        <p class="hero-fine">Free demo on your own chats. Nothing goes live until you say yes.</p>
      </div>
      <div class="hero-visual">${renderDashboard()}</div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <p class="kicker">Why Havlen</p>
      <h2 class="h2">Built on two promises</h2>
      <div class="promises">
        ${promises.map((p) => `
          <article class="promise">
            <h3 class="promise-title">${esc(p.title)}</h3>
            <p class="promise-text">${esc(p.text)}</p>
          </article>`).join('\n')}
      </div>
    </div>
  </section>

  <section class="section section-tint">
    <div class="container">
      <p class="kicker">What it handles</p>
      <h2 class="h2">The repeat work, off your plate</h2>
      <div class="caps">
        ${caps.map((c) => `
          <article class="cap">
            <span class="cap-icon">${icon(c.icon)}</span>
            <h3 class="cap-title">${esc(c.title)}</h3>
            <p class="cap-text">${esc(c.text)}</p>
          </article>`).join('\n')}
      </div>
    </div>
  </section>

  <section class="section" id="how-it-works">
    <div class="container">
      <p class="kicker">How it works</p>
      <h2 class="h2">Live in three steps</h2>
      <div class="steps">
        ${steps.map((s, i) => `
          <article class="step">
            <span class="step-num">${i + 1}</span>
            <h3 class="step-title">${esc(s.title)}</h3>
            <p class="step-text">${esc(s.text)}</p>
          </article>`).join('\n')}
      </div>
    </div>
  </section>

  <section class="section section-tint">
    <div class="container container-narrow">
      <p class="kicker">You stay in control</p>
      <h2 class="h2">It answers to you</h2>
      <ul class="checks">
        ${control.map((c) => `<li>${icon('check')}<span>${esc(c)}</span></li>`).join('\n')}
      </ul>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <p class="kicker">The people</p>
      <h2 class="h2">Two partners, one studio</h2>
      ${renderPartners()}
      <p class="more-link"><a class="link-arrow" href="/about">More about us${icon('arrow-right')}</a></p>
    </div>
  </section>

  <section class="section section-tint" id="industries">
    <div class="container">
      <p class="kicker">Who we work with</p>
      <h2 class="h2">Pick your business</h2>
      ${renderIndustries()}
    </div>
  </section>

  <section class="section">
    <div class="container container-narrow">
      <p class="kicker">Questions</p>
      <h2 class="h2">Questions owners ask us</h2>
      ${renderFaq()}
      <p class="faq-cta"><a class="btn btn-primary" href="${waUrl(waFaq)}">${icon('message-circle')}<span>Ask us on WhatsApp</span></a></p>
    </div>
  </section>

  ${renderCta({
    headline: 'Send one message. See it work on your business.',
    text: "Tell us what you sell and we'll show you a free demo on your own chats.",
    message: waGeneral,
    note: `Or call <a class="cta-tel" href="tel:${brand.phoneTel}">${brand.phoneDisplay}</a>`,
  })}
`;

export default {
  path: '/',
  title: 'AI Automation for Businesses in Pakistan | Havlen',
  description: brand.description,
  active: 'home',
  googleVerify: true,
  jsonLd: jsonLd(),
  body,
};
