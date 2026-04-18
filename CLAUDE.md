# CLAUDE.md

本ファイルは Claude Code がリポジトリで作業する際に自動で読み込む恒久メモリです．プロジェクトの構造・制約・運用ルールを定めます．作業の前に必ず本書を読み，並行して `docs/REQUIREMENTS.md`（要件定義）と `docs/DESIGN_SPEC.md`（デザイン仕様書）を参照してください．

---

## プロジェクト概要

**B-SKY Lab ポートフォリオサイト** — 本業は IT 企業のソフトウェアエンジニア，博士後期課程在学中，個人活動としてロボット開発を行う孔明／木村優太郎のポートフォリオ兼技術ブログ．GitHub Pages 配信の静的サイト．

- 配信 URL: `https://kim-xps12.github.io/b-sky-lab/`
- リポジトリ: `kim-xps12/b-sky-lab`（本リポジトリ）
- ブランチ: `main`（本番ソース．GitHub Actions がビルドして GitHub Pages に artifact デプロイ）
- 言語: 日本語主体 + 英語の補助（タイトル・ラベル）

---

## 技術スタック

| レイヤ | 採用技術 | バージョン目安 |
|---|---|---|
| SSG | Astro | 5.7.x |
| CSS | Tailwind CSS | 3.4.x |
| Tailwind プラグイン | `@tailwindcss/typography` | 0.5.x |
| Astro 連携 | `@astrojs/tailwind` | 6.x |
| 数式レンダ（既存ブログ用） | `remark-math` + `rehype-katex` | — |
| ランタイム | Node.js / npm | — |
| デプロイ | GitHub Actions → GitHub Pages | — |

Jekyll 時代の遺物（`_config.yml` `Gemfile` `_layouts/` `_includes/` `_sass/` `css/main.scss` `index.html` `404.html` `feed.xml` など）がルートに残っていますが，**Astro 移行後は参照されません**．削除・整理は REQUIREMENTS.md の要件「既存ブログ記事の `.md` ファイルのみを継承」に沿って段階的に行ってください．

---

## ディレクトリ構造（要点）

```
.
├── CLAUDE.md                # 本ファイル（Claude Code 自動読込のためルート直下固定）
├── docs/
│   ├── DESIGN_SPEC.md         # デザイン仕様書（最優先参照）
│   ├── REQUIREMENTS.md        # 要件定義
│   └── HANDOFF.md             # Claude Code への引き継ぎ書
├── .claude/skills/
│   └── create-portfolio/      # ポートフォリオ作例作成ルールの skill
│       ├── SKILL.md           # 作成ルール本体（旧 docs/PORTFOLIO_AUTHORING.md）
│       └── template.md        # 作例 .md の雛形（コピペ用）
├── astro.config.mjs         # base: '/b-sky-lab' 必須
├── tailwind.config.mjs      # DESIGN_SPEC §2 のトークンに沿って整備
├── package.json
├── public/                  # 静的配信リソース
│   ├── favicon.png
│   └── images/              # サイト画像。既存ブログ画像は子ディレクトリに温存
├── src/
│   ├── content/
│   │   ├── config.ts        # Content Collections 型定義
│   │   ├── blog/            # 既存ブログ41件の .md（手を入れない）
│   │   └── portfolio/       # ポートフォリオ作例の .md（5件）
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── components/          # 再設計対象。詳細は DESIGN_SPEC §5
│   ├── pages/
│   │   ├── index.astro           # Top
│   │   ├── about.astro
│   │   ├── portfolio/
│   │   │   ├── index.astro       # 一覧
│   │   │   └── [slug].astro      # 詳細
│   │   ├── blog/                 # 一覧（新規 or 既存）
│   │   ├── [...slug].astro       # 既存ブログ記事の動的ルーティング
│   │   └── 404.astro
│   └── styles/
│       └── global.css
├── dist/                    # astro build 成果物（.gitignore で除外．CI のみで生成）
└── _posts/ _layouts/ _includes/ _sass/ _data/ _tools/  # Jekyll 時代の遺物
```

---

## ビルドと開発

### ローカル開発

```bash
npm install
npm run dev          # http://localhost:4321/b-sky-lab/ で開く
```

**重要**: `base: '/b-sky-lab'` が設定されているため，開発サーバでも `/b-sky-lab/` プレフィックスを付けて開く必要があります．

### 本番ビルド

```bash
npm run build        # dist/ に生成
npm run preview      # dist/ をローカル配信して確認
```

### デプロイ

- `main` ブランチへの push で GitHub Actions（`.github/workflows/deploy.yml`）が自動起動
- CI 内で `npm ci && npm run build` し，`dist/` を `actions/upload-pages-artifact` → `actions/deploy-pages` で GitHub Pages に配信（artifact 方式）
- GitHub リポ側の **Settings → Pages → Source は "GitHub Actions"** が前提（branch デプロイ方式に戻さない）
- 旧 `gh-pages` ブランチは Jekyll 時代の遺物．移行完了後に削除する運用
- Public リポジトリで運用するため追加コスト 0

---

## 絶対に守る制約

### 1. 既存ブログ記事 URL の保持

REQUIREMENTS §4.5 の通り，既存41件のブログ記事 URL `/:categories/:year/:month/:day/:slug.html` を**絶対に変更しない**こと．外部リンクと SEO 資産を守るための最優先制約です．該当ファイルは `src/content/blog/*.md`，ルーティングは `src/pages/[...slug].astro`．

### 2. BASE_URL の一貫性

GitHub Pages は `https://kim-xps12.github.io/b-sky-lab/` 配信のため，`astro.config.mjs` の `base: '/b-sky-lab'` を前提に**全ての内部リンク・画像パスを組み立てる**こと．ハードコードした `/b-sky-lab/...` が混在しているので，可能な限り `import.meta.env.BASE_URL` 経由に統一してください．

### 3. `.md` だけで新規作例・記事が追加できる体制の維持

REQUIREMENTS §4.4 および §5 の通り，ユーザーが編集するのは `.md` ファイルだけで済むようにする．Astro コンポーネント側で frontmatter を解釈してレイアウトを適用する構造を保つ．`src/content/config.ts` の zod スキーマを壊さない．

### 4. Disqus コメント・問い合わせフォームを実装しない

REQUIREMENTS §2.6 / §4.7 より，コンタクト手段は SNS リンクのみ．コメント機能・フォームは削除済み or 未実装のままで良い．

### 5. Google Analytics 4（ID: `G-LX0RWLGPK6`）を継続

REQUIREMENTS §4.6．`BaseLayout.astro` に既に組み込み済み．改修時も消さない．

### 6. DESIGN_SPEC の禁じ手（§3）を犯さない

- Tailwind 標準の `blue-*` `sky-*` `cyan-*` `indigo-*` を直接使わない
- `rounded-full` は**アバター画像のみ**
- `rounded-lg` 以上の強い角丸を使わない
- `hover:scale-*` でカード・画像を拡大しない
- ふわっとグラデ背景を使わない
- `shadow-md` 以上のドロップシャドウを常用しない
- 本文で `#a3a3a3` 相当の薄い色を使わない
- セリフ・ディスプレイ書体を導入しない
- 現在の Hero（丸アイコン＋中央寄せ＋青CTA）構成に戻さない

---

## コンテンツデータ

### ポートフォリオ作例（5件）

| slug | カテゴリ | タイトル |
|---|---|---|
| `bsl-snake` | robot | ヘビ型ロボット BSL-Snake /ｽﾈｰｸﾁｬﾝ |
| `bsl-balancer` | robot | 対向二輪型倒立振子 BSL-Balancer /ﾀｲﾘﾝﾁｬﾝ |
| `feetech-servo-if-board` | board | Feetechサーボ用M5Stack向けIF基板 |
| `dynamixel-servo-if-board` | board | DYNAMIXELサーボ用M5Stack向けIF基板 |
| `wireless-split-keyboard` | gadget | 完全無線型左右分割キーボード |

**サムネイル画像は現在全件プレースホルダ（`icon_mini.jpg`）**．実写画像は後日ユーザーが差し込みます．

### SNS リンク

| プラットフォーム | アカウント | 説明 |
|---|---|---|
| Twitter/X | `@eternalfriend17` | 日々の発信 |
| GitHub | `kim-xps12` | OSS公開 |
| Qiita | `B-SKY-Lab` | ソフトウェアのニッチ・細かいトピック |
| note | `b_sky_lab` | 技術記事全般 |
| LinkedIn | 木村優太郎 | 節目で更新 |

詳細は REQUIREMENTS §2.4，現状実装は `src/components/SnsLinks.astro` と `src/components/Footer.astro`．

### Timeline（略歴）

`src/components/Timeline.astro` 内の `events` 配列は**仮データ**（2018年大学入学〜2023年独立など，未確認）．実経歴の差し替えはユーザー側の後続作業で，Claude Code はデータ構造を触りません．ただし差し替えを容易にするため，`events` を `src/content/profile.ts` に切り出すリファクタは推奨．

---

## 作業の進め方

### 推奨ワークフロー

1. `HANDOFF.md` を読み，実装フェーズと順序を把握
2. `DESIGN_SPEC.md` を通読し，該当フェーズの §（セクション）を精読
3. `npm run dev` で開発サーバを常時起動し，ブラウザでビフォー／アフターを目視
4. Tailwind config と `src/styles/global.css` の**トークン再定義を最初に完了させる**（他のコンポーネント実装が全て依存するため）
5. 個別コンポーネントは **Header/Footer/MobileMenu/ScrollToTop → Hero → PortfolioList → PortfolioCard → PortfolioGrid → Timeline → ProfileSection → SnsLinks → BlogMeta** の順で手を入れる（`HANDOFF.md` Phase 2〜5 に合わせる）
6. ページ側は **index → about → portfolio 系 → blog 系** の順
7. 各フェーズの終わりに `npm run build` が警告なく通ることを確認
8. 最後に Lighthouse / axe DevTools でアクセシビリティ検査

### コミット粒度

- デザイントークン導入: 1コミット
- 各コンポーネント: 1コミット（差分が大きい Hero と PortfolioList は複数可）
- ページ側の結線: ページ単位で1コミット
- コミットメッセージは**日本語**で書く．conventional commits 風のプレフィックス（`feat` `fix` `docs` `chore` `refactor` `content` 等）と `(scope)` は英語のまま使い，コロン以降の件名と本文は日本語で記述する．句読点は `，` `．` に統一する（`.claude/skills/create-portfolio/SKILL.md` §4.3 の表記ルールに揃える）．例: `refactor(design): 青いピル型タグをスラッシュ区切りのモノラベルに置き換え`

### 迷った時の優先順位

DESIGN_SPEC §1.3 の4つのチェックを適用してください．それでも判断しかねる場合は**実装を進めずユーザーに質問**します．

### 禁止事項

- `DESIGN_SPEC.md` の禁じ手（§3）を犯すこと
- 既存ブログ URL を変更すること
- `src/content/blog/*.md` の frontmatter を改変すること
- `node_modules/` `dist/` を手で編集すること
- Google Analytics の ID を変更すること
- REQUIREMENTS.md に無い新機能（検索機能・コメント機能・ニュースレター等）を勝手に追加すること

---

## よく使うコマンド

```bash
# 開発
npm run dev

# 本番ビルド
npm run build

# 本番成果物のプレビュー
npm run preview

# Astro CLI 直接呼び出し
npm run astro -- --help

# 依存関係の更新（Claude Code は原則やらない。ユーザー判断）
npm outdated

# テスト（型検査 → ビルド → ブログ URL 不変性 → リンク切れ検出，一気通貫）
npm test

# テストを個別に実行
npm run check      # astro check：型と frontmatter スキーマの検査
npm run test:urls  # 既存ブログ 41 記事の URL が変わっていないかを snapshot と照合（build 後に実行）
npm run test:links # dist/ 内部リンク切れ検出（build 後に実行）

# ブログ URL snapshot の更新（意図的に URL を変えた時のみ）
node scripts/check-blog-urls.mjs --update
```

テストの内訳と意図は `scripts/check-blog-urls.mjs` の冒頭コメントと `tests/blog-urls.snapshot.json` の `description` を参照．`npm test` は必ず `npm run build` を内部で呼ぶため，事前に手動ビルド不要．

---

## トラブルシューティング

### 「リンクが 404 になる」

- `astro.config.mjs` の `base: '/b-sky-lab'` がローカル開発時も効いているため，`http://localhost:4321/` ではなく `http://localhost:4321/b-sky-lab/` を開く必要があります．

### 「Tailwind のカスタムクラスが効かない」

- `tailwind.config.mjs` の `content` パターンに新規ファイルが含まれているか確認
- 特に `.md` ファイル内の class attribute は Tailwind がスキャンできない点に注意（本文内で Tailwind クラスを使うのを避ける）

### 「ビルドで KaTeX が警告を出す」

- `remark-math` / `rehype-katex` はブログ記事の既存数式用．警告が出ても機能に影響しないなら据え置き可

### 「デザインが崩れた」

- まず `DESIGN_SPEC.md` の該当コンポーネント節を再確認
- 次に `npm run build` を通し，エラー／警告を読み切る
- 分からなければ**コミットを戻してユーザーに報告**

---

## 参考ファイル（読む順序）

1. `docs/REQUIREMENTS.md` — 要件定義．何を作るか
2. `docs/DESIGN_SPEC.md` — デザイン仕様書．どう見え，どう振る舞うか
3. `docs/HANDOFF.md` — 引き継ぎ書．どの順序で何をするか
4. `.claude/skills/create-portfolio/SKILL.md` — ポートフォリオページ作成ルール（skill 化済み）．`.md` の書式・画像配置・チェックリスト．雛形は同ディレクトリの `template.md`
5. `CLAUDE.md` — 本ファイル．リポジトリの使い方と制約

---

## 改訂履歴

| 日付 | 版 | 変更者 | 変更概要 |
|---|---|---|---|
| 2026-04-18 | 1.0 | 孔明 / Cowork | 初版作成 |
| 2026-04-18 | 1.1 | 孔明 / Claude Code | 冒頭プロジェクト概要の肩書きを「フリーランス」から「IT企業SWエンジニア＋博士後期課程＋個人でロボット開発」に修正 |
