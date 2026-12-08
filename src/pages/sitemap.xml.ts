import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { AIRPORTS } from '@data/airports';
import { SITE } from '@config/site';

interface SitemapEntry {
  path: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

export async function GET(_context: APIContext) {
  const [guides, clients, knowledge, fix] = await Promise.all([
    getCollection('guides'),
    getCollection('clients'),
    getCollection('knowledge'),
    getCollection('fix'),
  ]);

  const staticPages: SitemapEntry[] = [
    { path: '/', lastmod: SITE.updatedAt, changefreq: 'daily', priority: '1.0' },
    { path: '/jichang-tuijian/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.9' },
    { path: '/rankings/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.9' },
    { path: '/brands/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.9' },
    { path: '/plans/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.9' },
    { path: '/jichang-pingce/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.8' },
    { path: '/jichang-taocan/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.8' },
    { path: '/xuangou-zhinan/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.8' },
    { path: '/clients/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.8' },
    { path: '/knowledge/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.8' },
    { path: '/fix/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.8' },
    { path: '/faq/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.8' },
    { path: '/about/', lastmod: SITE.updatedAt, changefreq: 'monthly', priority: '0.6' },
    { path: '/editorial-policy/', lastmod: SITE.updatedAt, changefreq: 'monthly', priority: '0.6' },
    { path: '/contact/', lastmod: SITE.updatedAt, changefreq: 'monthly', priority: '0.5' },
    { path: '/privacy/', lastmod: SITE.updatedAt, changefreq: 'monthly', priority: '0.4' },
    { path: '/terms/', lastmod: SITE.updatedAt, changefreq: 'monthly', priority: '0.4' },
  ];

  const brandPages: SitemapEntry[] = AIRPORTS.flatMap((b) => [
    { path: `/brands/${b.slug}/`, lastmod: b.updatedAt, changefreq: 'weekly', priority: '0.9' },
    { path: `/reviews/${b.slug}/`, lastmod: b.updatedAt, changefreq: 'weekly', priority: '0.8' },
  ]);

  const articlePages: SitemapEntry[] = [
    ...guides.map((e) => ({
      path: `/guides/${e.id}/`,
      lastmod: e.data.updatedAt,
      changefreq: 'monthly' as const,
      priority: '0.8',
    })),
    ...clients.map((e) => ({
      path: `/clients/${e.id}/`,
      lastmod: e.data.updatedAt,
      changefreq: 'monthly' as const,
      priority: '0.7',
    })),
    ...knowledge.map((e) => ({
      path: `/knowledge/${e.id}/`,
      lastmod: e.data.updatedAt,
      changefreq: 'monthly' as const,
      priority: '0.8',
    })),
    ...fix.map((e) => ({
      path: `/fix/${e.id}/`,
      lastmod: e.data.updatedAt,
      changefreq: 'monthly' as const,
      priority: '0.7',
    })),
  ];

  const allEntries = [...staticPages, ...brandPages, ...articlePages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allEntries
  .map(
    (entry) => `  <url>
    <loc>${new URL(entry.path, SITE.url).toString()}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
