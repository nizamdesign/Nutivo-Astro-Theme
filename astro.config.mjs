// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import sitemap from '@astrojs/sitemap';
import config from './src/config/config.json' with { type: 'json' };

// SITE_URL can come from the shell or from .env (astro.config does not load .env by itself).
const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

// https://astro.build/config
export default defineConfig({
  // Used for canonical URLs, absolute Open Graph image URLs and the sitemap.
  site: SITE_URL || config.site.base_url,

  output: 'static',

  // Links have no trailing slash (/about-me); keep that working on any host.
  trailingSlash: 'ignore',

  // Keep whitespace exactly as in the original markup: inline-block elements
  // (buttons, marquee items) depend on it.
  compressHTML: false,

  build: {
    // The theme's stylesheets are order-sensitive: keep them as one external /_astro/*.css file.
    inlineStylesheets: 'never',
  },

  vite: {
    build: {
      rollupOptions: {
        // Hex-only file hashes (no "-" or "_"), so asset names stay predictable for
        // tools that recognise Astro sites by their /_astro/<name>.<hash>.css files.
        output: { hashCharacters: 'hex' },
      },
    },
  },

  integrations: [
    sitemap({
      filter: (page) => !/\/(404|unauthorized)\/?$/.test(new URL(page).pathname),
      // Same URLs as the site's links and canonical tags: no trailing slash.
      serialize: (item) => ({ ...item, url: item.url.replace(/(?<!:\/)\/+$/, '') || item.url }),
    }),
  ],
});
