// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Site 100 % statique : le dossier dist/ se depose tel quel dans public_html (o2switch).
export default defineConfig({
  site: 'https://www.aflaakinnovations.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
