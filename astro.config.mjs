import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import typographie from './integrations/typographie.mjs';

export default defineConfig({
  site: 'https://outilpedia.com',
  integrations: [
    sitemap({
      // Les pages en noindex ne doivent pas figurer dans le sitemap
      filter: (page) => !page.includes('/mentions-legales') && !page.includes('/404'),
    }),
    typographie(),
  ],
});
