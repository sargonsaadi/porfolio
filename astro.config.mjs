import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sargonsaadi.com',
  build: {
    assets: '_assets'
  },
  compressHTML: true,
  vite: {
    build: {
      cssMinify: true
    }
  }
});
