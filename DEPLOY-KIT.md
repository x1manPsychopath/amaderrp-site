# AmaDerrp — Deploy Kit & Go-Live Checklist

This repository is the production Astro 5 static site for **AmaDerrp** (`https://github.com/x1manPsychopath/amaderrp-site.git`).

---

## HUMAN GATE 1 — Cloudflare Pages (SUPERSEDED by the Workers deployment, 2026-11-26)

> **Ruling (Joshua, 2026-11-26) — Option A:** The old Cloudflare Pages Gate 1 is **SUPERSEDED** by the active Cloudflare Workers static-assets deployment.
> - **Deployment target:** Cloudflare Workers (Git-connected to `x1manPsychopath/amaderrp-site`, production branch `main`)
> - **Worker project:** `amaderrp-site`
> - **Live canonical URL:** **https://amaderrp-site.phillips-joshua0108.workers.dev**
> - All 7 routes (`/`, `/about`, `/gallery`, `/commissions`, `/schedule`, `/links`, `/404`) are served directly by this Worker.

---

## HUMAN GATE 2 — Custom Domain (`amaderrp.eu.org`)

> **STOP — WAIT FOR EU.ORG APPROVAL FIRST:**
> `amaderrp.eu.org` is currently pending EU.org approval (**request `20261124005711-arf-64386`**, nameservers on **ClouDNS**).
> Do **not** attach the custom domain or change `site:` in `astro.config.mjs` until the EU.org approval email arrives.

Once the EU.org approval email arrives:

1. In Cloudflare Dashboard → **Workers & Pages** → **`amaderrp-site`** → **Settings** → **Domains & Routes** → click **Add** → **Custom Domain**
2. Enter **`amaderrp.eu.org`** and add it as a Custom Domain ONLY after EU.org approval arrives (completing any DNS/zone requirement Cloudflare prompts for)
3. Wait for Cloudflare Workers to show **`amaderrp.eu.org`** as **Active** (SSL certificate issued)
4. In your local repo (`C:\AI\Projects\amaderrp-site`), open `astro.config.mjs` and change:
   ```js
   site: 'https://amaderrp-site.phillips-joshua0108.workers.dev',
   ```
   to:
   ```js
   site: 'https://amaderrp.eu.org',
   ```
5. Open `public/robots.txt` and update the `Sitemap:` line to:
   ```txt
   Sitemap: https://amaderrp.eu.org/sitemap-index.xml
   ```
6. Commit and push to trigger an automatic Cloudflare Workers rebuild with canonical URLs and sitemap pointing to `https://amaderrp.eu.org`:
   ```powershell
   git add astro.config.mjs public/robots.txt
   git commit -m "Switch canonical site URL to https://amaderrp.eu.org"
   git push
   ```
