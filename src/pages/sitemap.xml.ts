import type { APIRoute } from 'astro';
import { COMPANY_CONFIG } from '../data/config';
import { ARTICLES_DATA } from '../data/articles';
import { PRODUCTS_DATA } from '../data/products';

export const GET: APIRoute = () => {
  const base = COMPANY_CONFIG.domain.replace(/\/$/, '');
  const lastmod = '2026-12-23';

  const entries: Array<{ path: string; priority: string }> = [
    { path: '/', priority: '1.0' },
    { path: '/produk', priority: '0.9' },
    { path: '/layanan', priority: '0.9' },
    { path: '/tentang-kami', priority: '0.7' },
    { path: '/artikel', priority: '0.8' },
    { path: '/kontak', priority: '0.9' },
    { path: '/kebijakan-privasi', priority: '0.4' },
    ...PRODUCTS_DATA.map((p) => ({ path: `/produk/${p.id}`, priority: '0.7' })),
    ...ARTICLES_DATA.map((a) => ({ path: `/artikel/${a.slug}`, priority: '0.7' })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    ({ path, priority }) =>
      `  <url><loc>${base}${path}</loc><lastmod>${lastmod}</lastmod><priority>${priority}</priority></url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};

