// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import { site } from './src/data/site.ts';

export default defineConfig({
  site: site.url,
  output: 'static',
  integrations: [icon(), sitemap()],
  // One page: CSS inside the HTML saves a request on slow connections.
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
