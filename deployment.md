# Deployment Guide: Gurarpit Portfolio

This portfolio builds to a **100% static HTML/CSS/JS/WebP bundle (`out/`)** using Next.js `output: "export"`. It runs cleanly with **zero Node.js server required** on Bluehost Shared Hosting (cPanel Apache) and also deploys directly on Vercel or any static host.

## Option 1: Bluehost cPanel (Git™ Version Control)

Because the pre-built `out/` folder and `.cpanel.yml` are committed to `main`:

1. Open **cPanel → Git™ Version Control → Manage** for `gurarpit-portfolio`.
   *(If you see `API request failed: 0 - Unknown Error`, simply refresh the cPanel tab or sign in again first.)*
2. Click the **Pull or Deploy** tab → **Update from Remote**.
3. Click **Deploy HEAD Commit**.
   - `.cpanel.yml` automatically copies the static contents of `out/.` (including `index.html`, `404.html`, `.htaccess`, `_next/`, `media/`, `footer/`, `logos/`, `projects/`, `resume/`, `robots.txt`, `sitemap.xml`, and `manifest.webmanifest`) into `/home1/tstpllmy/public_html/`.
   - It does **not** delete `.well-known/`, `cgi-bin/`, or `gurarpit-portfolio/`.
4. For HTTPS (`https://gurarpit.in`), run **cPanel → SSL/TLS Status → Run AutoSSL** once DNS points to Bluehost.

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
