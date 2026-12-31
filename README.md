# B-SKY Lab

孔明／木村優太郎のポートフォリオ兼技術ブログ．Astro + Tailwind CSS で構築し，GitHub Actions で GitHub Pages に配信している静的サイト．

- 公開 URL: <https://kim-xps12.github.io/b-sky-lab/>
- ライセンス: [MIT](LICENSE)

## 必要要件

- Node.js 22.23.4以上（CI と同じメジャーバージョンを推奨），npm 9.6.5以上

## ローカル開発

```bash
npm ci
npm run dev
```

`astro.config.mjs` で `base: '/b-sky-lab'` を設定しているため，開発サーバは **<http://localhost:4321/b-sky-lab/>** を開く必要がある．

## 本番ビルド・プレビュー

```bash
npx playwright install --with-deps --only-shell chromium  # 初回とPlaywright更新時
npm run build      # dist/ に静的ファイルとトップの共有画像を生成
npm run preview    # dist/ をローカル配信して確認
```

### トップの共有画像

`npm run build` はAstroのビルド後に[共有画像生成スクリプト](scripts/generate-home-preview.mjs)を実行します．`npm test` とGitHub Actionsでも同じ処理が走ります．初回のテスト前にも上記のChromiumのセットアップが必要です．

[トップの紹介文](src/components/Hero.astro)や[コラージュ](src/components/HeroCollage.astro)を変更すると，次のビルドで1200×630pxのJPEGが `dist/images/home-preview-<ハッシュ>.jpg` に生成されます．画像の内容に応じてトップの `og:image` と `twitter:image` のURLが変わります．撮影用のスタイルとフォントは共有画像にだけ適用されます．確認には `npm run preview` を使います．

## テスト

```bash
npm test           # 型検査 → URL 検査の回帰テスト → ビルド → 既存ブログ URL 不変性検証 → リンク切れ検出
```

個別に実行する場合は次の順で確認します．

| コマンド | 検査対象 |
|---|---|
| `npm run check` | Astro の型検査 |
| `node --test tests/*.test.mjs` | 一時ディレクトリで URL 一覧の登録・追加・消失時の動作を検査 |
| `npm run build` | コンテンツのスキーマと静的ページの生成 |
| `npm run test:urls` | 生成済みの `dist/` と [ブログ URL 一覧](tests/blog-urls.snapshot.json) の一致 |
| `npm run test:links` | 生成済みの `dist/` を巡回して参照先を検査（外部サイトは対象外） |

記事や経路を変更したら，個別の URL・リンク検査の前に再ビルドします．既存の URL が消えた場合はファイル名，カテゴリ，ルーティングを確認します．記事を追加したときに限り，増分を確認して `npm run test:urls -- --update` で一覧を更新し，差分と `npm test` の結果を確認します．

## 検証とデプロイ

[GitHub Actions](.github/workflows/deploy.yml) は `main` 向けのプルリクエスト，`main` への push，手動実行で `npm ci` と `npm test` を実行します．プルリクエストでは検証だけを行います．push と手動実行では，検証を通過した `dist/` をそのまま GitHub Pages に配信します．手動実行では選択したブランチが配信対象になります．Pages の Source は GitHub Actions を使用します．

## 作品カードの編集

トップページと作品一覧には，作例 Markdown の `card` に指定した短いタイトル，紹介文，画像を表示します．各項目は任意で，省略すると順に `title`，`description`，`thumbnail` を使います．詳細ページの表紙と本文には影響しません．

```yaml
card:
  title: "ヘビ型ロボット BSL-Snake"
  description: "13軸の関節を交互につなぎ，体をくねらせたり，ひねったりして進みます．"
  image: /b-sky-lab/images/hero/bsl-snake.jpg
```

作品詳細の冒頭に主要仕様を表示する場合は，frontmatter の `highlights` に項目名と値を指定します．値は文字列で記述し，PC で 4 列，スマートフォンで 2 列に並べます．省略すると仕様欄は表示されません．

```yaml
highlights:
  関節: "両脚 10 軸"
  歩行学習: "MuJoCo"
  制御基板: "AtomS3R"
  歩行検証: "シミュレーション"
```

## 作業別の資料

- [AGENTS.md](AGENTS.md) に変更箇所，維持する仕様，完了前の確認をまとめています．
- [要件定義](docs/REQUIREMENTS.md) と [デザイン仕様](docs/DESIGN_SPEC.md) で機能と表示の要件を確認できます．
- [作例の執筆手順](.agents/skills/create-portfolio/SKILL.md) に [雛形](.agents/skills/create-portfolio/template.md) と資料からの画像抽出手順があります．
