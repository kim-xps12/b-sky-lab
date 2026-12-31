# B-SKY Lab の作業ガイド

Astro と Tailwind CSS で構築した日本語中心のポートフォリオ兼技術ブログです．GitHub Pages の公開先は `https://kim-xps12.github.io/b-sky-lab/` です．

## 着手時

- `git status -sb` でブランチと既存差分を確認し，並行作業を保護します．明示的な指定がない限り，`main` では作業ブランチを作成してから変更します．
- セットアップとコマンドは [README](README.md)，機能・配信の要件は [要件定義](docs/REQUIREMENTS.md) を参照します．要件外の機能追加や依存関係の更新は依頼の範囲を確認します．
- [旧デザイン刷新計画](docs/archive/HANDOFF.md) は当時の記録です．現在のブランチ選択，作業順序，完了判定には使いません．

## 変更箇所と参照先

| 作業 | 確認するもの |
|---|---|
| ページ・表示 | `src/pages/`，`src/layouts/`，`src/components/`．[デザイン仕様](docs/DESIGN_SPEC.md) §1.3・§3 と該当節を読み，`tailwind.config.mjs` と `src/styles/global.css` のトークンを使います． |
| 作例の追加・編集 | [create-portfolio](.agents/skills/create-portfolio/SKILL.md) と同ディレクトリの [雛形](.agents/skills/create-portfolio/template.md) を使います．本文は `src/content/portfolio/`，画像は `public/images/portfolio/{slug}/` に置きます． |
| プロフィール・略歴 | `src/content/profile.ts` と参照元を確認します．経歴は本人の提供情報に基づき，推測で補いません．SNS は `SnsLinks.astro` と `Footer.astro` を照合します． |
| ブログの経路 | `src/pages/[...slug].astro` と `src/pages/blog/index.astro` の両方を確認します．旧 Jekyll の `_posts/` とルートの `images/` は移行元です． |
| 検証・配信 | [npm scripts](package.json)，[URL 検査](scripts/check-blog-urls.mjs)，[GitHub Actions](.github/workflows/deploy.yml) を README と照合します． |

## 維持する仕様

- 既存ブログ41件のファイル名，frontmatter，本文，公開 URL を保持します．URL は先頭カテゴリの小文字表記とファイル名の日付・大文字小文字を含む slug から生成します．[URL 一覧](tests/blog-urls.snapshot.json) を検査失敗の解消目的で上書きしません．
- `astro.config.mjs` の `base: '/b-sky-lab'` と `build.format: 'file'` を維持します．コードでは `import.meta.env.BASE_URL` の末尾のスラッシュを除いてからパスを連結します．Markdown の画像・内部リンク・frontmatter では `/b-sky-lab/` から始めます．一覧は `/b-sky-lab/portfolio.html`，詳細は `/b-sky-lab/portfolio/{slug}.html` です．
- [スキーマ](src/content.config.ts) との互換性を保ち，Markdown と画像だけで作例を追加できる構成を維持します．ブログの数式表示，GA4（`G-LX0RWLGPK6`），SNS のみの連絡手段を維持します．
- `node_modules/`，`.astro/`，`dist/` は生成物です．修正は生成元で行います．`slide/` の元資料や抽出物は公開用の変更に含めません．

## 完了前

1. サイトや検証処理の変更では `npm test` を実行します．失敗時は生成元と既存差分を切り分け，未検証の項目を明記します．文書だけの変更では参照先と記載コマンドを照合します．
2. 外観変更では同じページ・表示幅で変更前後を比較し，モバイルとデスクトップで操作，キーボードフォーカス，画像，リンクを確認します．アクセシビリティと性能の基準はデザイン仕様 §7・§11 を参照します．
3. `git status -sb` と `git diff --check` で対象を確認します．コミットする場合は直前にブランチを再確認し，目的別に分けます．件名は `fix(scope): 日本語の要約` などの形式とし，句読点は「，」「．」を使います．
