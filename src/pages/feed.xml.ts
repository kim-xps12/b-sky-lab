// 旧サイトから引き継いだ RSS フィード（REQUIREMENTS §4.7）．ブログ記事だけを載せる．
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { blogPath } from '../utils/blog-path';

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const abs = (path: string) => escapeXml(new URL(`${base}${path}`, site).href);
  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );

  const items = posts.map((post) => {
    const url = abs(blogPath(post));
    return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${post.data.date.toUTCString()}</pubDate>
    </item>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>B-SKY Lab</title>
    <description>B-SKY Lab ブログ記事アーカイブ</description>
    <link>${abs('/')}</link>
    <atom:link href="${abs('/feed.xml')}" rel="self" type="application/rss+xml"/>
    <language>ja</language>
${items.join('\n')}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
