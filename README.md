# The Manifesto Tracker

A non-partisan public-accountability dashboard tracking the BJP's 2024 Lok Sabha manifesto ("Sankalp Patra") promises against verified public data, with historical comparisons to past Indian governments since 1947.

## Stack

- **React 18** + **Vite** (fast dev server, optimised build)
- **Tailwind CSS** (utility-first styling)
- **Recharts** (data visualisation)
- **Lucide React** (icons)

## Local Development

```bash
# Install dependencies (one-time)
npm install

# Start dev server at http://localhost:5173
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview
```

The dev server has hot module replacement — edits to `src/App.jsx` reload instantly.

## Deployment

This is a static SPA. Three zero-config options:

### Option 1 — Vercel (recommended, fastest)

```bash
# One-time: install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or push to GitHub and import the repo at [vercel.com/new](https://vercel.com/new). Vercel auto-detects Vite. The included `vercel.json` handles SPA routing.

### Option 2 — Netlify

```bash
npm i -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

Or drag the `dist` folder onto [app.netlify.com/drop](https://app.netlify.com/drop). The included `netlify.toml` handles routing.

### Option 3 — GitHub Pages

```bash
npm run build
# Push the dist folder to a gh-pages branch
npx gh-pages -d dist
```

If deploying to a sub-path (e.g. `username.github.io/manifesto-tracker`), add `base: '/manifesto-tracker/'` to `vite.config.js`.

### Option 4 — Any static host

```bash
npm run build
# Upload the entire dist/ folder to your host
```

Works on Cloudflare Pages, AWS S3 + CloudFront, Firebase Hosting, Surge, Render — anywhere that serves static files.

## Project Structure

```
manifesto-tracker/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx          # The full dashboard (all 7 tabs)
│   ├── main.jsx         # React entry point
│   └── index.css        # Tailwind directives
├── index.html           # HTML shell + SEO meta + font loading
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json          # SPA routing for Vercel
├── netlify.toml         # SPA routing for Netlify
└── .gitignore
```

## What's Inside

Seven navigable tabs:

1. **Overview** — Hero stats, status pie chart, GYAN pillar breakdown, five thematic findings
2. **All Promises** — 22 manifesto promises with search and filter, expandable cards with source links
3. **By Category** — Sector-by-sector deep dive
4. **Historical View** — Manifesto fulfilment 2004-present, multi-lens "best government" toggle, eight defining tenures
5. **Poverty Lens** — 75-year poverty trend, reduction pace by tenure
6. **Vajpayee 1999** — Retroactive falsifiability audit of NDA-I manifesto
7. **Methodology** — Sources, status definitions, limitations

## Data Sources

All claims linked inline. Primary sources include PIB, PMO India, PRS Legislative Research, ministry dashboards, ORF Issue Brief 535 (Karwa, Goyal, Deo 2022), World Bank Poverty and Equity Brief, NITI Aayog HCES, Tendulkar/Rangarajan Committee reports.

## Updating the Data

All promise data lives in `src/App.jsx` in the `promises`, `pmRecords`, `vajpayeePromises`, and `povertyTimeline` arrays. Each entry has an inline source — when adding new data, follow the same pattern and link to a verifiable public source.

## License

This dashboard is built for civic transparency. Code is provided as-is for educational and informational purposes. Source data belongs to its respective publishers (Government of India, World Bank, ORF, etc.).

## Build Stats

- **Bundle size**: ~250KB gzipped (React + Recharts + Tailwind, optimised)
- **Build time**: ~5-10 seconds
- **Dev server start**: ~500ms
