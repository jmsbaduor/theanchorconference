// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // TODO: confirm the production domain — drives sitemap and canonical URLs.
  site: 'https://theanchorconference.com',

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [sitemap()],

  // Self-hosted and preloaded by Astro, replacing Webflow's render-blocking
  // WebFont.js loader and its round-trip to fonts.googleapis.com.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Instrument Sans',
      cssVariable: '--font-sans',
      weights: [400, 500, 600, 700],
      styles: ['normal'],
    },
    {
      provider: fontProviders.google(),
      name: 'Instrument Serif',
      cssVariable: '--font-serif',
      weights: [400],
      styles: ['normal', 'italic'],
    },
  ],
});
