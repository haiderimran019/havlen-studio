import { waUrl, waGeneral } from '../content/brand.js';
import { icon } from '../layout.js';

const body = `
  <section class="page-hero notfound">
    <div class="container container-narrow">
      <h1 class="h1">This page doesn't exist.</h1>
      <p class="page-hero-intro">The link may be old, or the page may have moved. We can still show you what Havlen does.</p>
      <div class="page-hero-actions">
        <a class="btn btn-primary btn-lg" href="${waUrl(waGeneral)}">${icon('message-circle')}<span>Book a free demo on WhatsApp</span></a>
        <a class="btn btn-ghost btn-lg" href="/">${icon('home')}<span>Back to the home page</span></a>
      </div>
    </div>
  </section>
`;

export default {
  path: '/404',
  title: 'Page not found | Havlen',
  description: 'This page does not exist.',
  active: 'notfound',
  body,
};
