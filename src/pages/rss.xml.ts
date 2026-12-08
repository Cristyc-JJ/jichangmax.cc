import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '@config/site';

export async function GET(context: APIContext) {
  const [guides, clients, knowledge, fix] = await Promise.all([
    getCollection('guides'),
    getCollection('clients'),
    getCollection('knowledge'),
    getCollection('fix'),
  ]);

  const items = [
    ...guides.map((e) => ({
      title: e.data.title,
      description: e.data.description,
      link: `/guides/${e.id}/`,
      pubDate: new Date(e.data.updatedAt),
    })),
    ...clients.map((e) => ({
      title: e.data.title,
      description: e.data.description,
      link: `/clients/${e.id}/`,
      pubDate: new Date(e.data.updatedAt),
    })),
    ...knowledge.map((e) => ({
      title: e.data.title,
      description: e.data.description,
      link: `/knowledge/${e.id}/`,
      pubDate: new Date(e.data.updatedAt),
    })),
    ...fix.map((e) => ({
      title: e.data.title,
      description: e.data.description,
      link: `/fix/${e.id}/`,
      pubDate: new Date(e.data.updatedAt),
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: `${SITE.nameCn}｜${SITE.nameEn} - 机场推荐决策控制台`,
    description: SITE.defaultDescription,
    site: context.site || SITE.url,
    items,
  });
}
