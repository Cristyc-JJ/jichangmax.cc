import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articleSchema = z.object({
  title: z.string(),
  seoTitle: z.string(),
  description: z.string(),
  answerFirst: z.string(),
  category: z.string(),
  tags: z.array(z.string()).default([]),
  updatedAt: z.string().default('2026-12-08'),
  readingTime: z.string().default('5 分钟'),
  featured: z.boolean().default(false),
  order: z.number().default(99),
  relatedLinks: z
    .array(
      z.object({
        label: z.string(),
        href: z.string(),
      })
    )
    .default([]),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: articleSchema,
});

const clients = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/clients' }),
  schema: articleSchema,
});

const knowledge = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/knowledge' }),
  schema: articleSchema,
});

const fix = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/fix' }),
  schema: articleSchema,
});

export const collections = {
  guides,
  clients,
  knowledge,
  fix,
};
