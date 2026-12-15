import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import typographie from './integrations/typographie.mjs';

export default defineConfig({
  site: 'https://outilpedia.com',
  // Formation n° 3 retirée de la vente le 04/12/2026 : l'ancienne adresse renvoie vers le catalogue.
  redirects: { '/formation-site-affiliation': '/formations/' },
  integrations: [
    sitemap({
      // Les pages en noindex ne doivent pas figurer dans le sitemap
      filter: (page) => !page.includes('/mentions-legales') && !page.includes('/404') && !page.includes('/formation-kdp'),
    }),
    typographie(),
  ],
});
