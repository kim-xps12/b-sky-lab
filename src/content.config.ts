import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({
    base: './src/content/blog',
    pattern: '**/*.md',
    // 既存の公開URLではファイル名の大文字と小文字を区別する．
    generateId: ({ entry }) => entry,
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    firstposted: z.coerce.date().optional(),
    lastupdate: z.coerce.date().optional(),
    categories: z.array(z.string()),
    tags: z.array(z.string()),
  }),
});

const portfolio = defineCollection({
  loader: glob({ base: './src/content/portfolio', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    titleEn: z.string(),
    description: z.string(),
    descriptionEn: z.string(),
    category: z.enum(['robot', 'board', 'gadget', 'software']),
    thumbnail: z.string(),
    cover: z.object({ src: z.string(), alt: z.string() }).optional(),
    highlights: z.record(z.string(), z.string()).optional(),
    // 一覧とトップのカード用．省略した項目は詳細ページの値を使う．
    card: z.object({
      title: z.string().optional(),
      description: z.string().optional(),
      image: z.string().optional(),
    }).optional(),
    date: z.coerce.date(),
    tags: z.array(z.string()).optional(),
    links: z.array(z.object({ label: z.string(), url: z.string() })).optional(),
    order: z.number().optional(),
  }),
});

export const collections = { blog, portfolio };
