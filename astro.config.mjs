import { defineConfig } from 'astro/config';

// Set SITE_URL in the build environment once the production address is known.
export default defineConfig({
  site: process.env.SITE_URL ?? 'http://localhost:4321',
  markdown: {
    shikiConfig: { theme: 'github-dark-default' },
  },
});
