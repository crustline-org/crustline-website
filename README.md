# Crustline website

The public website and documentation for **Crustline**, an open protocol and reference implementation that let game servers be found and joined through many independent hubs.

| | |
| --- | --- |
| Framework | [Astro](https://astro.build) (static output, no client framework) |
| Pages | Home page and documentation |
| Style | Soft light ground with one muted brand blue, plus a dark theme behind the switch in the header |
| Requirements | Node.js 22 or newer |

## Getting started

```sh
npm install
npm run dev       # local server at http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve the built site
```

## Project layout

```text
src/
  assets/        Logo files
  components/    Header, Footer, Globe, NetworkStats
  data/          Navigation (site.ts) and globe points (globe.json)
  layouts/       Base page layout and the documentation layout
  pages/         index.astro and docs/*.md
  styles/        global.css with the design tokens
scripts/
  build-globe-data.py   Rebuilds src/data/globe.json
public/          Favicon
```

## Writing documentation

Each page is a Markdown file in `src/pages/docs/`:

```md
---
layout: ../../layouts/Docs.astro
title: Page title
section: Concepts
description: One sentence shown under the title.
---
```

Add the page to `DOCS_NAV` in `src/data/site.ts` so it appears in the sidebar and in the previous and next links.

## Configuration

Copy `.env.example` to `.env` if you need to change a value.

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Public address of the site, used for canonical links. |
| `PUBLIC_STATS_URL` | Optional. Address of a JSON endpoint that returns `{ "servers": 0, "hubs": 0, "players": 0 }`. |

The live network band on the home page is shown only when `PUBLIC_STATS_URL` is set and the endpoint answers with valid numbers. Without it the band stays hidden, so the site never shows numbers that are not real.

## Deployment

The site is hosted on [bunny.net](https://bunny.net) at `https://crustline.online`. Every push to `main` builds the site and publishes it through `.github/workflows/bunny-sites.yml`. The workflow can also be started by hand from the Actions tab.

One-time setup, done with the [bunny.net CLI](https://bunny.net/docs/cli):

```sh
bunny login
bunny sites create crustline-website --domain crustline.online
bunny sites domains ssl crustline.online
```

`bunny sites create` prints the DNS record to add for the domain. The workflow reads the API key from the `BUNNYNET_API_KEY` repository secret. The key is never stored in the repository.

To roll back to the previous deploy:

```sh
bunny sites deployments publish --previous --site crustline-website
```

## The globe

The home page globe is drawn from `src/data/globe.json`, a lattice of points over land. To rebuild it, download the 110m land file from Natural Earth and run:

```sh
python3 scripts/build-globe-data.py path/to/ne_110m_land.geojson src/data/globe.json
```

The node positions and hub names on the globe are illustrative. Names use the reserved `.example` domain.

## Credits

Land outlines are made with [Natural Earth](https://www.naturalearthdata.com), which is in the public domain.
