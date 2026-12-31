import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const index = 'dist/index.html';
const html = await readFile(index, 'utf8');
const viewport = { width: 1200, height: 630 };
const root = 'https://preview.invalid/b-sky-lab/';

// ビルド済みのトップとローカルフォントだけで撮影する．外部通信やサーバーの起動は不要．
async function capture(page) {
  await page.route('**/*', async route => {
    const url = route.request().url();
    if (!url.startsWith(root)) return route.abort();
    const file = new URL(url).pathname.slice(new URL(root).pathname.length);
    if (file.startsWith('@fontsource-variable/')) {
      return route.fulfill({ path: 'node_modules/' + file });
    }
    return route.fulfill({ path: file ? 'dist/' + file : index });
  });
  await page.goto(root);
  const hero = page.locator('.intro');
  const styles = [];
  for (const family of ['jetbrains-mono', 'noto-sans-jp']) {
    const path = `@fontsource-variable/${family}/`;
    const css = await readFile(`node_modules/${path}index.css`, 'utf8');
    styles.push(css.replaceAll('url(./', `url(${root}${path}`));
  }
  styles.push(`
    .intro { border: none }
    .intro > div { padding: 0 56px 0 62px; height: 630px; grid-template-columns: 1fr 550px; gap: 18px }
    .intro > div > div { grid-column: auto }
    .intro .font-mono, .intro .collage { font-family: 'JetBrains Mono Variable', 'Noto Sans JP Variable' }
    .intro .font-sans { font-family: 'Noto Sans JP Variable' }
    .intro .actions { display: none }
    .intro h1 { font-size: 94px; white-space: nowrap; margin: 28px 0 42px }
    .intro .eyebrow { font-size: 16px }
    .intro .tagline { font-size: 32px; color: #2a2a30 }
    .intro .summary { font-size: 24px; line-height: 1.65; margin-top: 18px }
  `);
  await hero.evaluate(async (el, css) => {
    document.body.replaceChildren(el);
    document.body.className = '';
    const style = document.createElement('style');
    style.textContent = css;
    document.head.append(style);
    const images = [...el.querySelectorAll('img')];
    if (!images.length) throw new Error('コラージュの画像がありません．');
    await Promise.all(images.map(image => image.decode()));
    await document.fonts.ready;
    if ([...document.fonts].some(font => font.status === 'error')) throw new Error('フォントを読み込めません．');
    if (el.scrollHeight > innerHeight || el.scrollWidth > innerWidth) throw new Error('OGP画像から内容がはみ出しています．');
  }, styles.join('\n'));
  const bounds = await hero.boundingBox();
  assert.equal(bounds?.width, viewport.width);
  assert.equal(bounds?.height, viewport.height);
  return hero.screenshot({ type: 'jpeg', quality: 95, animations: 'disabled' });
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport, javaScriptEnabled: false });
  page.setDefaultTimeout(15000);
  const jpeg = await capture(page);
  const hash = createHash('sha256').update(jpeg).digest('hex').slice(0, 16);
  const filename = `home-preview-${hash}.jpg`;
  const placeholder = '/images/home-preview.jpg';
  // og:image と twitter:image を同じ内容ハッシュ付きURLにする．
  assert.equal(html.split(placeholder).length - 1, 2);
  await writeFile('dist/images/' + filename, jpeg);
  await writeFile(index, html.replaceAll(placeholder, '/images/' + filename));
  console.log('OGP画像を生成しました．', filename);
} finally {
  await browser.close();
}
