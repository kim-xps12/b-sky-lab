import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

test('ブログ URL の登録は追加のみ許可し，既存 URL の消失を検出する', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'blog-urls-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const script = join(root, 'scripts/check-blog-urls.mjs');
  const snapshot = join(root, 'tests/blog-urls.snapshot.json');
  const day = join(root, 'dist/blog/2026/01/01');
  mkdirSync(join(root, 'scripts'));
  mkdirSync(join(root, 'tests'));
  mkdirSync(day, { recursive: true });
  copyFileSync(new URL('../scripts/check-blog-urls.mjs', import.meta.url), script);

  function check(status, ...args) {
    const result = spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
    assert.equal(result.status, status, result.stdout + result.stderr);
  }

  check(2, '--init');
  writeFileSync(join(day, 'Old.html'), '');
  check(2, '--update');
  check(0, '--init');
  check(0);
  writeFileSync(join(day, 'new.html'), '');
  check(1);
  check(0, '--update');
  check(0);
  const saved = readFileSync(snapshot, 'utf8');
  rmSync(join(day, 'Old.html'));
  writeFileSync(join(day, 'old.html'), '');
  check(1);
  check(1, '--update');
  assert.equal(readFileSync(snapshot, 'utf8'), saved);

  const invalid = JSON.parse(saved);
  invalid.urls[1] = invalid.urls[0];
  writeFileSync(snapshot, JSON.stringify(invalid));
  check(2, '--update');
});
