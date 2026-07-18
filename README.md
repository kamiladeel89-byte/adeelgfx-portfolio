# Adeel GFX — Portfolio

Premium dark-themed portfolio for a YouTube thumbnail designer, built with
Next.js (App Router), Tailwind CSS, and Framer Motion. Configured for static
export so it can be hosted on GitHub Pages, Vercel, Netlify, or any static host.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build a static site

```bash
npm run build
```

The static site is generated in the `out/` folder (thanks to `output: "export"`
in `next.config.js`).

## Deploy to GitHub Pages

**Option A — automatic (recommended):** push this repo to GitHub with the
default branch `main`. The included workflow at
`.github/workflows/deploy.yml` builds and deploys `out/` to GitHub Pages
automatically. In your repo settings, set **Pages → Source** to
**GitHub Actions**.

**Option B — manual:** run `npm run build`, then push the contents of `out/`
to your `gh-pages` branch (e.g. with the `gh-pages` npm package).

> If you're deploying to a **project page**
> (`https://<username>.github.io/<repo>/`, not a user/organization page),
> open `next.config.js` and uncomment the `basePath` / `assetPrefix` lines,
> replacing `adeelgfx-portfolio` with your repo name. Otherwise, leave them
> commented out.

## Editing content

Everything text/data-related lives in one file: **`data/portfolio.js`**.
- `portfolioItems` — add a new thumbnail by dropping the image in
  `public/portfolio/` and adding one object here.
- `skills`, `stats`, `services`, `whyChooseMe`, `testimonials`, `contact` —
  edit these arrays/objects directly; the UI updates automatically.

## Notes on the current portfolio images

This build ships with 5 of your thumbnails (the ones that were available as
real files at build time): the Messi vs Ronaldo debate thumbnail, the
"How To Start Trading" finance thumbnail, the "0 View? Do This" education
thumbnail, the "One Clean Shot" hunting/documentary thumbnail, and the
Trump/Xi/Iran news thumbnail. To add the rest of your work (gaming, AI,
business, etc.), drop each image into `public/portfolio/` and add a matching
entry to `portfolioItems` in `data/portfolio.js` — no other code changes
needed.

## Structure

```
app/            Next.js App Router shell (layout, page, global styles, SEO)
components/     All UI sections (Hero, Portfolio, Contact, etc.)
data/           Single source of truth for site content
public/portfolio/  Thumbnail images used in the portfolio grid
```
