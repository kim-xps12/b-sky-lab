import { check, LinkState } from 'linkinator';

const { links, passed } = await check({
  path: 'dist',
  recurse: true,
  linksToSkip: ['^https?://(?!127[.]0[.]0[.]1:)'],
  urlRewriteExpressions: [{ pattern: /\/b-sky-lab\//, replacement: '/' }],
});

for (const link of links.filter(link => link.state === LinkState.BROKEN)) {
  console.error(link.status, link.url, link.parent);
}
const checked = links.filter(link => link.state === LinkState.OK);
console.log(`内部リンクの正常応答は${checked.length}件です．`);
// ローカルサーバーのホスト名などが変わると，全件スキップでも成功するため検出する．
if (!checked.some(link => link.url.endsWith('/portfolio.html'))) {
  throw new Error('トップから作品一覧へのリンクを検査できませんでした．');
}
if (!passed) process.exitCode = 1;
