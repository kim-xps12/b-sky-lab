// 旧サイトから引き継いだサイトマップ．公開ページをすべて載せる．
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { blogPath } from '../utils/blog-path';

export const GET: APIRoute = async ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const portfolio = await getCollection('portfolio');
  const blog = await getCollection('blog');
  const paths = [
    '/',
    '/portfolio.html',
    '/contributions.html',
    '/blog.html',
    '/about.html',
    ...portfolio.map((item) => `/portfolio/${item.id.replace(/\.md$/, '')}.html`),
    ...blog.map(blogPath),
  ];
  const urls = paths.map((p) => `  <url><loc>${new URL(`${base}${p}`, site).href}</loc></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
