import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output deployed via GitHub -> Cloudflare Pages.
// Custom domain note (HUMAN GATE 2):
// amaderrp.eu.org is currently pending EU.org approval (request 20261124005711-arf-64386, DNS on ClouDNS).
// Do NOT switch `site` yet. AFTER the EU.org approval email arrives and `amaderrp.eu.org` is attached
// in Cloudflare Pages -> Custom domains, change `site` below to:
//   site: 'https://amaderrp.eu.org',
// and update public/robots.txt Sitemap URL to https://amaderrp.eu.org/sitemap-index.xml, then commit and push.
export default defineConfig({
  site: 'https://amaderrp-site.pages.dev',
  output: 'static',
  integrations: [sitemap()],
});
