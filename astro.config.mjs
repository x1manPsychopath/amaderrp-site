import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output deployed via GitHub -> Cloudflare Workers (project amaderrp-site).
// Canonical is the Workers address (https://amaderrp-site.phillips-joshua0108.workers.dev);
// the future custom-domain switch (after EU.org approval for request 20261124005711-arf-64386)
// changes this one line to:
//   site: 'https://amaderrp.eu.org',
// and updates public/robots.txt Sitemap URL to https://amaderrp.eu.org/sitemap-index.xml, then commit and push.
export default defineConfig({
  site: 'https://amaderrp-site.phillips-joshua0108.workers.dev',
  output: 'static',
  integrations: [sitemap()],
});
