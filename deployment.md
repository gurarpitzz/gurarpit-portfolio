# Deployment Guide: Gurarpit Portfolio

This portfolio builds to a **100% static HTML/CSS/JS/WebP bundle (`out/`)** using Next.js `output: "export"`. It runs cleanly with **zero Node.js server required** on Bluehost Shared Hosting (cPanel Apache) and also deploys directly on Vercel or any static host.

## Option 1: Bluehost cPanel (1-Click Pull — Zero Deploy Button Needed)

Because `gurarpit.in`'s Document Root points directly to `/home1/tstpllmy/public_html/gurarpit-portfolio`, the root `.htaccess` transparently serves the pre-built `out/` bundle at `https://gurarpit.in/`, forces HTTPS, preserves `/.well-known/` for AutoSSL, and blocks web access to `.git` and source files.

1. Open **cPanel → Git™ Version Control → Manage → Pull or Deploy**.
2. Click **Update from Remote**.
3. Open `https://gurarpit.in` — live immediately (no **Deploy HEAD Commit** needed!).

*(Optional)*: In **cPanel → Domains → Manage**, you can also change `gurarpit.in`'s Document Root directly to `/public_html/gurarpit-portfolio/out` and toggle **Force HTTPS Redirect** on — `out/.htaccess` already supports that setup cleanly as well.

## Option 2: Vercel

1. Import `https://github.com/gurarpitzz/gurarpit-portfolio` on [vercel.com/new](https://vercel.com/new).
2. Keep the default Build Command (`npm run build`). Vercel detects the static export automatically.

## Local Preview

```bash
npm run build   # Generates static export in ./out
npm start       # Serves ./out on http://localhost:3000 via scripts/serve-out.mjs
```

For hot-reloading development:

```bash
npm run dev
```
