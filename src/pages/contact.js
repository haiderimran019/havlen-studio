import { brand, waUrl, waGeneral } from '../content/brand.js';
import { esc, icon } from '../layout.js';

const businessTypes = [
  'Clinic, lab or pharmacy',
  'Store or e-commerce',
  'Transport or logistics',
  'Factory or textiles',
  'School or academy',
  'Real estate',
  'Something else',
];

const rows = [
  { icon: 'message-circle', label: 'WhatsApp', value: brand.phoneDisplay, href: waUrl(waGeneral) },
  { icon: 'phone', label: 'Phone', value: brand.phoneDisplay, href: `tel:${brand.phoneTel}` },
  { icon: 'mail', label: 'Email', value: brand.email, href: `mailto:${brand.email}` },
  { icon: 'map-pin', label: 'Based in', value: brand.city },
];

const body = `
  <section class="page-hero">
    <div class="container container-narrow">
      <h1 class="h1">The fastest way to reach us is WhatsApp.</h1>
      <p class="page-hero-intro">Send a message and one of us will reply, usually the same day and always within one working day.</p>
      <div class="page-hero-actions">
        <a class="btn btn-primary btn-lg" href="${waUrl(waGeneral)}">${icon('message-circle')}<span>Chat on WhatsApp</span></a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container split">
      <div class="split-copy">
        <div class="contact-rows">
          ${rows.map((r) => `
            <div class="contact-row">
              <span class="contact-row-icon">${icon(r.icon)}</span>
              <div class="contact-row-body">
                <span class="contact-row-label">${r.label}</span>
                ${r.href ? `<a class="contact-row-value" href="${r.href}">${esc(r.value)}</a>` : `<span class="contact-row-value">${esc(r.value)}</span>`}
              </div>
            </div>`).join('\n')}
        </div>
      </div>
      <div class="split-copy">
        <h2 class="h2 h2-sm">Prefer to write it down?</h2>
        <p class="lead">Fill this in and we'll reply on the WhatsApp number you give us.</p>
        <form class="form" data-contact-form action="${brand.formsubmitEndpoint}" method="POST" novalidate>
          <input type="hidden" name="_subject" value="New Havlen enquiry">
          <input type="hidden" name="_template" value="table">
          <input type="hidden" name="_captcha" value="false">
          <input type="text" name="_honey" class="form-honey" tabindex="-1" autocomplete="off" aria-hidden="true">
          <div class="field">
            <label for="cf-name">Name</label>
            <input id="cf-name" name="name" type="text" required autocomplete="name" placeholder="Your name">
          </div>
          <div class="field">
            <label for="cf-whatsapp">WhatsApp number</label>
            <input id="cf-whatsapp" name="whatsapp" type="tel" required inputmode="tel" autocomplete="tel" placeholder="03xx xxxxxxx">
          </div>
          <div class="field">
            <label for="cf-type">Business type</label>
            <select id="cf-type" name="business_type" required>
              <option value="" disabled selected>Choose one</option>
              ${businessTypes.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join('\n')}
            </select>
          </div>
          <div class="field">
            <label for="cf-message">Message</label>
            <textarea id="cf-message" name="message" rows="4" placeholder="Tell us a little about your business"></textarea>
          </div>
          <button class="btn btn-primary btn-block" type="submit">${icon('send')}<span>Send message</span></button>
          <p class="form-status" data-form-status role="status" aria-live="polite"></p>
        </form>
      </div>
    </div>
  </section>
`;

export default {
  path: '/contact',
  title: 'Contact | Havlen',
  description: 'Message Havlen on WhatsApp for a free demo. We reply usually the same day and always within one working day.',
  active: 'contact',
  body,
};
