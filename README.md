# LogicLayer Website (React monolith)

Static LogicLayer marketing site shipped as a **Vite + React + React Router** monolith. Markup, CSS, and behavior are preserved 1:1 for easier long-term maintenance.

## Stack

- React 19
- React Router 7
- Vite 6
- Existing `styles.css` (global design system)
- Shared layout: Header / Mobile menu / Footer / WhatsApp / Toast
- Page modules under `src/pages/` are full JSX (1:1 from legacy HTML)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5500/

## Build for production

```bash
npm run build
npm run preview
```

Deploy via **Cloudflare Pages** (Git integration on `main`):

- Build command: `npm run build`
- Output directory: `dist`
- Node version: `20`
- SPA fallback: [`public/_redirects`](public/_redirects) (`/* → /index.html` 200)

Custom domain: `logiclayerhq.com` (and `www`) configured in the Pages project.

## Architecture

```
src/
  App.jsx                 # routes
  main.jsx
  styles.css              # original design system
  layouts/MainLayout.jsx  # shared chrome
  components/             # Header, Footer, AppLink, …
  hooks/useSiteApp.js     # port of legacy script.js
  pages/                  # JSX page modules (home, services, products, …)
public/
  attached_assets/        # images & brand assets
legacy/                   # original HTML/JS snapshot
scripts/
  html-to-jsx.mjs         # optional converter from legacy HTML
  extract-content.mjs     # earlier extract helper (optional)
```
