import { defineConfig } from 'astro/config';

// Static site, hosted on Cloudflare Pages.
// trailingSlash 'always' keeps the same URL shape as the current WordPress site
// (e.g. /our-approach/), so existing Google rankings carry over.
export default defineConfig({
  site: 'https://www.askdrolsen.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
