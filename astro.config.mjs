// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import demos from './integrations/demos.mjs';
import { site } from './src/data/site.ts';

export default defineConfig({
  site: site.url,
  output: 'static',
  // The toolbar covers buttons at the bottom of the demo stores.
  devToolbar: { enabled: false },
  integrations: [icon(), sitemap({ filter: (page) => !page.includes('/demo/') }), demos()],
  // One page: CSS inside the HTML saves a request on slow connections.
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
