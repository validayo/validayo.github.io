import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://validayo.github.io',
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto' },
  // Inline the small page-specific styles and cache the shared stylesheet.
  vite: { build: { assetsInlineLimit: 7500 } },
});
