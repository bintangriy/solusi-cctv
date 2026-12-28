// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://solusi-cctv.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: url => !url.endsWith('/404/') })],
  server: { headers: { 'X-Robots-Tag': 'noindex' } },
  vite: {
    define: {
      'import.meta.env.PREVIEW_BUILD': JSON.stringify(
        process.env.VERCEL_ENV === 'preview'
      ),
    },
  },
});
