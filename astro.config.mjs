import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site, hosted on Cloudflare Pages.
// trailingSlash 'always' keeps the same URL shape as the current WordPress site
// (e.g. /our-approach/), so existing Google rankings carry over.
export default defineConfig({
  site: 'https://www.askdrolsen.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/form-test') && !page.includes('/concepts/') && !page.includes('/lp/') && !page.includes('/thank-you'),
    }),
  ],
});
