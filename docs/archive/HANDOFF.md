> **保存資料**　デザイン刷新開始時の計画です．当時のブランチ，コマンド，作業指示は失効しています．現行の手順は [AGENTS.md](../../AGENTS.md) を参照してください．

# HANDOFF.md — Claude Code への引き継ぎ書

本書は B-SKY Lab ポートフォリオサイトの**デザイン刷新**を Claude Code に引き渡すための実務指示書です。このセッションの上流作業（要件確認、ヒアリング、design-critique、デザイン仕様書策定）は Cowork mode 側で完了しており、本書以降の実装作業は Claude Code が主役となります。

---

## 0. 引き継ぎの経緯

Cowork mode 側で以下の作業が完了しました。

1. リポジトリ全体の精査（Astro移行済みだが、JekyllとTailwindデフォルトパレットの残滓が混在）
2. `REQUIREMENTS.md` の熟読
3. 現状デザインの構造的診断（`design-critique` スキルによる）— 「丸アイコン中央寄せ＋青CTA＋ふわっとグラデ＋青ピルタグ」の AI 生成テンプレ臭が支配的、という結論
4. ユーザー孔明氏へのヒアリング — 以下の4点を確定
   - **モノトーン＋青の差し色**。おしゃれすぎは NG、**ほどよく洗練された工学系エンジニア風**
   - **ロイヤルブルー〜ターコイズ帯**の青（`#0B4FAD` コバルトロイヤルに確定）
   - **見出しに等幅（JetBrains Mono 系）＋本文サンセリフ（Inter / Noto Sans JP）**
   - 今回は**デザインだけ先行**。実画像・実経歴・実キャッチコピーは後日差し込み
5. `DESIGN_SPEC.md` の策定 — 全コンポーネント・全ページの仕様を網羅
6. `CLAUDE.md` の整備 — リポジトリ運用の恒久メモリ

本書はそれらを土台に「何から手を付け、どの順序で進め、どこで完了とするか」を定めます。

---

## 1. 作業着手前のチェックリスト

Claude Code は実装に入る前に、以下を順に済ませてください。

- [ ] `git status` でワーキングツリーがクリーンであることを確認
- [ ] 現ブランチが `gh-pages` であること（または作業用ブランチを切る判断）
- [ ] `REQUIREMENTS.md` を通読
- [ ] `DESIGN_SPEC.md` を通読（最低でも §1〜§5 は精読）
- [ ] `CLAUDE.md` を通読
- [ ] `npm install` で依存解決
- [ ] `npm run dev` で現状サイトが `http://localhost:4321/b-sky-lab/` で開けることを確認
- [ ] 既存ファイル `src/components/PortfolioList.astro` が**未使用だが editorial 寄りの実装の雛形として既に存在する**こと、ただし `border-border` `text-fg` など**未定義トークンを参照**していることを把握（後続フェーズで修正）

---

## 2. 実装フェーズと完了定義

実装は 8 フェーズに分け、**フェーズ間は原則コミットを挟む**こと。各フェーズの完了定義（Definition of Done, DoD）を明記します。

### Phase 1: デザイントークンの整備

最も重要。全コンポーネントの前提となるため、**ここが揃うまで他の実装に着手しない**。

**作業内容**:

1. `tailwind.config.mjs` を `DESIGN_SPEC.md` §2 と付録C の通りに書き換える
   - 既存の `base.50〜950` と `accent.{DEFAULT,light,dark}` は削除
   - 新しい `ink` `paper` `rule` `accent` `accent-alt` を追加
   - `fontFamily` は `sans`（Inter + Noto Sans JP）と `mono`（JetBrains Mono + IBM Plex Mono）の2系統
   - `fontSize` は DESIGN_SPEC §2.2.2 の10段＋display を全て登録
   - `letterSpacing.mono = 0.14em` `letterSpacing.tightish = -0.01em` `letterSpacing.jpNormal = 0.02em` を追加
   - `borderRadius` は `none/sm/md` のみに絞る
   - `maxWidth` に `prose: 720px / page: 1120px / wide: 1200px` を追加
2. `src/styles/global.css` を刷新
   - `body` の背景を `paper.50`、文字を `ink.900` に
   - `h1〜h6` は既定で `font-sans` `font-bold` `text-ink.900`、ただし等幅見出しは明示的にクラスで指定する運用にする
   - `a` は `text-accent` で下線なし、hover で下線＋色 `accent.700`
   - `@layer base` に `*:focus-visible { outline: 2px solid theme('colors.accent.500'); outline-offset: 2px; }` を追加
   - `prefers-reduced-motion` の全 transition 無効化を追加
3. `BaseLayout.astro` の Google Fonts 読み込みを `DESIGN_SPEC.md` 付録B の通りに整理
   - `Inter:wght@400;500;700`
   - `Noto Sans JP:wght@400;500;700`
   - `JetBrains Mono:wght@400;500`
   - Inter の 600 は削除

**DoD**:

- `npm run build` がエラーなしで完走する（未使用の base クラスや blue-* を参照している箇所が残っていても警告レベル。次フェーズ以降で順次解消）
- `src/styles/global.css` と `tailwind.config.mjs` の 2 ファイルで全デザイントークンが参照可能になっている
- 以下のサンプル HTML を仮のテストページに貼り付けて、色・書体・サイズが DESIGN_SPEC の通りにレンダされることを目視確認

  ```html
  <p class="font-mono text-xs uppercase tracking-mono text-ink-500">NO. 01 / PORTFOLIO 2026</p>
  <h1 class="font-sans font-bold text-5xl text-ink-900 tracking-tightish">B-SKY Lab</h1>
  <p class="font-sans text-base text-ink-500">本文のサンプル。日本語と English が混ざる場合の見え方を確認。</p>
  <a class="text-accent underline">サンプルリンク</a>
  ```

**コミットメッセージ例**: `refactor(design): introduce new design tokens (ink/paper/accent/mono-head)`

---

### Phase 2: レイアウト基盤の刷新（BaseLayout / Header / Footer / MobileMenu / ScrollToTop）

全ページ共通のクロムを先に整える。

**作業内容**:

1. `BaseLayout.astro`
   - フォント読み込みを Phase 1 で整理済み
   - `<body class="min-h-screen flex flex-col">` は維持、ただし背景色は CSS 経由に
   - KaTeX CSS の読み込みは据え置き（優先度低、本改修では触らない）
2. `Header.astro`
   - DESIGN_SPEC §5.2 の通り、ロゴは等幅 `uppercase tracking-[0.14em]`
   - ナビ項目を **`TOP` / `PORTFOLIO` / `BLOG` / `ABOUT`** に変更（`Blog Archive` から `BLOG` へ）
   - active 判定ロジックを正確化（`/b-sky-lab/` は exact、`/b-sky-lab/portfolio.html` と `/b-sky-lab/portfolio/*.html` は prefix 一致で `PORTFOLIO` をアクティブに）
   - 下辺罫線を `rule.soft` に
3. `Footer.astro`
   - 上段にサイトマップ 3列、中段に SNS、下段に著作表示 の3層構造に
   - SNS アイコンの `w-5 h-5` を包む `<a>` に `p-3` で 44px タッチターゲットを確保
   - 著作表示は `© 2026 B-SKY Lab` のみ。`All rights reserved` は削除
4. `MobileMenu.astro`
   - パネル内ナビを等幅 `uppercase tracking-[0.14em] text-sm`、項目間を 1px `rule.soft` で仕切る
   - ESC キーでの close を追加
5. `ScrollToTop.astro`
   - 現行の円形＋青塗りを、矩形＋黒枠＋塗りなしに変更
   - hover で黒塗り反転

**DoD**:

- 全ページのヘッダ・フッタ・モバイルメニュー・スクロールトップが新デザインで表示される
- ヘッダのナビが正しく active 表示される（Top / Portfolio / Portfolio詳細 / Blog / Blog記事 / About の6パターンで目視確認）
- モバイル 375px 幅でハンバーガーが機能する

---

### Phase 3: Hero の新設計

最もユーザーの「AI臭」の印象を変えるフェーズ。

**作業内容**:

1. `src/components/Hero.astro` を全面書き換え
2. DESIGN_SPEC §5.6 の構造に沿って左寄せ非対称レイアウトを実装
   - 上部メタ: `B-SKY LAB / ROBOTICS ENGINEERING PORTFOLIO / EST. 2020`（等幅・小）
   - 主見出し: `B-SKY Lab`（等幅 500、`text-5xl md:text-5xl`）
   - サブ見出し: Noto Sans JP 500 の日本語2行
   - 説明文: 15px サンセリフ、最大 560px
   - CTA は下線付きテキストリンク＋`→` 矢印を2つ（`PORTFOLIO` `ABOUT`）
   - 右側 or 下部に計測系メタ: `LAT 35.68 / LON 139.76 / UPD 2026.04`（暫定値、後日差替え可）
3. 顔アイコンは**ヒーローから除去**、About のみに集約
4. 下辺に 1px `ink.900` の強い罫線
5. 背景は `paper.50` のまま。グラデ・画像背景なし

**DoD**:

- Top を開いた瞬間、顔アイコンや青塗りボタンが消え、等幅の工学的なメタと大きな英語タイポが目に入る
- モバイル 375px / タブレット 768px / デスクトップ 1280px の3サイズで崩れなく表示される
- ユーザーに実装結果の目視確認を依頼できる状態になる（Phase 3 終了時点で一度報告することを推奨）

**後追い保留事項（Phase 3 ラウンドで確定）**:

- Hero 右側（デスクトップで主本文の右横に発生する空白）には、将来的に孔明氏が作例や関連素材を使ったコラージュ画像を配置する意向あり。素材が届くまでは右カラムは意図的に空白のまま維持すること。
- DESIGN_SPEC §5.6.2 に例示されていた数値ダミー（`LAT 35.68 / LON 139.76 / UPD 2026.04`）や、作例・記事件数表示（WORKS / POSTS / Last Updated）は情報価値が薄いと判断して撤去済。再導入しないこと。
- `# 001` 等の装飾的番号も同様に撤去済（ナンバリング対象が存在しないため）。§5.6.3 の3択装飾（`—————` 連続罫／1px 垂直罫線／番号）は素材到着後のコラージュと合わせて再検討する。

---

### Phase 4: PortfolioList / PortfolioCard / PortfolioGrid

ポートフォリオ一覧の主役を `PortfolioList` に移し、カードは補助的な用途に限定する。

**作業内容**:

1. `PortfolioList.astro` の未定義トークンを修正
   - `border-border` → `border-rule-soft`
   - `text-fg` → `text-ink-900`
   - `text-fg-muted` → `text-ink-500`
   - `text-fg-subtle` → `text-ink-300`
   - `text-accent` は継続（トークン再定義済み）
   - `bg-surface-muted` → `bg-paper-100`
   - `tracking-mono` → DESIGN_SPEC で定義済みの `tracking-mono` そのまま使用
   - `font-serif` が残っていれば `font-sans` に変更（セリフは禁止）
   - `ease-out-quart` は Tailwind 標準にないので、`theme.extend.transitionTimingFunction` に `'out-quart': 'cubic-bezier(0.22,1,0.36,1)'` を追加
2. DESIGN_SPEC §5.8 の通り、hover 時に右下サムネを 192×128 px で 300ms フェード＋スライドで登場させる（デスクトップのみ）
3. `PortfolioCard.astro`
   - 枠を `border-rule-soft`、hover で `border-ink-900` ＋ タイトル色 `accent.500`
   - `hover:scale-105` を削除
   - タグ表示を「スラッシュ区切りの平文」に変更（`bg-base-100 rounded px` のピル形状を削除）
   - サムネ左下に `[ROBOT]` 等のカテゴリオーバレイラベルを追加（等幅・白文字・半透明黒地）
4. `PortfolioGrid.astro`
   - `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8` を維持、上端に `border-t border-ink-900` を追加

**DoD**:

- Portfolio index ページ（`/portfolio.html`）で editorial list が正しく表示される
- カテゴリごとにセクション見出し `NO. 01 / ROBOT` `NO. 02 / BOARD` `NO. 03 / GADGET` が表示される
- デスクトップでリスト行を hover すると右下にサムネが現れ、マウスが離れると消える
- モバイルではサムネプレビューは現れず、タイトル下に description が 2行で出る

---

### Phase 5: Timeline / ProfileSection / SnsLinks

About ページの構成要素を新聞式＋平文スタイルに再設計。

**作業内容**:

1. `Timeline.astro`
   - 現行の青ドット＋青ピル＋左ボーダーを完全に廃棄
   - DESIGN_SPEC §5.10 の 12カラムグリッド（年 3 : 本文 9）に書き換え
   - 巨大年号は等幅 `text.3xl md:text.4xl`
   - セクション上端下端に 2px `ink.900` の罫線
   - `events` 配列を `src/content/profile.ts` に切り出し、Timeline.astro は import して使用
2. `ProfileSection.astro`
   - アバター 160px 角、`rounded-full`（本書で唯一許容）、`border border-ink-900`、影なし
   - Skills を**スラッシュ区切りの平文**に変更。`bg-blue-50 text-accent rounded-full` のピルを完全に削除
   - アバター下に等幅メタ `ROBOTICS ENGINEER / FREELANCE / TOKYO, JP`
3. `SnsLinks.astro`
   - 各行を罫線区切りの矩形に変更（`rounded-lg` 削除）
   - アイコン周りの `bg-base-100 rounded-full` を削除
   - hover 時に左 4px `accent.500` バーがスライドイン

**DoD**:

- About ページが「新聞式 Timeline ＋ 平文 Skills ＋ 罫線リスト SNS」で構成される
- 青ピル・丸背景・青ドット系の装飾が1つも残っていない
- `src/content/profile.ts` の編集だけで Timeline のイベントを差替えられる

---

### Phase 6: ページ側の結線（Top / About / Portfolio index / Portfolio detail / Blog archive / Blog post / 404）

各ページの `.astro` を DESIGN_SPEC §6 に従って組み直す。

**作業内容**:

1. `src/pages/index.astro`
   - Hero → RECENT WORK（PortfolioCard 3件）→ SHORT BIO → LINKS → Footer
   - セクション見出しは `NO. 01 / NO. 02 / NO. 03` と命名
   - 現状の「ミニ自己紹介＋SNSグリッド」を SHORT BIO ＋ LINKS の2ブロックに分離
2. `src/pages/about.astro`
   - `max-w-3xl` を `max-w-page` (1120px) に拡張
   - ページ見出しを DESIGN_SPEC §5.14 の形式に（`ABOUT` / `プロフィール・略歴` を縦重ね）
3. `src/pages/portfolio/index.astro`
   - カテゴリタブ `ALL / ROBOT / BOARD / GADGET` を追加（アンカーリンク方式で可）
   - カテゴリごとに `PortfolioList` を使用（`PortfolioGrid` ではなく）
4. `src/pages/portfolio/[slug].astro`
   - メインビジュアルに `border border-ink-900` を追加
   - メタブロックを `DATE / CATEGORY / TAGS / LINKS` の等幅 4カラムに
   - `prose` のカスタマイズを `global.css` または `@layer` で定義
5. `src/pages/blog/index.astro`（または `blog.astro`）
   - 年ごとの新聞式グリッド（年大・記事リスト右）に再構成
6. `src/pages/[...slug].astro`
   - ブログ記事ページの見出し・BlogMeta・prose を新デザインに揃える
   - URL 構造は絶対に変更しない
7. `src/pages/404.astro`
   - `404` を `text-display`（104px）の等幅に、下に日英2言語の見つからない旨、下にホームへのテキストリンク

**DoD**:

- 全ページがビルドされ、`npm run build` が警告なしで完走
- ブログ記事の URL が `/:categories/:year/:month/:day/:slug.html` のまま保持されている（`dist/` ディレクトリを確認）
- 既存41件の記事が全て新デザインで表示される
- `/b-sky-lab/portfolio/bsl-snake.html` 等の5件が正しく表示される

---

### Phase 7: アクセシビリティとパフォーマンスの仕上げ

**作業内容**:

1. コントラスト検査
   - Lighthouse Accessibility スコアを全主要ページで 95 以上にする
   - 不達な箇所は `ink.500` → `ink.700` などで対応
2. フォーカスリング
   - キーボードで Tab 巡回し、全インタラクティブ要素で可視的なリングが出ることを確認
3. タッチターゲット
   - DevTools の Device Toolbar で 375px 表示に切替え、全タップ可能要素が 44×44 以上
4. 画像最適化
   - Hero のメインビジュアルは `loading="eager"` + `fetchpriority="high"`
   - それ以外の画像は `loading="lazy"`
5. `prefers-reduced-motion`
   - `global.css` の設定が効いていることを macOS / Windows の設定を切り替えて確認

**DoD**:

- Lighthouse で Accessibility 95+ / Best Practices 90+ / SEO 90+
- axe DevTools で Critical / Serious の指摘がゼロ

---

### Phase 8: Jekyll 遺物の整理

本改修の最終段階で、Astro に不要となった Jekyll 時代のファイルを削除する。**焦って早いフェーズで消すと既存挙動の比較ができなくなる**ため、最後に回す。

**削除対象**:

- `_config.yml` `Gemfile` `Gemfile.lock`（存在すれば）
- `_layouts/` ディレクトリ全体
- `_includes/` ディレクトリ全体
- `_sass/` ディレクトリ全体
- `css/main.scss`（Jekyll 用）
- ルートの `index.html` `404.html` `feed.xml`
- `_data/` ディレクトリ
- `_tools/` ディレクトリ
- `b_about.md` `c_archives.md` `d_categories.md` `e_tags.md` `f_guestbook.md`（Jekyll の固定ページ）

**残すもの**:

- `_posts/` ディレクトリ（念のため。ただし `src/content/blog/` にコピー済みであれば削除してよい）
- `public/` `src/` `astro.config.mjs` `package.json` `tailwind.config.mjs` `tsconfig.json` `dist/`
- `CLAUDE.md` `DESIGN_SPEC.md` `HANDOFF.md` `REQUIREMENTS.md` `README.md`
- `LICENSE` `favicon.png` `images/`（public/images/ と重複するなら整理可）
- `.github/` `.gitignore`

**DoD**:

- `npm run build` と `npm run preview` が通る
- 既存URL（ブログ41件 + ポートフォリオ5件）の全てが 200 応答を返す
- リポジトリ直下が Astro プロジェクトとして整った状態になっている

---

## 3. 途中でユーザー孔明氏に確認すべきポイント

以下の判断が必要な場面では、**Claude Code は自走せず、ユーザーに伺いを立ててください**。

1. **Phase 3 終了時**: Hero の新設計を一度見せる。色味・フォント・レイアウト・英語コピーが想定通りか
2. **Phase 4 終了時**: PortfolioList の editorial 表示が意図通りか、hover 挙動は過剰でないか
3. **Phase 5 終了時**: Timeline の新聞式・Skills 平文の見栄え
4. **アクセント色の微調整が必要そうな時**: `#0B4FAD` が実画面で暗すぎる／明るすぎると感じたら、別候補を提示して選ばせる
5. **Jekyll 遺物の削除範囲**: Phase 8 に入る前に削除リストをユーザーに確認

---

## 4. 着手してはいけない範囲

以下は今回の改修対象外です。勝手に触らないでください。

- **既存ブログ記事41件の本文と frontmatter**（`src/content/blog/*.md`）
- **コンテンツ追加**（新規記事・新規作例）
- **GitHub Actions ワークフロー**（現存しなければ別途依頼として扱う）
- **依存パッケージのメジャー更新**（`astro` `tailwindcss` など）
- **カスタムドメイン対応**（REQUIREMENTS §4.1 で不採用）
- **検索機能・コメント機能・ニュースレター機能**（REQUIREMENTS に無い）

---

## 5. 作業報告のフォーマット

各フェーズ完了時は、ユーザー孔明氏に以下の形式で短く報告してください。

```
## Phase N 完了

### 実施内容
- xxx
- xxx

### 変更ファイル
- src/xxx
- src/xxx

### 確認してほしいこと
- URL 1
- URL 2

### 既知の課題（あれば）
- xxx
```

---

## 6. 緊急時の撤退手順

万一デザインが大きく破綻して戻せなくなった場合は、以下を実施してください。

1. `git stash` で作業中の変更を退避
2. 直近の安定コミットまで `git reset --hard` で戻す
3. ユーザー孔明氏に状況を報告し、指示を仰ぐ

**強制 push（`git push --force`）は絶対にしないこと**。`gh-pages` ブランチは GitHub Pages の配信元なので、破壊的操作は避ける。

---

## 7. 完了判定

すべてのフェーズが完了し、以下を満たした時点で本引き継ぎを「完了」とする。

- [ ] `npm run build` がエラー・警告なしで完走
- [ ] 全ページで Lighthouse Accessibility 95+
- [ ] 既存ブログ記事41件の URL が全て 200 応答
- [ ] ポートフォリオ作例5件の URL が全て 200 応答
- [ ] `DESIGN_SPEC.md` §3 の禁じ手が1つも残っていない（grep で `rounded-full` `rounded-lg` `bg-blue-` `hover:scale-` `shadow-md` `shadow-lg` を確認）
- [ ] Hero・PortfolioList・Timeline の新デザインがユーザー孔明氏の目視承認を得た
- [ ] Jekyll 遺物が削除され、リポジトリ直下が整理されている

---

## 改訂履歴

| 日付 | 版 | 変更者 | 変更概要 |
|---|---|---|---|
| 2026-04-18 | 1.0 | 孔明 / Cowork | 初版作成 |
