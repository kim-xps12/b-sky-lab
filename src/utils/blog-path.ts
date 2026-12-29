import type { CollectionEntry } from 'astro:content';

/** ブログ記事の公開パス（BASE_URL を除く）．src/pages/[...slug].astro の規則と一致させる． */
export function blogPath(post: CollectionEntry<'blog'>): string {
  const match = post.id.replace(/\.md$/, '').match(/^(\d{4})-(\d{2})-(\d{2})-(.+)$/);
  if (!match) throw new Error(`Unexpected blog filename format: ${post.id}`);
  const [, year, month, day, slug] = match;
  return `/${post.data.categories[0].toLowerCase()}/${year}/${month}/${day}/${slug}.html`;
}
