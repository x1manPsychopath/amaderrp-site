# AmaDerrp — Deploy Kit & Go-Live Checklist

This repository is the production Astro 5 static site for **AmaDerrp** (`https://github.com/x1manPsychopath/amaderrp-site.git`).

---

## HUMAN GATE 1 — Cloudflare Pages (Joshua, his own PC browser, ~5 min)

Execute these clicks in order:

1. Sign in at **https://dash.cloudflare.com**
2. In the left sidebar, click **Workers & Pages**
3. Click **Create** → select the **Pages** tab → under *Import an existing Git repository*, click **Connect to Git** (or **Get started**)
4. Select the GitHub account/repo: **`x1manPsychopath/amaderrp-site`** → click **Begin setup**
5. Set the build configuration:
   - **Project name:** `amaderrp-site`
   - **Production branch:** `main`
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
6. Click **Save and Deploy**
7. Wait ~1 minute for the build to complete, then open **https://amaderrp-site.pages.dev** and confirm all 7 routes load (`/`, `/about`, `/gallery`, `/commissions`, `/schedule`, `/links`, `/404`).
8. In Cloudflare Pages → **`amaderrp-site`** → **Settings** → **Build** (or **Builds & deployments**):
   - Confirm **Production branch** is set to `main` and automatic deployments on every push are enabled.

---

## HUMAN GATE 2 — Custom Domain (`amaderrp.eu.org`)

> **STOP — WAIT FOR EU.ORG APPROVAL FIRST:**
> `amaderrp.eu.org` is currently pending EU.org approval (**request `20261124005711-arf-64386`**, nameservers on **ClouDNS**).
> Do **not** attach the custom domain or change `site:` in `astro.config.mjs` until the EU.org approval email arrives.

Once the EU.org approval email arrives:

1. In **Cloudflare Pages** → **`amaderrp-site`** → **Custom domains** → click **Set up a custom domain**
2. Enter **`amaderrp.eu.org`** → click **Continue**
3. Follow the exact DNS record instruction Cloudflare displays (add the `CNAME` record in **ClouDNS** pointing `amaderrp.eu.org` to `amaderrp-site.pages.dev`) and click **Activate domain**
4. Wait for Cloudflare Pages to show **`amaderrp.eu.org`** as **Active** (SSL certificate issued)
5. In your local repo (`C:\AI\Projects\amaderrp-site`), open `astro.config.mjs` and change:
   ```js
   site: 'https://amaderrp-site.pages.dev',
   ```
   to:
   ```js
   site: 'https://amaderrp.eu.org',
   ```
6. Open `public/robots.txt` and update the `Sitemap:` line to:
   ```txt
   Sitemap: https://amaderrp.eu.org/sitemap-index.xml
   ```
7. Commit and push to trigger an automatic Cloudflare Pages rebuild with canonical URLs and sitemap pointing to `https://amaderrp.eu.org`:
   ```powershell
   git add astro.config.mjs public/robots.txt
   git commit -m "Switch canonical site URL to https://amaderrp.eu.org"
   git push
   ```
