#!/usr/bin/env node
// 既存ブログ記事 URL の不変性チェック（CLAUDE.md §1 の制約を守る）
//
// 使い方:
//   node scripts/check-blog-urls.mjs          … snapshot と dist/ を照合．差分があれば exit 1
//   node scripts/check-blog-urls.mjs --init   … snapshot が無ければ新規生成（既存ならエラー）
//   node scripts/check-blog-urls.mjs --update … snapshot を現状の dist/ で上書き（意図的な変更時）
//
// 前提: 先に `npm run build` を実行して dist/ を生成しておくこと．

import { readFile, writeFile, readdir, stat, access } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = join(__dirname, '..');
const DIST_DIR = join(ROOT, 'dist');
const SNAPSHOT_PATH = join(ROOT, 'tests', 'blog-urls.snapshot.json');

// ブログ URL パターン: /<category>/<YYYY>/<MM>/<DD>/<slug>.html
const BLOG_URL_PATTERN = /^\/[a-z]+\/\d{4}\/\d{2}\/\d{2}\/[^/]+\.html$/;

async function walkHtml(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walkHtml(full)));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(full);
    }
  }
  return files;
}

function fileToUrl(fullPath) {
  const rel = relative(DIST_DIR, fullPath);
  return '/' + rel.split(sep).join('/');
}

async function collectBlogUrls() {
  try {
    await access(DIST_DIR);
  } catch {
    console.error(`error: dist/ が見つかりません．先に \`npm run build\` を実行してください．`);
    process.exit(2);
  }
  const allFiles = await walkHtml(DIST_DIR);
  const urls = allFiles.map(fileToUrl).filter((u) => BLOG_URL_PATTERN.test(u));
  urls.sort();
  return urls;
}

async function loadSnapshot() {
  try {
    const raw = await readFile(SNAPSHOT_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.urls)) {
      throw new Error('snapshot に urls 配列がありません');
    }
    return parsed.urls;
  } catch (err) {
    if (err.code === 'ENOENT') return null;
    throw err;
  }
}

async function saveSnapshot(urls) {
  const payload = {
    description: '既存ブログ記事 URL の不変性を守る snapshot．意図的に変更する時のみ --update で上書きする．',
    count: urls.length,
    urls,
  };
  await writeFile(SNAPSHOT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
}

function diff(expected, actual) {
  const expectedSet = new Set(expected);
  const actualSet = new Set(actual);
  const missing = expected.filter((u) => !actualSet.has(u));
  const unexpected = actual.filter((u) => !expectedSet.has(u));
  return { missing, unexpected };
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const isInit = args.has('--init');
  const isUpdate = args.has('--update');

  const actual = await collectBlogUrls();

  if (isInit) {
    const existing = await loadSnapshot();
    if (existing) {
      console.error('error: snapshot が既に存在します．更新するなら --update を使ってください．');
      process.exit(2);
    }
    await saveSnapshot(actual);
    console.log(`ok: snapshot を新規生成しました（${actual.length} 件）`);
    return;
  }

  if (isUpdate) {
    await saveSnapshot(actual);
    console.log(`ok: snapshot を上書きしました（${actual.length} 件）`);
    return;
  }

  const expected = await loadSnapshot();
  if (!expected) {
    console.error('error: snapshot が存在しません．初回は --init を実行してください．');
    process.exit(2);
  }

  const { missing, unexpected } = diff(expected, actual);

  if (missing.length === 0 && unexpected.length === 0) {
    console.log(`ok: ブログ URL は snapshot と一致（${actual.length} 件）`);
    return;
  }

  console.error('fail: ブログ URL が snapshot と一致しません．');
  if (missing.length > 0) {
    console.error(`\n消えた URL（${missing.length} 件）:`);
    for (const u of missing) console.error(`  - ${u}`);
  }
  if (unexpected.length > 0) {
    console.error(`\n増えた URL（${unexpected.length} 件）:`);
    for (const u of unexpected) console.error(`  + ${u}`);
  }
  console.error('\n意図的な変更なら `node scripts/check-blog-urls.mjs --update` で snapshot を更新してください．');
  process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(2);
});
