// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://solusi-cctv.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: url => !url.endsWith('/404/') })],
  server: { headers: { 'X-Robots-Tag': 'noindex' } },
  vite: {
    // Cache the 3D engine independently of changes to the camera guide.
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              { name: 'three-core', test: /three\/build\/three\.core\.js$/ },
              { name: 'three-renderer', test: /three\/build\/three\.module\.js$/ },
            ],
          },
        },
      },
    },
    define: {
      'import.meta.env.PREVIEW_BUILD': JSON.stringify(
        process.env.VERCEL_ENV === 'preview'
      ),
    },
  },
});
