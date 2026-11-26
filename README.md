# AmaDerrp Site (`amaderrp-site`)

Public website for **AmaDerrp** — digital artist, cozy art streamer, character designer, cryptid journal creator, and host of the **Art Gloop** community (`!honk`).

- **Stack:** Astro 5 (`output: 'static'`, `@astrojs/sitemap`)
- **Hosting:** GitHub (`x1manPsychopath/amaderrp-site`) → Cloudflare Workers (Git-connected, project `amaderrp-site`, live at `https://amaderrp-site.phillips-joshua0108.workers.dev`)
- **Primary config files:**
  - `src/data/site.ts` — identity, standing schedule (`Tue / Thu / Sun · 5–10 PM ET`), commission rulings (`showPrices: false` by default, VGen only), character sheet metadata
  - `src/data/socials.ts` — single typed source of truth for all outbound social & support links
  - `src/styles/tokens.css` — forest & cream base tokens merged with AmaDerrp v3 character accents
  - `src/content/artworks/` — gallery content collection (`draft: true` starter shells excluded from live build until real artwork files are added)

## Local Development

```powershell
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs static site to ./dist
npm run preview  # previews production build
```

See [DEPLOY-KIT.md](./DEPLOY-KIT.md) for Cloudflare Workers deployment status and custom domain cutover for `amaderrp.eu.org` (Human Gate 2).
