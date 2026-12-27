# Deployment Guide: Gurarpit Portfolio

This portfolio builds to a **100% static HTML/CSS/JS/WebP bundle (`out/`)** using Next.js `output: "export"`. It runs cleanly with **zero Node.js server required** on Bluehost Shared Hosting (cPanel Apache) and also deploys directly on Vercel or any static host.

## Option 1: Bluehost cPanel (Git™ Version Control)

Because the pre-built `out/` folder and `.cpanel.yml` are committed to `main`:

1. **Important**: In **cPanel → Git™ Version Control**, clone the repository **outside `public_html`** to:
   `/home1/tstpllmy/repositories/gurarpit-portfolio`
   *(Cloning inside `/home1/tstpllmy/public_html/` can trigger cPanel's `"The system cannot deploy"` lock and expose `.git` or `.cpanel.yml` to Apache.)*
2. Open **Manage** → **Pull or Deploy** → click **Update from Remote**.
3. Click **Deploy HEAD Commit**.
   - `.cpanel.yml` copies `out/*` and `out/.htaccess` into `/home1/tstpllmy/public_html/` in under a second while preserving `.well-known/` and `cgi-bin/`.
4. For HTTPS (`https://gurarpit.in`), run **cPanel → SSL/TLS Status → Run AutoSSL** once DNS points to Bluehost.

### 1-Line cPanel Terminal Fallback (Immediate Fix)

If you want `https://gurarpit.in` live immediately from the existing clone in `public_html/gurarpit-portfolio`:

```bash
cd /home1/tstpllmy/public_html/gurarpit-portfolio && git pull origin main && rm -rf /home1/tstpllmy/public_html/_next && cp -rf out/. /home1/tstpllmy/public_html/
```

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
