---
name: create-portfolio
description: ポートフォリオ作例の .md を `src/content/portfolio/` に新規追加，または既存作例に追記する際のルール集．frontmatter 仕様・本文テンプレート・画像配置・リンク記法・禁じ手・チェックリストを定める唯一の一次情報源．
---

# create-portfolio skill

本 skill は `src/content/portfolio/` 配下に作例の `.md` を追加・追記する際の手順と制約を定めた**唯一の一次情報源**です．ユーザー自身・Claude Code・将来の貢献者いずれもが，本書一枚を見ればフロントマター書式・本文構造・画像配置・リンク記法を再現でき，デザイン仕様書の禁じ手を踏まずに済むことを目的とします．

Claude Code が本 skill を自律的に呼び出す条件と，ユーザーが直接 `.md` を編集する際のリファレンスとしての読み方を以下に示します．

---

## 0. この skill の起動条件（Claude Code 向け）

以下のいずれかに該当したら，本書の手順に従って作業してください．

- ユーザーが「ポートフォリオに作例を追加して」「新しい作例を作って」と依頼した
- `src/content/portfolio/*.md` を新規作成または追記する作業が発生した
- 既存作例の frontmatter・本文・画像・`links` を改修する作業が発生した
- ユーザーが明示的に `/create-portfolio` を呼び出した

ユーザーが直接 `.md` を書く場合は，本書を上から読み §11 のテンプレートをコピーして使ってください．

---

## 1. 上位ドキュメントとの関係

- **上位ドキュメント**:
  - `docs/REQUIREMENTS.md` §4.4（`.md` 編集体制），§4.5（既存ブログURL保持），§5（コンテンツ構成）
  - `docs/DESIGN_SPEC.md` §3（禁じ手），§5.7〜§5.8（PortfolioCard/List），§5.14（セクション見出し），§6.4（Portfolio detail ページ），§6.4.1（prose スタイル）
  - `CLAUDE.md`「絶対に守る制約」全般，特に §2（BASE_URL の一貫性），§3（`.md` だけで追加できる体制），§6（禁じ手）
- **本 skill で決めること**: frontmatter 書式 / 本文テンプレート / 画像配置 / リンク記法 / 新規・追記時のチェックリスト
- **本 skill で決めないこと**: 作例ごとの文章スタイル・内容選定・スペック項目の取捨選択（コンテンツ判断はユーザーの裁量）

---

## 2. ファイル配置と命名

| 項目 | ルール |
|---|---|
| 本体 | `src/content/portfolio/{slug}.md` |
| slug | 小文字ケバブケース（例: `bsl-droid`, `feetech-servo-if-board`）．半角英数とハイフンのみ |
| 画像 | `public/images/portfolio/{slug}/` 配下に配置 |
| サムネ固定名 | `public/images/portfolio/{slug}/cover.jpg`（frontmatter `thumbnail` から参照） |

**slug 設計の注意**:
- 既存 slug と衝突しないこと．既存は `bsl-snake` `bsl-balancer` `bsl-droid` `feetech-servo-if-board` `dynamixel-servo-if-board` `wireless-split-keyboard` `m5core2-dynamixel-wizard`
- 将来の URL（`/portfolio/{slug}.html`）にそのまま露出する．リネームは実質不可と考える
- 予約語: `index`（一覧ページのパス衝突）は使わない

---

## 3. Frontmatter 書式

`src/content/config.ts` の zod スキーマに準拠．以下の項目を YAML frontmatter に記述する．

| 項目 | 型 | 必須 | 書式・注意 |
|---|---|---|---|
| `title` | string | ✓ | 日本語タイトル．**愛称を付ける場合は `[ ]` で囲み，英語名の後ろに半角スペース 1 個を空けて配置する**（例: `ヘビ型ロボット BSL-Snake [ｽﾈｰｸﾁｬﾝ]`）．詳細は §3.3 |
| `titleEn` | string | ✓ | 英語タイトル．詳細ページ見出し下・カード英語行に使用 |
| `description` | string | ✓ | 一文，80 字目安．カード・OG description に使う |
| `descriptionEn` | string | ✓ | 一文，英語．英語 OG は現状未配信だが将来を見越して必須 |
| `category` | `'robot' \| 'board' \| 'gadget' \| 'software'` | ✓ | 4 カテゴリの enum．**拡張手順は §3.2 を参照（更新すべきファイルは 6 箇所）** |
| `thumbnail` | string | ✓ | **絶対パス**で記述: `/b-sky-lab/images/portfolio/{slug}/cover.jpg`．プレースホルダ（`/b-sky-lab/images/icon_mini.jpg`）は初期追加時のみ一時許容 |
| `date` | date | ✓ | `YYYY-MM-DD` 形式．公開日・完成日・初イベント披露日のいずれか固定運用 |
| `tags` | string[] | optional | 4〜6 件．PortfolioCard は最大 4 件，PortfolioList は最大 3 件をスラッシュ区切りで表示 |
| `links` | `{label, url}[]` | optional | GitHub / 関連ブログ / 外部発表ページ．URL が `http` 開始なら新規タブ＋`↗`自動付加 |
| `order` | number | optional | カテゴリ内の**昇順**表示順．未指定=999（末尾）．同値がある場合は `date` 降順で並ぶ |

### 3.1 よくある事故

- `date` を文字列のまま書いても zod が `z.coerce.date()` で強制変換するが，YYYY-MM-DD 形式を厳守
- `category` の enum 外値はビルド時にエラー（`ZodEnum`）
- `thumbnail` の BASE_URL（`/b-sky-lab`）を落とすと 404．ローカル `npm run dev` でも同じ
- `links.url` に内部パスを書く場合は `/b-sky-lab/...` 必須．相対パスにすると `.html` 化で壊れる
- プレースホルダ `thumbnail: /b-sky-lab/images/icon_mini.jpg` から作例専用 `cover.jpg` へ差し替えるときは，**先に `public/images/portfolio/{slug}/cover.jpg` を配置してから frontmatter を書き換える**．逆順だとビルドやローカル開発で一時的に 404 を踏む

### 3.2 カテゴリを追加する手順

カテゴリ enum を広げるときは **enum とラベル・UI の整合を保つため，以下 6 箇所を同一コミット内で更新する**．どれか 1 つでも忘れるとビルドは通るがカード表示が `undefined` になる．

| # | ファイル | 変更箇所 |
|---|---|---|
| 1 | `src/content/config.ts` | `z.enum([...])` にキー追加 |
| 2 | `src/pages/portfolio/[slug].astro` | `categoryLabels` Record に大文字ラベルを追加 |
| 3 | `src/pages/portfolio/index.astro` | `categories` 配列末尾に `{ key, label }` を追加．同時に，カテゴリ数が変わると一覧グリッドの段組が乱れるため `grid` 系の Tailwind クラスを必要に応じて調整 |
| 4 | `src/pages/index.astro` | `categoryOrder` 配列末尾にキー追加，`categoryLabels` Record に大文字ラベル追加．トップページの代表作グリッドは `grid-cols-N` に N が依存するため，カテゴリ数に合わせて `sm:grid-cols-2 lg:grid-cols-N` を見直す |
| 5 | `src/components/PortfolioCard.astro` | Props の union 型にキーを追加，`categoryLabels` Record に大文字ラベルを追加 |
| 6 | `src/components/PortfolioList.astro` | `categoryLabels` Record に大文字ラベルを追加 |

**ラベル表記**:
- `portfolio/index.astro` の `categories` ラベルは頭大文字（例: `'Software'`）．一覧グループ見出し用
- それ以外の `categoryLabels`（`[slug].astro` / `index.astro` / PortfolioCard / PortfolioList）は全て大文字（例: `'SOFTWARE'`）．カード右上などのモノスペース・アッパーケース表示用

**カテゴリ追加のコミット分離**: カテゴリ基盤追加とコンテンツ追加（作例 `.md`）は別コミットに切る．インフラ変更と作例変更が混ざるとリバート容易性が落ちる．

### 3.3 タイトル愛称の書式

robot カテゴリの作例では，**英語名の後ろに半角スペース 1 個を空けて `[ 愛称 ]` を付ける**運用に統一する．愛称を持たない作例は角括弧ごと省略．board / gadget / software カテゴリは愛称運用がほぼ無いため，必要になった場合のみ同じ書式で付ける．

**書式**: `{日本語名} {English Name} [{愛称}]`

**例**:
- `ヘビ型ロボット BSL-Snake [ｽﾈｰｸﾁｬﾝ]` — 半角カタカナ愛称
- `対向二輪型倒立振子 BSL-Balancer [ﾀｲﾘﾝﾁｬﾝ]` — 半角カタカナ愛称
- `二脚ロボット BSL-Droid [青舶/AOBA]` — プロジェクト名（漢字／ローマ字併記）を `/` で区切って 1 組に
- `2 リンクアーム型ペンプロッタ BSL-Plotter` — 愛称なし（角括弧ごと省略）

**細則**:
- `[` の直前に半角スペース 1 個．`]` の後に余計な文字を付けない
- 角括弧内で区切りを入れる場合は**半角スラッシュ `/` を区切り記号**として使う．全角スラッシュ `／` や空白区切りは使わない
- `titleEn` は英語側の独立フィールドであり，`[ ]` を重複させない（必要なら英語側も `BSL-Droid [AOBA]` のように同じ書式で統一する．新規追加時は本節に準ずる）
- 愛称の文字種に制約はない（半角カタカナ・漢字・ローマ字のいずれも可）．ただし視認性のため読み 4〜8 字程度に抑えるのが目安

**変更時の影響範囲**: `title` は URL ／ slug に影響しないため，既存作例の愛称書式を後から変更しても外部リンクは壊れない．カード表示（`PortfolioCard.astro`）・一覧（`PortfolioList.astro`）・詳細ページ `h1`（`portfolio/[slug].astro`）の見た目だけが切り替わる．

---

## 4. 本文レンダリング仕様

- **レンダラ**: `src/pages/portfolio/[slug].astro` が `item.render()` で Content コンポーネント化し，`<div class="prose prose-bsl">` でラップして描画
- **MDX 非対応**: 生 Markdown のみ．JSX・カスタムコンポーネントの挿入不可
- **画像クリックで拡大表示（lightbox）**: `[slug].astro` が `medium-zoom` を `.prose img, [data-zoomable]` に対して呼ぶため，`.md` 内の全画像と冒頭のメインビジュアルがクリック／タップで拡大表示される．`.md` 側で別途リンクラップや拡張記法を書く必要はない．拡大時のオーバーレイ／クローン画像が他の要素の下に潜らないよう，`src/styles/global.css` で `.medium-zoom-overlay { z-index: 60 }` ／ `.medium-zoom-image--opened { z-index: 61 }` を明示している（header z-30 / scroll-to-top z-40 / mobile-menu-panel z-50 を上回る指定）．新しい固定要素を追加するときは z-index 60 未満に収めてズーム表示を遮らないこと
- **prose スタイル**: `DESIGN_SPEC.md` §6.4.1 に準拠
  - 本文: `font.sans` / `text.base` / `ink.900` / line-height 1.85
  - h2: `sans 700 text.2xl`，前 48px 後 16px
  - h3: `sans 700 text.xl`
  - リンク: `accent.500`，下線なし，hover で下線
  - インライン code: `font.mono`，背景 `paper.100`
  - 引用: 左 2px `ink.900` 罫線，斜体にしない
  - 画像: 上下 24px マージン，影なし，`radius.none`，幅 100%

### 4.1 許可する Markdown 記法

- 見出し `##` `###`（`#` はページ h1 と衝突するため使わない）
- 箇条書き `-` / 番号付き `1.`
- 強調 `**bold**`（斜体は日英混在で崩れるため避ける）
- インラインコード `` `code` `` / コードブロック ```` ``` ````
- 表（GFM）
- 画像 `![alt](path)`
- 引用 `>`
- リンク `[text](url)`
- **数式**（`remark-math` + `rehype-katex` が `astro.config.mjs` で有効化済）．構文ルール:
  - **インライン数式** は `$...$` で囲む．段落中に自然に混ざって良い（例: `$\theta_1$ は x 軸と $j_1$-$j_2$ を結ぶ直線が成す角度`）
  - **ディスプレイ数式** は `$$` を**行頭・行末に単独で置き**，中身は別行に書く．`$$\begin{align}...\end{align}$$` のように 1 行に詰め込むと remark-math がブロック扱いにせず崩れる．ブロックの前後に**空行**も入れる（他のブロック要素と同じ扱い）．参照実装は `src/content/blog/2021-08-07-DH-method.md`．書式例:

    ```markdown
    次式で与えられます．

    $$
    \begin{align}
    \theta_1 &= \arctan\left(\frac{y}{x}\right) - \arccos\left(\frac{{L_1}^2-{L_2}^2+(x^2+y^2)}{2L_1L_2}\right) \\
    \theta_2 &= \pi - \arccos\left(\frac{{L_1}^2+{L_2}^2-(x^2+y^2)}{2L_1L_2}\right)
    \end{align}
    $$

    ここで，
    ```
  - KaTeX がサポートする LaTeX マクロのみ利用可（`\begin{align}` / `\frac` / `\arctan` / `\arccos` / `\theta` / `\boldsymbol` 等）．`\require{...}` 等の MathJax 専用命令は使えない
- **YouTube / Vimeo の iframe 埋め込み**（既存ブログでも採用済の記法）．レスポンシブ化のため `style="width:100%; max-width:560px; aspect-ratio:16/9; height:auto;"` を付ける運用とする．例:

  ```html
  <iframe src="https://www.youtube.com/embed/{video-id}" title="{動画タイトル}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%; max-width:560px; aspect-ratio:16/9; height:auto;"></iframe>
  ```
- **Twitter（X）blockquote 埋め込み**（§12.6 参照．`platform.twitter.com/widgets.js` は `[slug].astro` で読み込み済）

### 4.2 禁止する記法

- 上記以外の任意の `<div>` や JSX ブロック（汎用 HTML を勝手に挿入しない）
- 独自 class 付与（`{.foo}` のような attribute syntax）
- 絵文字装飾（本文内で絵文字アイコンを見出し・箇条書きに使わない）
- `<br>` による改行（段落で分ける）

### 4.3 文章スタイル（表記統一）

**句読点は全角カンマ `，` と全角ピリオド `．` で統一する．全角読点 `、` と全角句点 `。` の使用を禁止する．**

- 理由: 工学系テクニカルライティングで一般的な JIS 規格準拠の表記に揃え，本文・見出し・frontmatter の `title` `description` まで一貫させるため
- 対象: 本文プロース，frontmatter の日本語文字列（`title` `titleEn` を除く固有名詞内の文字はそのまま），見出し補足
- 例外:
  - **コードブロック（```` ``` ````）内とインラインコード（`` ` ``）内**: 原文のまま（コメント・文字列リテラルを含め触らない）
  - **URL 内・ファイルパス内**: そもそも `，` `．` も含めない
  - **第三者引用の原文**: Twitter 埋め込みの元ツイート本文・他者投稿のキャプション等，引用として扱う文字列は原文通り（ただし作例側で添えた解説文は本ルール適用）
- 置換マッピング: `、` → `，` / `。` → `．`
- 既存作例の修正は skill 改訂時に一括適用済み．新規作例は本節に従って最初から `，` `．` で書く

---

## 5. 推奨本文テンプレート

以下をスケルトンとして使い，作例の性質に応じて節を増減する．空の節は削る．

コピペ用の雛形ファイルは `.claude/skills/create-portfolio/template.md` に独立配置してあるので，新規作例はそちらをコピーして開始する．

### 5.1 節ごとの書くこと・書かないこと

- **概要**: description を繰り返してもよいが，少し肉付けする．「何を／どうやって／誰向けに作ったか」の輪郭まで．技術用語の解説はここでは深追いしない．直下に cover 相当の代表画像を 1 枚置く
- **推しポイント**: 作品の「見どころ・魅力」を**見る側視点で** 3〜5 項目の短い箇条書きで示す．制作者の動機（コンセプト）や実装の深掘り（技術的なポイント）とは役割を分け，1 項目 1 行で冗長な説明を書かない．読み手のフックとして概要直後に置く
- **コンセプト**: 「なぜ」「何を目指すか」に絞る．スペックは書かない．箇条書きで「**キーフレーズ** — 一文補足」の書式で統一する
- **主要スペック**: 数値・型番・ライブラリ名を表で．robot / board / gadget / software の性質に応じて行を組み替え，文中で同じ情報を繰り返さない．推奨行は template.md を参照．`software` カテゴリの場合は**対応 MCU / フレームワーク・ビルド環境 / 主要ライブラリ（バージョン付き） / 対応プロトコル or 対応サーボ / 必要ハードウェア / UI 構成 / ライセンス / リポジトリ状態**の行を中心に組む（ハードウェア行を無理に埋めず，ソフトが何に依存しているかを明示する）
- **技術的なポイント**: 箇条書きで 3〜6 項目．「**太字キーワード**: 1〜3 文で深掘り」の書式で揃える．複数観点があるときは箇条書きを 2 ブロックに分け，間に詳細画像を挟む
- **開発の経緯**: 時系列の節目（着想／試作 v0・v1／現行版）を書く．日付は `YYYY-MM-DD` か `YYYY-MM` で揃える．イベント履歴はここに混ぜない
- **イベント出展履歴**: 展示・登壇・寄稿の対外活動のみ．時系列方向はサイト内で統一し，**昇順（古い順）** で揃える運用．該当が無ければ節ごと削る
- **参考**: 文献・動画・外部制作物の言及のみ．`links` に入れた GitHub／関連ブログ／相互リンクはここで再掲しない．**各エントリは一次情報の URL を持っているのが原則**なので，タイトル部分を Markdown リンク `[タイトル](URL)` 記法でハイパーリンク化する．URL が無い書籍・口頭発表などはリンクなしで構わないが，Web 上に一次情報が存在するのにプレーンテキストのまま残さないこと．書式例:<br>`- ROBOTIS [『DYNAMIXEL Wizard 2.0』公式ドキュメント（e-manual）](https://emanual.robotis.com/docs/en/software/dynamixel/dynamixel_wizard2/) — 本ツールが機能を切り出した一次情報源`<br>無ければ節ごと削る

---

## 6. 画像の取り扱い

### 6.1 配置

```
public/images/portfolio/{slug}/
├── cover.jpg          # thumbnail 専用。aspect-[16/9] メインビジュアルにフィット
├── 01_overview.jpg    # 本文用。連番 + 用途を示す短いサフィックス
├── 02_mech.jpg
└── …
```

### 6.2 加工ルール

| 項目 | 推奨値 |
|---|---|
| 長辺 | 1600px 以下 |
| 形式 | JPEG（品質 85%）または WebP |
| ファイルサイズ | 1 枚 500KB 以下 |
| カラープロファイル | sRGB |
| 命名 | `cover.jpg` 固定 / 本文用は `NN_suffix.jpg`（NN は 2 桁連番） |

- slides 由来の PNG は**そのまま置かず** JPEG/WebP に変換して配置する
- cover は詳細ページのメインビジュアル（`aspect-[16/9]`）にフィットする構図を選ぶ
- PortfolioCard 側は `aspect-[4/3]` で object-cover されるので，cover 画像は上下に切れても破綻しない構図が望ましい

### 6.3 本文内参照

絶対パスで書く:

```markdown
![機体全体像](/b-sky-lab/images/portfolio/bsl-droid/01_overview.jpg)
```

- `BASE_URL` を落とさない
- 相対パス（`../../../images/...`）は動くが，将来の配置替えに弱いので非推奨

### 6.4 著作権

- 自作画像・自身の撮影写真前提．第三者の著作物を含める場合は引用要件（出典明示・改変なし）を満たすこと
- Disney Research 等の論文由来の図は直接貼らず，**文献情報のみ記載**して原著を参照してもらう運用

### 6.5 SNS アプリ UI オーバーレイ画像の禁止

pptx に貼り込まれているデモ動画のキャプチャの中に，**TikTok / X (Twitter) / Instagram などの SNS アプリ UI（ハート・コメント・シェア・ブックマーク等のアイコンや残り再生時間バー）が画面に重なった状態のスクリーンショット**が混じっていることがある．これらは作例本体の見た目から離れたノイズになり，ポートフォリオの視覚トーンを乱すため**採用しない**．

- 判定: 画像端や右側にハート／吹き出し／ブックマーク／いいね数などの SNS UI が写っているもの
- 対処: §12.3 Step 3 と同等に staging の `.excluded/` へ移動し `exclusion_log.md` に記録する．代替として SNS UI の写っていない素のキャプチャやスタジオ撮影写真を選ぶ
- 例外: ツイート埋め込み（§12.6 の blockquote 経由）として作例側で意図的に引用する場合は，画像ではなく blockquote として扱う

---

## 7. リンク記法

### 7.1 frontmatter `links`

```yaml
links:
  - label: "GitHub"
    url: "https://github.com/kim-xps12"
  - label: "関連ブログ記事"
    url: "/b-sky-lab/technology/2023/05/31/feetech_serial_board.html"
  - label: "関連作例（BSL-Balancer）"
    url: "/b-sky-lab/portfolio/bsl-balancer.html"
```

- 外部リンク（`http` 開始）: 詳細ページ側で `target="_blank" rel="noopener noreferrer"` と `↗` が自動付加される
- 内部リンク: `/b-sky-lab/` 起点の絶対パス
- ブログ記事 URL: `/b-sky-lab/:categories/:year/:month/:day/:slug.html`（**REQUIREMENTS §4.5 の不変URL**）
- 作例間相互リンク: `/b-sky-lab/portfolio/{slug}.html`

### 7.2 本文内リンク

- 内部リンクは `links` に入れ，本文で再掲しない（情報の二重化を避ける）
- 本文内で参照する必要があるのは，節の流れで名指ししたい関連文献・動画など
- 外部リンクは本文内に書いてもよいが，リンクラベルは文脈で意味が通るようにする

### 7.3 BOOTH 頒布品を扱う場合

作例の一部を BOOTH で頒布している場合，description / links / 本文に以下のルールで盛り込む．

- **デフォルトは「完成品」頒布を前提とする**．B-SKY Lab の BOOTH 出品は基本的に完成品（組み立て・動作確認済み）で，部品未実装基板・キット形態は例外
- **description** 末尾に頒布状況を一文で添える．例: `…MIT で公開＋ BOOTH で頒布中．`．ライセンスを公開していないものは「MIT で公開＋」を省略可
- **links** に BOOTH 商品ページを以下の書式で追加．完成品頒布なら `(完成品を頒布中)`，例外時のみ `(部品未実装基板を頒布中)` などを明記:

  ```yaml
  - label: "BOOTH（完成品を頒布中）"
    url: "https://b-sky-lab.booth.pm/items/{id}"
  ```

- **本文の「主要スペック」表**に `頒布` 行を設け，頒布形態・価格・発送目安を 1 行にまとめる（例: `BOOTH にて完成品（￥2,000，発送目安は入金から 4 日以内）`）
- **本文の「開発の経緯 / 頒布」節**で，BOOTH での頒布開始時期と URL を時系列に 1 項目として残す
- 例外的に部品未実装・キット形態で頒布する場合のみ，上記 3 箇所すべてで「部品未実装基板」「組立要」等の条件を明示し，購入者の誤認を防ぐ

---

## 8. 禁じ手（DESIGN_SPEC §3 / CLAUDE.md §6 の再掲）

ポートフォリオ本文・画像選定で犯してはならない項目:

- Tailwind 標準の `blue-*` `sky-*` `cyan-*` `indigo-*` を直接使う記述（本文に class 付与自体が禁止）
- `rounded-lg` 以上の角丸，`rounded-full`（アバター以外）
- `hover:scale-*` でカード・画像を拡大
- `shadow-md` 以上のドロップシャドウの常用
- ふわっとグラデ背景
- ピル型タグ・タグ背景色（タグはスラッシュ区切り平文のみ）
- 絵文字アイコンの装飾利用
- 本文で `#a3a3a3` 相当の薄い色の文字
- 画像内でも過度なグラデ・ドロップシャドウは避ける（構図・実機写真ベース）

---

## 9. 新規作例追加チェックリスト

- [ ] slug が小文字ケバブケースで既存と重複していない
- [ ] frontmatter の必須項目（`title` `titleEn` `description` `descriptionEn` `category` `thumbnail` `date`）が全て埋まっている
- [ ] `category` が enum（`robot`/`board`/`gadget`）内
- [ ] `thumbnail` が実在する画像パス（`/b-sky-lab/images/portfolio/{slug}/cover.jpg`）
- [ ] `date` が `YYYY-MM-DD` 形式
- [ ] `order` を付ける場合，同カテゴリ内で既存 order と競合しない
- [ ] `tags` は 4〜6 件以内，カード表示（最大 4）で破綻しない短さ
- [ ] 本文が §5 のテンプレートに沿っている（不要な節は削除済み）
- [ ] 画像が `public/images/portfolio/{slug}/` に配置され，`cover.jpg` が存在
- [ ] 画像は JPEG/WebP，長辺 1600px 以下，500KB 以下を目安に最適化済み
- [ ] 本文で §4.2 の禁止記法を使っていない
- [ ] 本文で §8 の禁じ手に抵触していない
- [ ] 採用画像に §6.5 の SNS UI オーバーレイ（TikTok / X / Instagram のハート・コメント・シェア等）が写り込んでいない
- [ ] `npm run build` が警告なく通る
- [ ] `npm run dev` で `/b-sky-lab/portfolio/` 一覧と `/b-sky-lab/portfolio/{slug}.html` 詳細を目視確認
- [ ] リンク（GitHub・関連ブログ・相互リンク）が 404 にならない

---

## 10. 既存作例追記チェックリスト

- [ ] frontmatter の `title` `date` `order` を**変更していない**（既存URLと一覧順序の維持）
- [ ] `description` は初見で読まれる要約のまま，抽象化しすぎていない
- [ ] 追記する本文が §5 のテンプレート順に沿って挿入されている
- [ ] 画像を追加する場合，`public/images/portfolio/{slug}/` 配下に追加し，命名規則に従っている
- [ ] 相互リンクを `links` に追加する場合，ラベルと URL が既存の書式と揃っている
- [ ] `npm run build` が警告なく通る

---

## 11. テンプレート雛形の場所

コピペ用の雛形は `.claude/skills/create-portfolio/template.md` に独立ファイルとして配置している．新規作例はこれを `src/content/portfolio/{slug}.md` にコピーし，`{placeholder}` を埋めて使う．

---

## 12. 一次情報源からのブラッシュアップ手順

既存ポートフォリオ作例を一次情報源に基づいて書き直すためのワークフロー．§2〜§11 は新規追加手順，本節は既存作例の再構成を扱う．**一次情報源の種類はユーザ指示に従って選ぶ**（複数併用も可）．情報源ごとに抽出手段は分岐するが，抽出後の §5 構成での執筆・画像配置・検証・コミットは共通．

- §12.1〜§12.6: **slide（pptx）**を一次情報源とする場合
- §12.7: **GitHub リポジトリ**（README + 画像）を一次情報源とする場合

以下は slide (pptx) を情報源とする場合の前提ツールと手順．

### 12.1 前提ツール

| 用途 | ツール | 備考 |
|---|---|---|
| 依存管理・実行 | `uv` | PEP 723 インラインメタデータで python-pptx / Pillow を自動解決．初回実行時にキャッシュ生成 |
| pptx パース | Python `python-pptx` | スライド順序・テキスト・スピーカーノート・画像を構造化取得 |
| 画像変換 | Python `Pillow` | PNG → JPEG 変換，長辺 1600px へのリサイズ |
| 抽出スクリプト | `.claude/skills/create-portfolio/extract_pptx.py` | 整備済み．実装仕様は §12.5 を参照．shebang `#!/usr/bin/env -S uv run --script` |

**採用根拠**: `python-pptx` はスライド順とシェイプ種別（text / picture / notes）を保ったまま抽出でき，`unzip` で XML 直読みするより堅牢．`libreoffice --convert-to pdf` → PDF 抽出はテキスト／画像の対応が崩れるため避ける．依存解決は `uv` に統一し，`pip install` を直接使わない（PEP 723 スクリプト形式のため `uv run <script>` で完結）．

### 12.2 slide と作例の対応表

| slide ディレクトリ | 想定 slug | 備考 |
|---|---|---|
| `20230510_Osaki_Speech` | `bsl-snake` | 研究背景・理論の深掘り |
| `20230729_StackChan_HBD2023` | `bsl-snake` | Stack-Chan 顔搭載経緯 |
| `20231014_MFTokyo2023` | `bsl-snake` | 開発記録（klipper 勉強会 MFT 宣伝）のみ採用．`おしながき` `申し込み` はスキップ |
| `20231105_NT_Tokyo2023` | — | おしながき（**スキップ**） |
| `20240714_StackChan_HBD2024` | `bsl-balancer` | 開発記録 |
| `20240907_NT_Tokyo2024` | — | おしながき（**スキップ**） |
| `20240915_MFTokyo2024` | — | 申し込みのみ（**スキップ**） |
| `20250712_StackChan_HBD` | `bsl-droid`（要確認） | 初回実行時にスライド冒頭で判定し本表を更新 |
| `20250906_NT_Tokyo2025` | — | おしながき（**スキップ**） |
| `20251004_MFTokyo2025` | — | おしながき（**スキップ**） |
| `20260314_RobotMakers_Talk` | 複数の可能性 | 初回実行時にスライド構成を確認し，作例ごとに分割して扱う |

- `おしながき` `申し込み` を含むファイル名は**原則無視**．ただしイベント名・日付は `イベント出展履歴` 節の一次情報としてディレクトリ名から機械的に拾う
- 「要確認」のセルは初回ブラッシュアップ時にスライド冒頭を見て確定し，本表を必ず更新

### 12.3 実行手順

#### Step 1: 対象 slide の確定

- §12.2 に従い対象 slug に紐づく pptx を全列挙
- 時系列順に並べる（古い → 新しい）
- 「要確認」セルがあれば `pptx` の冒頭 1〜3 枚を視認して slug を確定し，対応表を更新

#### Step 2: pptx → staging 抽出

```bash
uv run .claude/skills/create-portfolio/extract_pptx.py path/to/event/deck.pptx
```

`python` を挟む `uv run python <script>` 形式は PEP 723 メタデータが読まれないため使わない．初回実行時に `uv` が `python-pptx` / `Pillow` / `pymupdf` を自動導入し，以降はキャッシュから起動する．

出力構造:

```
slide/.extracted/{event-dir}/{pptx-stem}/
├── text.md              # スライド順に h2 で本文テキスト＋スピーカーノートを連結
├── images/
│   ├── {pptx-stem}_01.jpg
│   ├── {pptx-stem}_02.jpg
│   └── …
├── image_map.md         # スライド番号 → 抽出画像 → 周辺テキスト抜粋の対応表
├── slides/              # pptx と並置された {pptx-stem}.pdf があれば各ページを
│   ├── slide_01.jpg     # slide_NN.jpg として長辺 1600px で書き出し
│   └── …
├── slides_map.md        # スライド番号 → 合成画像 → タイトル の対応表
└── exclusion_log.md     # Step 3 で生成
```

- 画像命名は **pptx のファイル名ステム + スライド内画像出現順の 2 桁連番**（`images/` 側）
- スライド合成画像は `slide_NN.jpg`（`slides/` 側）
- 画像変換ルールは §6.2 準拠（JPEG/WebP，長辺 1600px，品質 85）
- pptx 内 PNG は JPEG へ自動変換．元が JPEG/WebP ならフォーマット保持＋長辺リサイズのみ
- EMF/WMF など Pillow が開けないベクタは警告を出して `.excluded/` 側へ寄せる
- **sidecar PDF**: pptx と同じディレクトリに同名 `.pdf` を置くと `slides/` が生成される．pptx 編集時に PDF もエクスポートして並置する運用前提

#### Step 3: 第三者画像の除外

- Claude が `images/` を視認
- 論文由来（Disney Research 等）・他者作品の写真・明らかな一般フリー素材を判定
- **§6.5 の SNS UI オーバーレイ画像（TikTok / X / Instagram のハート・コメント・シェア・ブックマーク・残り再生バー等が写ったキャプチャ）も除外対象**．自作デモであっても SNS UI が画面に焼き付いている画像は採用しない
- 除外対象を `slide/.extracted/{event-dir}/{pptx-stem}/.excluded/` へ移動
- `exclusion_log.md` に `| ファイル名 | 除外理由 | 推定出典 |` 形式で記録
- 判定が曖昧なものは**除外側に倒す**（後から戻せる運用）

#### Step 4: 情報統合（Case A: 全 slide 統合）

対象 slug に複数 pptx がある場合:

- 全 `text.md` を通読し差分・重複を整理して 1 本に統合
- **最新スライドを主，過去スライドを補助**
- 開発の経緯は全スライドの時系列を連結
- 技術的なポイントは最新ドラフトを軸に，過去スライドで抜けている論点があれば補強
- 既存 `src/content/portfolio/{slug}.md` の本文は**参考扱い**（Case B）．frontmatter の扱いは以下:
  - **維持**: `title` `titleEn` `date` `order`，`thumbnail` の固定名 `cover.jpg`
  - **更新可**: `description` `descriptionEn` `tags` `links`

#### Step 5: 画像の選定・命名・配置

- staging から採用分を `public/images/portfolio/{slug}/` へコピー
- 命名は §6.2 準拠（staging 側の `{pptx-stem}_NN.{ext}` は意味ラベルへリネーム）:
  - `cover.jpg`（既存があれば差替え検討．ユーザ未提供の段階では据え置き）
  - `01_overview.jpg` `02_mech.jpg` `03_electronics.jpg` `04_prototypes.jpg` …
- 不採用画像は staging に残置（将来の再ブラッシュアップ候補）

#### Step 6: 本文を §5 構成に沿って再構成

- §5 節順（概要 → 推しポイント → コンセプト → 主要スペック → 技術的なポイント → 開発の経緯 → イベント出展履歴 → 参考）で書く
- 画像参照は §6.3 の絶対パス記法
- `イベント出展履歴` は `slide/` のディレクトリ名（日付 + イベント名）を昇順（古い順）で列挙し，各 slide の速報性・役割も一言添える

#### Step 7: 検証

- §9 新規追加チェックリストを適用（全書き直しのため新規準拠）
- `npm run build` が警告なく通ることを確認
- `npm run dev` で `/b-sky-lab/portfolio/{slug}.html` を目視確認

#### Step 8: コミット

- 1 作例 1 コミット
- メッセージ例: `content(portfolio): rewrite {slug} body from slide archives`
- Co-Authored-By は `CLAUDE.md` の規約に従う
- `slide/.extracted/` は `.gitignore` 対象，本体にコミットしない
- 複数作例を続けて自動実行する場合でもコミットは作例ごとに分割

### 12.4 ステージング領域の ignore

`slide/.extracted/` は pptx から再生成可能な中間成果物なので `.gitignore` に登録する．初回ブラッシュアップ時に未登録なら以下の行を追加:

```
slide/.extracted/
```

### 12.5 抽出スクリプト `extract_pptx.py` の実装仕様

`.claude/skills/create-portfolio/extract_pptx.py` は以下の仕様で整備済み．改修時は本節の仕様を維持する:

- **入力**: pptx パス（コマンドライン引数 1 個）
- **出力先**: `slide/.extracted/{event-dir}/{pptx-stem}/`（既存なら上書き可，`.excluded/` は温存）
- **テキスト抽出**:
  - `pptx.slides` をスライド順にイテレート
  - 各スライドを `## Slide {NN}: {title}` 見出しで区切る
  - 本文テキスト（`shape.text_frame`）とスピーカーノート（`slide.notes_slide.notes_text_frame`）を `### Body` `### Notes` サブ見出しで分離
  - スピーカーノートは本文より詳細なことが多いので**コンセプト・技術的なポイントの主な源泉として重視**
- **画像抽出**:
  - `picture` シェイプを走査，`image.blob` を取り出して `{pptx-stem}_NN.{ext}` で連番命名
  - Pillow で長辺 1600px 超ならリサイズ，PNG なら JPEG（quality 85）へ変換，JPEG/WebP はフォーマット保持
  - EMF/WMF は警告＋ `.excluded/` へ退避
- **image_map.md**:
  - `| slide | image | shape 内テキスト抜粋 |` 形式でスライド番号と画像ファイル名の対応を残す
- **スライド合成画像（1:1 PDF）**:
  - pptx と並置された `{pptx-stem}.pdf` を検出したら `pymupdf` で各ページを長辺 1600px の JPEG（quality 85）へレンダリングし `slides/slide_NN.jpg` に出力（NN = pptx スライド番号）
  - pptx では別オブジェクトになっている「ロボット写真＋吹き出しラベル＋コネクタ線」等の合成ビジュアルを 1 枚画像で参照できるようにするため
  - PDF が無い場合は警告のみ出して `slides/` 生成はスキップ．既存の text.md / images 抽出は常に成功させる
- **2-up ハンドアウト PDF の自動分割**:
  - 「`pptx スライド数 == PDF ページ数 * 2`」かつ「PDF 1 ページ目が縦長」の条件を両方満たすと**2-up ハンドアウト**（1 PDF ページに pptx スライド 2 枚が縦に並ぶ）と判定し，各 PDF ページを上下に分割して `slides/slide_NN_top.jpg` / `slides/slide_NN_bottom.jpg`（NN = PDF ページ番号）として書き出す
  - 各半分の長辺が 1600px となるよう PDF レンダ時の scale を再計算するため，分割後も解像度は失われない
  - 補助判定として PDF 1 ページ目の中央水平バンド（高さ 47–53%）の平均輝度を測定し，220 未満（コンテンツ連続を疑う）なら警告を出す
  - 上記 2 条件のいずれか／両方が外れたら 2-up とは判定せず，`slide_NN.jpg` の 1:1 ファイル化にフォールバック（スライド数不一致時は警告ログを出す）
- **slides_map.md**:
  - `| Slide | File | Title |` 形式．**Slide 列は常に pptx スライド番号**を入れる（1:1 でも 2-up でも一貫）．2-up 時の File 列は `slide_NN_top.jpg` / `slide_NN_bottom.jpg` を pptx スライドと突き合わせて記録
- **過去除外の保持**:
  - `images/{fname}` を書き出す前に `.excluded/{fname}` の存在を確認し，あれば `images/` への再展開をスキップして `exclusion_log.md` に「過去の手動除外を継承」と記録する
  - 第三者画像や SNS UI オーバーレイ画像（§6.5）を一度 `.excluded/` へ寄せておけば，スクリプト再実行時に自動的に温存される
- **依存管理**: PEP 723 インラインメタデータ（`# /// script` ブロック）で `python-pptx` / `Pillow` / `pymupdf` を宣言．`uv run <script>` 実行時に uv が自動解決・キャッシュする．`pip install` を直接は使わない

### 12.6 実行時の分岐ポイント

- `uv` 未導入 → `brew install uv`（macOS）等で導入後に `uv run .claude/skills/create-portfolio/extract_pptx.py ...` を実行．`python-pptx` / `Pillow` は PEP 723 メタデータから uv が自動解決する
- 依存解決エラーが出る → `uv cache clean` で uv キャッシュをクリアしてから再実行
- pptx 内に埋込動画 → 静止画化不可．`exclusion_log.md` に「動画（手動対応必要）」で記録し本文では触れない
- pptx が複数作例を跨ぐ（Robot Makers Talk 想定） → スライド範囲を作例ごとに区切り，slug ごとに Step 4 以降を独立実行
- 既存本文に slide に無い情報がある（後日イベント追加・外部発信など） → 参考扱いで本文に残す前にユーザへ確認
- 対応表が「要確認」のまま未更新 → Step 1 を終わらせずにユーザに問い合わせる

### 12.7 GitHub リポジトリを一次情報源とする場合

作例の GitHub リポジトリに README + 画像が揃っているときに，そこから本文・画像を流し込むワークフロー．抽出手段が pptx 版（§12.1〜§12.6）と違うだけで，**情報統合以降（§12.3 Step 4〜8 相当）は共通**．ユーザが「GitHub リポジトリを使って作り込んで」と指定した場合や，pptx が存在しない作例で本節を使う．

#### 前提ツール

| 用途 | ツール | 備考 |
|---|---|---|
| README / 画像リスト取得 | GitHub CLI (`gh`) | `gh auth login` 済みが前提．default branch が `master` 等でも透過的に扱える |
| 画像ダウンロード | `curl` | `gh api` で取れる `download_url` を `-sL -o` で取得 |
| 画像整形（macOS） | `sips` | 長辺リサイズ `sips -Z 1600 <f>`，JPEG 品質再保存 `sips -s formatOptions 85 <f> --out <f>` |

**採用根拠**: `raw.githubusercontent.com/{owner}/{repo}/main/README.md` を直叩きすると default branch が `master` や他名の場合に 404．`gh api repos/{owner}/{repo}/contents/...` は default branch を自動解決し，private リポジトリでも `gh` の認証が効く．

#### 実行手順

##### Step 1: 対象リポジトリの確定

- ユーザ指定の GitHub URL を確認（例: `https://github.com/kim-xps12/m5stack_interface_board_feetech_sts`）
- README と `images/`（または相当ディレクトリ）の存在を確認

##### Step 2: README と画像一覧の取得

```bash
# README を base64 デコードして取得
gh api repos/{owner}/{repo}/contents/README.md --jq '.content' | base64 -d > /tmp/readme.md

# 画像ディレクトリの一覧
gh api repos/{owner}/{repo}/contents/images --jq '.[].name'
```

- README の **BOM 表・特徴箇条書き・Distribution 節**はそのまま §5 の「主要スペック」「技術的なポイント」「開発の経緯 / 頒布」に配分できる一次情報
- 画像キャプションは README の文脈（`**組み立て前**` `**完成品**` のような強調見出し）から拾う

##### Step 3: 画像の一括ダウンロード

```bash
mkdir -p public/images/portfolio/{slug}
cd public/images/portfolio/{slug}
for f in $(gh api repos/{owner}/{repo}/contents/images --jq '.[].name'); do
  gh api repos/{owner}/{repo}/contents/images/$f --jq '.download_url' | xargs curl -sL -o "$f"
done
```

##### Step 4: 画像の整形・リネーム

- §6.2 準拠で長辺 1600px 以下・JPEG quality 85 以下に揃える．macOS の `sips` 例:

  ```bash
  sips -Z 1600 <file>.jpg && sips -s formatOptions 85 <file>.jpg --out <file>.jpg
  ```

- README の意味ラベル（例: `board_raw` / `board_assembled` / `schematics`）を尊重しつつ `NN_semantic.jpg` へリネーム
- 代表カットを `cover.jpg` として複製（基板系なら完成品写真が無難）．§3.1 のプレースホルダ差し替え手順に従い，**画像配置 → frontmatter 書き換え**の順で

##### Step 5: BOOTH 頒布がある場合

- README の `Distribution` 節，または BOOTH 商品ページから価格・頒布形態（完成品／部品未実装）・発送目安を取得
- §7.3 の BOOTH 頒布品書式に従って `description` / `links` / 「主要スペック」「開発の経緯 / 頒布」を組む

##### Step 6: §12.3 Step 4〜8 に合流

- 既存本文と README 情報を統合（最新の実装状況・頒布状況を優先）
- §5 構成で本文を再構成
- 検証（`npm run build` / `npm run test:links`）
- 1 作例 1 コミット．メッセージ例: `content(portfolio): rewrite {slug} body from github readme`

#### 運用時の分岐ポイント

- README が **default branch 以外**に置かれている → `gh api repos/{owner}/{repo}/contents/README.md?ref={branch}` で明示
- リポジトリが **private** → `gh auth status` で認証済みか確認．未認証なら `gh auth login`
- README 内画像に**第三者著作物**（論文引用図等）が混ざっている → §6.4 / §6.5 に従い除外
- README が **英語で書かれている** → 本文は日本語に書き下ろす（§4.3 の表記統一を適用）．BOM 表の英語部品名・型番は原文維持でよい
- README が古く，BOOTH 頒布形態が実態と異なる → BOOTH ページと README 両方を確認し，食い違う場合はユーザに最新状況を確認

---

## 13. 情報源の対応表

| 本 skill の章 | 一次情報源 |
|---|---|
| §3 Frontmatter | `src/content/config.ts` |
| §4 レンダリング | `src/pages/portfolio/[slug].astro` / `DESIGN_SPEC.md` §6.4 / §6.4.1 |
| §4 画像クリック拡大（lightbox） | `src/pages/portfolio/[slug].astro`（`medium-zoom` の呼び出し）/ `src/styles/global.css`（`.medium-zoom-overlay` / `.medium-zoom-image--opened` の z-index） |
| §5 本文テンプレート | （本 skill で規定） |
| §6 画像 | `CLAUDE.md` §2（BASE_URL） |
| §6.5 SNS UI オーバーレイ禁止 | （本 skill で規定．2026-04-19 ｽﾈｰｸﾁｬﾝ取り込み時の知見） |
| §7 リンク | `REQUIREMENTS.md` §4.5 / `src/pages/portfolio/[slug].astro` L96-110 |
| §7.3 BOOTH 頒布品書式 | （本 skill で規定．2026-04-19 Feetech IF 基板取り込み時の知見．デフォルトは完成品頒布） |
| §8 禁じ手 | `DESIGN_SPEC.md` §3 / `CLAUDE.md` §6 |
| §12 ブラッシュアップ（slide 由来） | `slide/` 配下 pptx / `.claude/skills/create-portfolio/extract_pptx.py` |
| §12.7 ブラッシュアップ（GitHub 由来） | GitHub リポジトリ（README + `images/`）／`gh` CLI / `curl` / `sips` |
| 一覧の並び順 | `src/pages/portfolio/index.astro`（order 昇順 → date 降順） |
| カード仕様 | `DESIGN_SPEC.md` §5.7（PortfolioCard）/ §5.8（PortfolioList） |

---

## 14. 改訂履歴

| 日付 | 版 | 変更者 | 変更概要 |
|---|---|---|---|
| 2026-04-18 | 1.0 | 孔明 / Claude Code | 初版作成（slides 資料のポートフォリオ統合に先立って策定） |
| 2026-04-18 | 2.0 | 孔明 / Claude Code | `docs/PORTFOLIO_AUTHORING.md` から skill 化．テンプレート雛形を `template.md` に分離．本 skill を唯一の一次情報源とする |
| 2026-04-18 | 2.1 | 孔明 / Claude Code | §5 に「推しポイント」節を追加（概要→推しポイント→コンセプトの順）．template.md も追従 |
| 2026-04-18 | 3.0 | 孔明 / Claude Code | §12 「slide からのブラッシュアップ手順」を新設．pptx 一次情報源・`python-pptx` 抽出・staging → 本配置の段取りを明文化 |
| 2026-04-19 | 3.1 | 孔明 / Claude Code | §4 に画像クリック拡大（medium-zoom）の挙動と z-index 設定の明記を追加．§6.5 「SNS UI オーバーレイ画像の禁止」を新設し（TikTok 等のハート・コメント等が写った pptx 内動画キャプチャを除外対象に），§9 チェックリストと §12.3 Step 3 にも参照を追加 |
| 2026-04-19 | 3.2 | 孔明 / Claude Code | §4.1 に YouTube/Vimeo iframe 埋め込みと Twitter blockquote 埋め込みを明示的に許可（既存ブログ記法に追従．レスポンシブ用 inline style 付与の運用を規定）．§4.2 禁止記法を「上記以外の任意の `<div>` / JSX ブロック」に明確化．§12.5 抽出スクリプトに「2-up ハンドアウト PDF の自動分割」と「過去除外の保持」を追記し，slides_map.md の Slide 列が pptx スライド番号で統一されることを明記．`extract_pptx.py` 本体も同仕様に追従 |
| 2026-04-19 | 3.3 | 孔明 / Claude Code | §12 を「一次情報源からのブラッシュアップ手順」に一般化し，ユーザ指示に従って slide / GitHub リポジトリのいずれかを選ぶ前提を明文化．§12.7 「GitHub リポジトリを一次情報源とする場合」を新設（`gh api` 経由で default branch 非依存で README + 画像を取得，macOS `sips` で §6.2 準拠の整形までを手順化）．§7.3 「BOOTH 頒布品を扱う場合」を新設（デフォルトは完成品．description 末尾・links・「主要スペック」「開発の経緯 / 頒布」での記述書式を揃え，部品未実装などの例外時のみ明示）．§3.1 にプレースホルダ thumbnail → `cover.jpg` 置換時は画像配置を先行させる注意を追加．Feetech IF 基板の既存作例を新 §7.3 デフォルトに合わせて完成品頒布表記に修正 |
| 2026-04-19 | 3.4 | 孔明 / Claude Code | `software` カテゴリを enum に追加（M5Core2 DYNAMIXEL Wizard の取り込みが契機）．§3 の category 表記を 4 カテゴリ化．§3.2 「カテゴリを追加する手順」を新設し，**更新すべきファイルは 6 箇所**（`config.ts` / `portfolio/[slug].astro` / `portfolio/index.astro` / `pages/index.astro` / `PortfolioCard.astro` / `PortfolioList.astro`）とラベル表記ルール・グリッド段組調整・コミット分離を明文化．§2 の既存 slug 一覧に `m5core2-dynamixel-wizard` を追加．§5.1 主要スペックに `software` カテゴリ用の推奨行（MCU / フレームワーク / 主要ライブラリ / 対応プロトコル / 必要ハードウェア / UI / ライセンス / リポジトリ状態）を追記．DYNAMIXEL IF 基板記事を §12.7 手順で GitHub README から全面再構成 |
| 2026-04-19 | 3.5 | 孔明 / Claude Code | §5.1 参考節の書式ルールを強化．一次情報が Web 上にあるものは**タイトル部分を Markdown リンク `[タイトル](URL)` で必ずハイパーリンク化する**ことを明記し，書式例を追加．`template.md` の参考節サンプルも URL 埋め込み済みの雛形に差し替え．Feetech / DYNAMIXEL IF 基板 / M5Core2 Wizard の 3 記事で既存プレーンテキストの参考エントリをハイパーリンクに修正 |
| 2026-04-20 | 3.6 | 孔明 / Claude Code | §4.1 「数式」項目を拡充．`$...$`（インライン）／`$$`（ディスプレイ）の構文ルール，特に**ディスプレイ数式の `$$` は行頭・行末に単独で置き，中身を別行に書く**運用を明記し書式例を追加．参照実装は `src/content/blog/2021-08-07-DH-method.md`．BSL-Plotter 記事取り込み時に `$$\begin{align}...\end{align}$$` の 1 行表記で KaTeX レンダリングが崩れた知見を反映 |
| 2026-04-20 | 3.7 | 孔明 / Claude Code | §3.3 「タイトル愛称の書式」を新設．robot カテゴリのタイトル愛称を `/{半角カタカナ}` のスラッシュ接尾辞から **`{English Name} [{愛称}]` の半角スペース＋角括弧書式**に統一（`profile.ts` で既に採用されていた `[ ]` 書式に揃える）．角括弧内区切りは半角 `/`．§3 の title 行をこの細則へ誘導するように改訂．`template.md` も追従 |
