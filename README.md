# Havlen Studio

The website for Havlen Studio, a small software studio. Live at [havlen-studio.vercel.app](https://havlen-studio.vercel.app/).

It covers the studio's services, its products and six project write-ups. The pages are plain HTML, CSS and JavaScript. The animated hero is one small React component, `GradientASCII`, bundled with esbuild.

## Run it

```bash
npm install
npm run build
npx serve dist
```

## Layout

```text
src/*.html          home, services, products, work, about, contact and 404 pages
src/work/           one page per project
src/components/     the React hero
src/style.css       layout and components
src/theme.css       colours and type
build.mjs           copies the pages and bundles the hero into dist/
```

Vercel builds and publishes `main`.
