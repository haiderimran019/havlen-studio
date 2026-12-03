import { waUrl, waGeneral } from '../content/brand.js';
import { esc, renderCta, renderPartners } from '../layout.js';

const expect = [
  { title: 'Plain answers', text: 'If something will take longer or cost more, we say so early and in plain words.' },
  { title: 'You approve before it goes live', text: 'Nothing talks to your customers until you have seen it and said yes.' },
  { title: 'Growth, not job cuts', text: 'We take the repeat work off your team so they can spend their time on customers.' },
  { title: 'We stay after launch', text: 'We watch the first weeks closely and keep improving the answers.' },
];

const body = `
  <section class="page-hero">
    <div class="container container-narrow">
      <h1 class="h1">Two partners, no call centre.</h1>
      <p class="page-hero-intro">Havlen is a two-person AI automation studio in Islamabad. We build assistants that take the repeat work off a business \u2014 and we stay the people you talk to.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${renderPartners({ variant: 'about' })}
    </div>
  </section>

  <section class="section section-tint">
    <div class="container">
      <p class="kicker">What to expect</p>
      <h2 class="h2">How we work</h2>
      <div class="expect-grid">
        ${expect.map((e) => `
          <article class="expect">
            <h3 class="expect-title">${esc(e.title)}</h3>
            <p class="expect-text">${esc(e.text)}</p>
          </article>`).join('\n')}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container container-narrow">
      <p class="kicker">Why we started</p>
      <h2 class="h2">It began with a clinic</h2>
      <p class="story">Clinics were missing WhatsApp messages at night and losing patients to whoever replied first. We built an AI receptionist to fix that. It worked, so now we automate the repeat work for businesses across Pakistan.</p>
    </div>
  </section>

  ${renderCta({
    headline: 'Tell us how your business runs.',
    text: "A short WhatsApp chat is enough to start. We'll suggest where an assistant would help first.",
    message: waGeneral,
  })}
`;

export default {
  path: '/about',
  title: 'About | Havlen',
  description: 'Havlen is a two-partner AI automation studio in Islamabad. The people you talk to are the people who build it.',
  active: 'about',
  body,
};
