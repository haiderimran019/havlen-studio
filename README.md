# Havlen Studio

The website of Havlen, a two-person software studio in Pakistan. It shows possible clients what the studio builds and lets them ask for a quote.

**Live site:** [havlen-studio.vercel.app](https://havlen-studio.vercel.app/)

![Home page of the Havlen Studio website](docs/screenshot.webp)

## What you can do

- Read about the services, with starting prices, and the studio's own products.
- Open six project write-ups and filter them by type.
- Send a project request. Links can choose the project type for you, such as `/contact?type=Other`.
- Switch between light and dark mode. The site remembers your choice.

## How it works

- The 13 pages are plain HTML files in `src/`. `style.css` holds the layout and `theme.css` the colours.
- `app.js` runs the menu, filters, contact form and small animations.
- The moving background on the home page is the only React part. It is a WebGL drawing in `src/components/`.
- `build.mjs` copies the pages to `dist/` and bundles the background with esbuild.
- The contact form sends messages by email through FormSubmit.
- `vercel.json` sets the short addresses and the security headers.

## Run it

You need Node.js 20 or newer.

```sh
npm install
npm run build
npx serve dist
```

Then check your changes:

```sh
npm run check
npm run check:links
```

`check` finds broken links, missing sections, images with no description or size, repeated page titles and gaps in the sitemap. `check:links` also opens every outside link, so it needs internet.

A message sent from your own computer reaches the studio's real inbox.

## Limits

- The live demo on the ER Command page points to a private Vercel address in this version, so visitors would be asked to log in. `npm run check:links` reports it. The demo needs a public address before this version goes live.
- The live site is an older build. On 24 December 2026 it did not have the moving background yet.
- LinkedIn blocks scripts, so those links need a check by hand.
- The header and footer are repeated in every page. A menu change means editing all 13 files.

## Licence

There is no licence file, so all rights are reserved. Please ask before you reuse the code or the content.
