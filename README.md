# Havlen

Static marketing site for Havlen — "The register that keeps itself."

## Build

No dependencies. Node only:

```sh
node build.mjs
```

Pages are generated from `src/` into `dist/`. Deploy `dist/` (see `vercel.json`).

## Structure

- `src/content/` — brand, industries, FAQ and live-register data (single source of truth)
- `src/pages/` — one module per page template
- `src/layout.js` — shared `<head>`, header, footer and components
- `src/styles.css` — the design system
- `src/main.js` — interactions (register loop, summary typing, steps, nav, contact form)
- `build.mjs` — assembles `dist/`, sitemap and robots

## Editing copy

Most wording lives in `src/content/industries.js`, `src/content/faq.js` and the
page modules under `src/pages/`. Brand details, links and contact information
live in `src/content/brand.js`.
