import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL || process.env.CF_PAGES_URL || undefined;

export default defineConfig({
  site,
  build: { inlineStylesheets: 'always', format: 'file' },
  trailingSlash: 'never',
  devToolbar: { enabled: false },
});
