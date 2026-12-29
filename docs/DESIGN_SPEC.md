# DESIGN_SPEC.md — B-SKY Lab ポートフォリオサイト デザイン仕様書

本書は B-SKY Lab ポートフォリオサイトの**デザイン契約書**です。REQUIREMENTS.md が「何を作るか」を定義する文書であるのに対し、本書は「どう見え、どう振る舞うか」を定義します。両者に矛盾がある場合は REQUIREMENTS.md を優先します。

---

## 0. 本書の位置付けと運用

- 本書は `docs/DESIGN_SPEC.md` に置き、表示を変更する際に参照する。
- デザイン判断で迷った時は、本書の **§1.3 判断基準** と **§3 禁じ手** に立ち返る。
- 本書と実装に齟齬が生じた場合は、実装のほうを本書に合わせる（本書が「正」）。
- 本書を更新する場合は、更新日と理由を最末尾の「改訂履歴」に記録する。

---

## 1. 世界観と北極星

### 1.1 決定事項（ヒアリング結果に基づく）

| 項目 | 方針 |
|---|---|
| トーン | モノトーン＋青の差し色。ほどよく洗練、**おしゃれすぎない**。エンジニアリング／テクニカル寄り |
| 系譜 | 工学系エンジニア、ロボティクス、基板設計の「硬派で実直な手触り」 |
| 差し色 | ロイヤルブルー〜ターコイズ帯（§2.1.2 で具体値を確定） |
| 書体戦略 | 見出し・ラベル・番号は**等幅**（モノスペース）、本文は**サンセリフ**。セリフ体・ディスプレイ体は使用しない |
| 初期コンテンツ | 初期設計ではプレースホルダを使用。現行の画像・経歴・紹介文は実装と `src/content/` を参照 |

### 1.2 北極星（North Star）

**「AI生成のテンプレサイトに見えない、ロボ屋／基板屋のポートフォリオ」**。この一文が全ての判断の最上位基準。

### 1.3 判断基準（迷ったときの4つのチェック）

何を採用・棄却するかで迷ったら、次の4点を順に問う。

1. **Tailwind 素のクラス名で成立してしまうか？**　`bg-blue-500` `rounded-full` `shadow-lg` `hover:scale-105` のような Tailwind デフォルト発想で済むなら、それは生成AIが最初に吐く形。採用しない。
2. **工学の文脈と地続きか？**　CAD図面、データシート、PCBレンダ、CLI、ターミナル、コードエディタといったロボ屋／基板屋の日常の造形と地続きか。地続きでなければ削る。
3. **情報密度で勝負できているか？**　装飾で埋めるのではなく、文字・罫線・番号・メタ情報の密度と規律で画面が持っているか。持っていなければ装飾ではなく情報を足す。
4. **やりすぎていないか？**　ユーザーは「洗練しすぎるのはNG」と明言している。ブルータリスト寄り・極端なエディトリアル・マウス追従のギミックなどは原則不採用。

---

## 2. デザイントークン

全トークンは Tailwind の `theme.extend` と `src/styles/global.css` の `:root` 変数の両方から参照できる状態にすること。

### 2.1 カラー

#### 2.1.1 ニュートラル（白黒）三階調＋α

| Token | Hex | 役割 |
|---|---|---|
| `ink.900` | `#0B0B0F` | 墨色。本文・見出しの基本色。純黒を避けたわずかに青寄りの黒 |
| `ink.700` | `#2A2A30` | 強めの補助テキスト。Hoverで現れる明示的リンク色の黒側 |
| `ink.500` | `#4A4A52` | 本文の補助情報、メタ情報。AA コントラスト比 7:1 以上を紙色との組で確保 |
| `ink.300` | `#8B8B93` | 極薄テキスト・アイコン。**本文テキストには使用禁止**（AA不達） |
| `paper.0`   | `#FFFFFF` | ピュアホワイト。写真・サムネ背景、モーダル内 |
| `paper.50`  | `#F8F9FB` | オフホワイト（地色）。ページ地。わずかに寒色寄り |
| `paper.100` | `#EFF2F5` | 層を1段深くしたい時の地。セクション背景・フッタ等 |
| `rule.soft` | `#DEE2E7` | 罫線・区切り線の基本。地色と同系統で浮かない |
| `rule.hard` | `#1A1A1F` | 強調罫線。見出し下・セクション切替・ボタン枠 |

**地色は寒色寄り（青寄りのニュートラル）で統一する**。純白 `#FFF` を基調にすると清潔ではあるが SaaS テンプレ感が出る。一方で暖色寄り紙感（文芸・カフェ系）は工学系の世界観とは地続きではない。CAD／PCB／ブループリント／ターミナルの色相と整合する寒色ニュートラルを採用し、アクセントの `#0B4FAD`（コバルト）と色相を揃えて画面全体の濁りを消す。`#F8F9FB` は HSL で `(214, 29%, 98%)` 相当。

#### 2.1.2 アクセント（青）

ヒアリング結果「ロイヤルブルーとかターコイズブルーとかその辺」を踏まえ、**ロイヤル寄りのコバルトブルー**を主系として確定する。ターコイズ寄りの補助色を別トークンで用意し、リンクとアクションでは主系のみを使用、ターコイズ寄りはセマンティック的な差別化（例：外部リンクや進行中タグ）が必要になった時のために予備として確保する。

| Token | Hex | 役割 |
|---|---|---|
| `accent.50`  | `#EEF3FB` | 極薄の背景色。タグ・選択状態・極弱ハイライト |
| `accent.100` | `#D9E3F5` | 背景強調、罫線の淡色版 |
| `accent.200` | `#B5C7EA` | アイコン塗り、弱い差し色 |
| `accent.500` | `#0B4FAD` | **主系（DEFAULT）**。リンク・プライマリアクション・強調罫線。コバルトロイヤル |
| `accent.700` | `#083A80` | Hover/Active 時の濃色 |
| `accent.900` | `#041E43` | 極濃。ダーク環境下の地色としての予備 |
| `accent-alt.500` | `#0E9FB6` | **補助**。ターコイズ寄り。原則使わず、主系と差別化が必要な局面の予備 |

**主系 `#0B4FAD` の選定理由**: (a) Tailwind `blue-500 #3B82F6` から色相・彩度の両方で明確に離脱する、(b) 墨色 `#0B0B0F` と色相的に近く「インク」の世界観で整合する、(c) 基板のシルクスクリーン／製図の青焼きを想起させる、(d) ターコイズほど「爽やか」に振れず、ロイヤルほど「宮廷的」にも振れない、工学的な中庸。

**禁止**: Tailwind 標準の `blue-*` `sky-*` `cyan-*` `indigo-*` クラスを直接使用することは禁止。必ず `accent.*` トークン経由で参照する。

#### 2.1.3 セマンティックカラー

| Token | Hex | 役割 |
|---|---|---|
| `danger.500` | `#B4261A` | 404・エラーメッセージ用。使用頻度は極小 |
| `success.500` | `#0C7A43` | 完了・安全側の通知用。使用頻度は極小 |
| `focus-ring` | `accent.500` | フォーカスリング。§7.2 |

セマンティック色はポートフォリオ性質上ほぼ使わない。緑・赤・黄を飾りで登場させてはならない。

#### 2.1.4 カラー使用比率の目安

1ページあたりの占有面積の目安は、**paper.50 系 ≈ 90%、ink.900/500 ≈ 8%、accent.500 ≈ 2%** 程度。青が 5% を超えたら使いすぎ。

### 2.2 タイポグラフィ

#### 2.2.1 フォントファミリー

| Token | スタック | 用途 |
|---|---|---|
| `font.mono` | `'JetBrains Mono', 'IBM Plex Mono', 'Noto Sans Mono', ui-monospace, Menlo, monospace` | 見出し、ラベル、番号、メタ情報、コードブロック |
| `font.sans` | `'Inter', 'Noto Sans JP', system-ui, -apple-system, 'Segoe UI', sans-serif` | 本文、リード文、説明文 |

**セリフ体・ディスプレイ体は定義しない**。将来的に必要になったら本書を改訂する。

Google Fonts は `Inter` と `JetBrains Mono` と `Noto Sans JP` を読み込む。現在読み込まれている Inter のウェイトは 400/500/600/700、Noto Sans JP は 400/500/700、JetBrains Mono は 400/500 で十分。**フォント3種類以上を増やさない**。

#### 2.2.2 タイポスケール

1.250（メジャー三度）に基づく、疎密のはっきりしたスケールを採用。`rem` は 1rem = 16px。

| Token | px / rem | line-height | 主な用途 |
|---|---|---|---|
| `text.xs` | 11px / 0.6875rem | 16px | タグ、極小ラベル、フットノート |
| `text.sm` | 13px / 0.8125rem | 20px | メタ情報、補助テキスト |
| `text.base` | 15px / 0.9375rem | 26px | **本文基準**。日本語と英語の両立を考え 15px で揃える |
| `text.md` | 17px / 1.0625rem | 28px | リード文、重要段落 |
| `text.lg` | 20px / 1.25rem | 30px | 小見出し |
| `text.xl` | 24px / 1.5rem | 34px | セクション見出し |
| `text.2xl` | 32px / 2rem | 40px | ページ見出し（モバイル） |
| `text.3xl` | 40px / 2.5rem | 48px | ページ見出し（デスクトップ） |
| `text.4xl` | 56px / 3.5rem | 60px | ヒーロー見出しの最小 |
| `text.5xl` | 72px / 4.5rem | 76px | ヒーローの主見出し（デスクトップ） |
| `text.display` | 104px / 6.5rem | 100px | 予備。ページによっては作例タイトルで使う |

#### 2.2.3 文字詰め（letter-spacing）

| 局面 | tracking | 補足 |
|---|---|---|
| 等幅＋全大文字ラベル | `0.14em` | `PORTFOLIO` `NO. 01` `ROBOT` など |
| 等幅＋通常 | `0` | `No. 01` のような混成 |
| サンセリフ本文 | `0` | |
| サンセリフ大見出し（40px超） | `-0.01em` | 大きい字は自動で広がって見えるので詰める |
| 日本語の全角混ざり見出し | `0.02em` | 「ロボティクス」のような字が潰れないように |

#### 2.2.4 ウェイト運用

| 書体 | 既定 | 強調 | 強 |
|---|---|---|---|
| Inter（サンセリフ） | 400 | 500 | 700 |
| Noto Sans JP | 400 | 500 | 700 |
| JetBrains Mono（等幅） | 400 | 500 | — |

**700 を多用しない**。ページ内で最大2〜3箇所。日本語は 500 が「太くしすぎないが強い」ちょうど良い重さとして頻出。

#### 2.2.5 日本語の特別扱い

- 日本語が混在する見出しは **Noto Sans JP 500** を基本とする。Inter 700 に日本語がフォールバックすると字面の太さが不揃いになるため、明示的に Noto Sans JP を先に配置する日本語ブロック専用のクラスを用意してよい。
- 日本語本文のデフォルト line-height は `1.85`、英語本文は `1.65` を目安とする。
- 半角カタカナ（`ｽﾈｰｸﾁｬﾝ` など）は作例タイトルに意図的に含まれるため、そのまま表示する。等幅で見ると硬派に機能するので、カテゴリラベルや作例タイトルで等幅にすることでむしろ意図が際立つ。

### 2.3 スペーシングスケール

4px グリッドを基本とする。Tailwind のスケールの一部を絞って使う。

| Token | 値 | 主な用途 |
|---|---|---|
| `space.1` | 4px | アイコンと文字の極小ギャップ |
| `space.2` | 8px | チップ内パディング |
| `space.3` | 12px | カード内の行間、ラベル周り |
| `space.4` | 16px | カード内パディング小 |
| `space.6` | 24px | カード内パディング標準 |
| `space.8` | 32px | セクション内の要素間 |
| `space.12` | 48px | セクション内の大ブロック間 |
| `space.16` | 64px | モバイルのセクション間 |
| `space.24` | 96px | デスクトップのセクション間 |
| `space.32` | 128px | ヒーローとセクションの間（デスクトップ） |

### 2.4 角丸

| Token | 値 | 用途 |
|---|---|---|
| `radius.none` | 0 | **既定値**。ボタン・カード・画像 |
| `radius.sm` | 2px | 極わずかに角を落としたい局面 |
| `radius.md` | 4px | 例外的なカード等。原則 `none` を優先 |
| `radius.full` | 9999px | **アバター画像のみ**使用可 |

**`rounded-lg` `rounded-xl` `rounded-2xl` `rounded-3xl` および `rounded-full` の非アバター使用は §3 で禁止**。

### 2.5 罫線・枠線

| Token | 値 | 用途 |
|---|---|---|
| `border.hairline` | `1px solid rule.soft` | カード、リスト区切り、入力欄の既定 |
| `border.rule` | `1px solid ink.900` | セクション上端・下端の強い仕切り |
| `border.accent` | `1px solid accent.500` | Hover時の強調罫、リンク下線 |
| `border.thick` | `2px solid ink.900` | ヒーローの区画、ページ見出し下 |

### 2.6 影（shadow）

ポートフォリオの硬派な世界観では**ドロップシャドウを原則使用しない**。

| Token | 値 | 用途 |
|---|---|---|
| `shadow.none` | `none` | **既定** |
| `shadow.hairline` | `0 1px 0 0 currentColor` | 下線の代替。ほぼ使わない |
| `shadow.modal` | `0 20px 40px -10px rgba(11,11,15,0.12)` | モーダル・ドロワーのみ |

カードの `shadow-md` `shadow-lg` 使用は **§3 で禁止**。Hover で影を出す代わりに罫線を変色させる。

### 2.7 ブレークポイント

Tailwind デフォルトをそのまま使う（`sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536`）。**2xl 以上を特別扱いしない**（ポートフォリオ性質上、ウルトラワイド最適化は不要）。

### 2.8 z-index

| Token | 値 | 用途 |
|---|---|---|
| `z.base` | 0 | 既定 |
| `z.sticky` | 30 | ヘッダ |
| `z.overlay` | 40 | モーダル背景、ScrollToTop |
| `z.modal` | 50 | モーダル本体、モバイルメニューパネル |
| `z.toast` | 60 | （未使用、将来用） |

---

## 3. 禁じ手（Do-Not List）

現状の「AI生成っぽさ」へ戻らないための明示的な禁止事項。実装レビュー時はこのリストをチェック項目として使うこと。

1. **Tailwind 標準 blue/sky/cyan/indigo の直接使用禁止**。必ず `accent.*` トークン経由。
2. **`rounded-full` の非アバター使用禁止**。ピル型タグ・ピル型ラベル・ピル型ボタンは一切作らない。代わりに `radius.none` または `radius.sm` の矩形、もしくは `[ROBOT]` のように角括弧で囲んだプレーンテキストを使う。
3. **`rounded-lg` `rounded-xl` `rounded-2xl` の使用禁止**。ボタン・カード・フォームは `radius.none` を基本とする。
4. **`hover:scale-*` でカードや画像を拡大する挙動の禁止**。EC サイトの商品一覧と同じ挙動になる。
5. **`bg-gradient-to-br from-xxx-50 via-white to-yyy-50` 系のふわっとグラデ背景の禁止**。ヒーロー・セクション共に。
6. **`shadow-md` `shadow-lg` `shadow-xl` などドロップシャドウの常用禁止**。モーダル以外で使わない。
7. **`text-base-400 (#a3a3a3)` やそれより薄い色で本文テキストを組むことの禁止**。メタ情報でも `ink.500 (#4A4A52)` を最薄として扱う。
8. **フォント種類を4つ以上使うことの禁止**。Inter / Noto Sans JP / JetBrains Mono の3種に限る。
9. **セリフ体・ディスプレイ体（Instrument Serif / Fraunces / Marcellus / Playfair 等）の使用禁止**。ヒアリングで「等幅＋サンセリフ」と確定済み。
10. **絵文字アイコンの使用禁止**。見出しや本文に絵文字を入れない。SNSロゴは SVG のまま使う。
11. **丸いアイコン＋中央寄せ見出し＋青塗りCTA＋アウトライン副CTA のヒーロー構成の禁止**（現在の `Hero.astro` の構成）。§5.6 の新設計に従う。
12. **カードの過剰な装飾の禁止**。枠 + 画像 + タイトル + 説明 + タグ で十分。アイコン装飾・アイコンバッジ・カードヘッダに色帯を入れない。
13. **Timeline の青ドット＋青ピル年号＋左ボーダー構成の禁止**（現在の `Timeline.astro` の構成）。§5.10 の新聞式に従う。
14. **マウス追従カーソル・大袈裟なスクロール視差・派手なグリッチ等の禁止**。ユーザーは「洗練しすぎない」と明言。
15. **「Powered by」「Built with ❤️」等のフッタ署名禁止**。著作表示は `© 2026 B-SKY Lab` のみ。
16. **英語の飾り文字列（`MAKING ROBOTS SINCE 2020` のようなコピー）を意味もなく差し込むことの禁止**。英語は情報密度を高めるため（カテゴリ・年・番号）にだけ使う。

---

## 4. レイアウト原則

### 4.1 最大幅とガター

| コンテクスト | 最大幅 | 水平パディング |
|---|---|---|
| グローバル（ヘッダ・フッタの内側） | 1200px | 24px（モバイル）/ 40px（デスクトップ） |
| 通常ページ本文（Portfolio一覧・About・ブログアーカイブ） | 1120px | 同上 |
| 記事本文（ポートフォリオ詳細・ブログ記事） | 720px | 同上 |
| ヒーロー（フルブリード） | 画面幅いっぱい | 内側コンテンツは 1200px で制御 |

現状の `max-w-5xl (1024px)` はポートフォリオとしてやや窮屈。**1120〜1200px に広げる**ことで情報の伸びやかさを確保する。

### 4.2 グリッド

- ポートフォリオ一覧（editorial list 方式）は **12カラムグリッド**。`gap-x-6`（24px）を基準。
- カード型グリッドを例外的に使う場合は `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` と `gap-8`（32px）。

### 4.3 セクション間の余白

- モバイル: セクション間 64px (`space.16`)
- タブレット以上: 96px (`space.24`)
- ヒーロー直下のみ 128px (`space.32`)

### 4.4 非対称の活用

中央寄せ一本槍だと「AI生成の素直な縦積み」に見える。**意図的な非対称**を少なくとも以下の2箇所に入れる。

- Hero: テキストは左寄せ、右側に小さなメタ情報ブロック（位置情報、更新日、版数など）を等幅で配置
- About ページのプロフィール: アイコンは左、テキストは右、ただし Skills のブロックだけ左カラム下端に移動

---

## 5. コンポーネント仕様

### 5.1 BaseLayout.astro

| 項目 | 仕様 |
|---|---|
| 役割 | 全ページ共通のHTMLスケルトン。SEO、OGP、GA4、フォント読み込み、Header/Footer の配置 |
| Props | `title?: string`, `description?: string`, `ogImage?: string`, `ogType?: 'website'｜'article'` |
| 背景色 | `body { background: paper.50 }` |
| 文字色 | `body { color: ink.900 }` |
| フォント既定 | `font.sans` |
| 変更点 | Google Fonts のフォント指定を §2.2.1 のウェイトに合わせて最小化。KaTeX CSS は `/:categories/:year/:month/:day/:slug.html` のブログ記事のみで読むよう分岐するのが理想（パフォーマンス）。ただし今回のデザイン刷新では優先度低で据え置き可 |

### 5.2 Header.astro

| 項目 | 仕様 |
|---|---|
| 位置 | `sticky top-0 z-30` |
| 背景 | `paper.50 / 85% opacity + backdrop-blur-sm`。`bg-white/80 + backdrop-blur-md` からの脱却 |
| 高さ | 64px（モバイル）/ 72px（デスクトップ） |
| ロゴ部 | 左端。`favicon.png` を 28px 角で表示し、右に `B-SKY Lab` を `font.mono` `text.sm` `tracking-[0.14em]` `uppercase` で配置。現状の `font-bold text-lg` を**大文字・等幅・詰めの強いラベル**に変更 |
| ナビ | 右端。デスクトップのみ横並び。各項目は `font.mono` `text.xs` `uppercase` `tracking-[0.14em]`、現在ページは `text-accent.500` かつ 1px 下線。色変化のみで active を示し、背景色は付けない |
| ナビ項目名 | `TOP` / `PORTFOLIO` / `BLOG` / `ABOUT`（全て大文字英語、日本語は副次情報として `title` 属性に入れる） |
| アクティブ判定 | exact match で `/b-sky-lab/` と `/b-sky-lab/index.html` を Top、`startsWith` は `.html` と `/` を正しく除去してから比較 |
| 下辺 | `border-b border-rule.soft` |
| モバイル | ハンバーガーのみ右端に置き、ロゴは左、中央を空ける |
| フォーカス | §7.2 準拠 |

### 5.3 Footer.astro

| 項目 | 仕様 |
|---|---|
| 構造 | 上段: ナビ兼サイトマップ（2〜3列）、下段: SNS アイコン（横1列）、最下段: 著作表示 |
| 背景 | `paper.100` |
| 上段のナビ | 等幅・小文字・小サイズ (`text.xs`) で `Top / Portfolio / Blog / About / feed.xml` などを箇条にする |
| SNS | SVG ロゴのまま。サイズ 20px、間隔 24px、色 `ink.500`、hover で `accent.500` |
| 著作表示 | `© 2026 B-SKY Lab` のみ。等幅 `text.xs`。「All rights reserved」は削除してよい |
| 上辺 | `border-t border-rule.hard`（強い1px。フッタとの仕切りを明確に） |

### 5.4 MobileMenu.astro

| 項目 | 仕様 |
|---|---|
| 構造 | 右からスライドインするパネル。現行の骨格は保持 |
| 幅 | 288px（右端固定） |
| 背景 | `paper.0`（ピュアホワイト）。`paper.50` より1段明るくしてオーバーレイ感を出す |
| ナビ項目 | `font.mono` `uppercase` `tracking-[0.14em]` `text.sm`、縦に 1px 罫で区切る |
| 閉じるUI | 右上のXボタンに加え、パネル外クリック・ESC キーでも閉じる |

### 5.5 ScrollToTop.astro

| 項目 | 仕様 |
|---|---|
| 位置 | `fixed bottom-6 right-6 z-40` |
| 形状 | 32px×32px、矩形 (`radius.none`)、`border 1px ink.900`、塗りなし |
| アイコン | 上矢印。`↑` 相当の SVG または U+2191 |
| 表示条件 | スクロール位置 400px を超えたら `opacity-0` → `opacity-100` にフェード、300ms |
| Hover | 塗りを `ink.900`、文字を `paper.50` に反転 |

**円形 `rounded-full` + 青塗り + 影は禁止**（§3）。

### 5.6 Hero.astro（新設計）

現状の「丸アイコン中央寄せ＋青CTA」を完全に廃棄する。

#### 5.6.1 構造

左寄せ非対称レイアウト。モバイルは縦積み。

```
┌───────────────────────────────────────────────────────┐
│  [meta等幅: B-SKY LAB / ROBOTICS ENGINEERING / 2020–]  │
│                                                        │
│   B-SKY Lab                         ← text.5xl        │
│   ロボティクスの制作と、                  ← text.2xl 日本語  │
│   その周辺の記録。                                     │
│                                                        │
│   [小さな説明文 15px、最大 560px で折返し]             │
│                                                        │
│   → PORTFOLIO         → ABOUT                         │
│   （下線付きテキストリンク、アイコンは矢印のみ）        │
├───────────────────────────────────────────────────────┤
```

#### 5.6.2 要素の詳細

| 要素 | 仕様 |
|---|---|
| 上部メタ | `font.mono` `text.xs` `uppercase` `tracking-[0.14em]` `color: ink.500`。例: `B-SKY LAB / ROBOTICS ENGINEERING PORTFOLIO / EST. 2020` |
| 主見出し | `B-SKY Lab`。`font.mono` 500、`text.5xl`（モバイル `text.4xl`）、色 `ink.900`、letter-spacing `-0.01em` |
| サブ見出し | 日本語。`font.sans Noto Sans JP 500`、`text.xl`（モバイル `text.lg`）、色 `ink.900`、2行組。現状のキャッチコピーは暫定で良い |
| 説明文 | `font.sans`、`text.base`、色 `ink.500`、最大幅 560px |
| CTA | 2つ。塗りボタンは使わない。等幅 `text.sm` の**下線付きテキストリンク＋矢印 `→`**、色 `accent.500`、hover で `accent.700` |
| 右側のコラージュ | 作例のロボット写真 4 点を `HeroCollage.astro` で配置する。枠は 1px `ink.900`、写真どうしは少し重ね、重なりの境目に `paper.50` の余白を付ける。角丸・影・回転・拡大は使わない。各写真は作例ページへリンクする。`lg` 未満ではテキストの下に置く。画像は `public/images/hero/` の縮小版を使う |
| 背景 | `paper.50`（地色そのまま）。グラデ・画像背景は禁止 |
| 区切り | 下端に `border-b border-rule.hard`（1px、`ink.900`）を引き、次セクションとの境界を明示 |
| アイコン画像 | **廃止**。ヒーローに顔アイコンは置かない。アバターは About ページに集約 |

#### 5.6.3 Hero 内の「装飾」として許されるもの

- 左端 or 右端に 1px の垂直罫線を引いて、コンテンツを「罫で挟む」
- 主見出し横に `# 001` `# MAIN` のような等幅の番号を添える
- 主見出しの上に `—————` のような連続する `—` で下線代わりの線を引く

### 5.7 PortfolioCard.astro（継続）

カード型は残すが**刷新**する。トップページの「最新3件」や特殊な文脈用。

| 項目 | 仕様 |
|---|---|
| 全体 | 縦積み。カード全体が `<a>`。`radius.none`。`border 1px rule.soft`。影なし |
| サムネ | `aspect-[4/3]` or `aspect-video`。背景 `ink.900`（画像未設定時の地）。画像は object-cover |
| サムネ左下 | カテゴリラベル `[ROBOT]` 等を等幅・白文字・半透明黒地のインセットで重ねる |
| タイトル | `font.sans` 700、`text.md`、色 `ink.900`、2行まで line-clamp |
| タイトル下の英語 | `font.mono` `text.xs` `uppercase` `tracking-[0.14em]`、色 `ink.500` |
| 説明 | `font.sans` `text.sm`、色 `ink.500`、2行まで line-clamp |
| タグ | `font.mono` `text.xs`、色 `ink.500`、スラッシュ区切り。例: `feetech / serial / m5stack`。**ピル・背景色なし** |
| Hover | 枠線が `ink.900` に、タイトルが `accent.500` に。画像拡大は禁止 |

### 5.8 PortfolioList.astro（採用・editorial list）

**ポートフォリオ一覧ページの主役**。既存ファイルの骨格を活かしつつ、未定義トークン（`border-border` `text-fg` など）を本書のトークンに差し替える。

| 項目 | 仕様 |
|---|---|
| 構造 | `<ul>` 縦積み。各 `<li>` は 12カラムグリッドの行 |
| 行の高さ | `py-8`（32px 上下） |
| 行区切り | 行間 1px 罫線 `rule.soft`。最上端と最下端にも罫線を引く |
| No. 列 | `col-span-2 md:col-span-1`。`font.mono` `text.xs` `uppercase` `tracking-[0.14em]` 色 `ink.300`。`NO. 01` 形式 |
| タイトル列 | `col-span-10 md:col-span-6`。日本語タイトルは `font.sans` 700、`text.2xl md:text-3xl`、色 `ink.900`。その下に英語タイトルを等幅・小文字 `uppercase` `tracking-[0.14em]` `text.xs` 色 `ink.500` で配置 |
| タグ列 | `md:col-span-3`、デスクトップのみ。等幅 `text.xs`、色 `ink.500`、`·` 区切り最大3件 |
| 年・カテゴリ列 | `md:col-span-2`、右寄せ。等幅 `text.xs`。`ROBOT` `/` `2023` の順。`View →` はマウスhoverで色変化 |
| Hover | 行全体の背景色は変えない。タイトルを `accent.500` に、右端の `View →` を `accent.500` に、加えて**デスクトップ限定**で右下にサムネイルが 192×128px でフェードイン。サムネは `radius.none` `border 1px ink.900` |
| モバイル | タグ列を非表示、タイトル下に description を 2行 line-clamp で表示 |

### 5.9 PortfolioGrid.astro

PortfolioCard を薄く包むだけのラッパ。トップページの最新3件で使用。

| 項目 | 仕様 |
|---|---|
| 構造 | `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8` |
| ヘッダ罫 | 上端に `border-t border-ink.900`、見出しとの間に 24px |

### 5.10 Timeline.astro（新聞式に再設計）

現状の「青ドット＋青ピル年号＋左ボーダー」を破棄し、**新聞式の2カラム構成**へ。

| 項目 | 仕様 |
|---|---|
| 構造 | 12カラムグリッド。`col-span-3`（年）+ `col-span-9`（本文） |
| 年カラム | `font.mono` `text.3xl md:text-4xl` 500、色 `ink.900`、数字のみ（`2023` `2020` `現在` など）。左寄せ |
| 本文カラム | タイトル `font.sans` 700 `text.lg` 色 `ink.900`、本文 `text.base` 色 `ink.500`。補足として hashtag 風に `# freelance # robotics` のようなメタタグを等幅・小文字で1行 |
| 行間 | 各イベント間 48px (`space.12`)、罫線なし |
| 区切り | セクション全体の上端・下端に 2px `ink.900` の罫線を引き、新聞の記事塊のような見た目にする |
| 青の扱い | 使わない。アクセントはタイトルの `font-weight` と年号の巨大タイポだけで作る |
| モバイル | 12カラムのまま、年カラムを 4 : 本文を 8 にする。巨大年号は縮小せず維持 |
| データ | 現状の仮データはコードベースに残しておき、**ユーザーが後日差し替え可能な定数 `events`** として `src/content/profile.ts` に切り出す（実データ差替えの作業を `.md` 編集者でもできるように） |

### 5.11 ProfileSection.astro

| 項目 | 仕様 |
|---|---|
| 構造 | 左カラム（アバター＋メタ）+ 右カラム（自己紹介＋Skills）。デスクトップ 4:8、モバイル縦積み |
| アバター | 160px 角、`radius.full`（**本書で唯一許される `rounded-full`**）。`border 1px ink.900`、影なし |
| アバター下メタ | `font.mono` `text.xs` `uppercase` `tracking-[0.14em]` で `ROBOTICS ENGINEER` `FREELANCE` `TOKYO, JP` を3行に縦並び |
| 氏名 | `font.sans` 700 `text.3xl` 色 `ink.900`。右カラムの先頭 |
| 氏名サブ | `font.mono` `text.sm` 色 `ink.500`。`Yutaro KIMURA / B-SKY Lab` |
| 自己紹介本文 | `font.sans` `text.base` 色 `ink.900`、最大幅 640px |
| Skills | ラベル `SKILLS` を等幅で上に置く。値は平文のスラッシュ区切り。`Robotics / Embedded / PCB Design / ROS / M5Stack / C, C++, Python / CAD / 3D Printing / Servo Control`。**ピル形状は禁止**（§3） |

### 5.12 SnsLinks.astro

| 項目 | 仕様 |
|---|---|
| 構造 | 縦積みリスト。各項目は 1行で `[ICON][LABEL handle][description][→]` の5つのセル |
| 行 | 高さ 64px、上下 `border rule.soft` の罫線で区切る。`radius.none` |
| 角丸 | なし |
| Hover | 左に 4px `accent.500` のバーがスライドイン、右の矢印が `accent.500` |
| アイコン | 24px SVG、色 `ink.900`、Hover で `accent.500`。背景円（`rounded-full bg-base-100`）は禁止 |
| Qiita / note のロゴ | `Q` `n` の文字を等幅太字で代用。現行通り |

### 5.13 BlogMeta.astro

ブログ記事のメタ（日付・カテゴリ・タグ）表示。

| 項目 | 仕様 |
|---|---|
| 構造 | 横一列。`font.mono` `text.xs` `uppercase` `tracking-[0.14em]`、色 `ink.500` |
| セパレータ | ` · ` 半角スペースつき中黒 |
| 日付 | `YYYY.MM.DD` 形式 |
| カテゴリ | 角括弧で囲む。`[TECHNOLOGY]` |
| タグ | `#` プレフィクス、平文 |

### 5.14 共通: セクション見出し

ページ内のセクション見出しの書式。

```
┌───────────────────────────────────────────────
│  NO. 02                                    NOW
│  Portfolio     ─────────────────
│  最新の制作
└───────────────────────────────────────────────
```

| 要素 | 仕様 |
|---|---|
| 左上 | 等幅 `text.xs` で `NO. 02` など |
| 右上 | 等幅 `text.xs` で状態語 `NOW` `ARCHIVE` `RECENT` 等 |
| 主見出し | `font.sans` 700 `text.3xl` 色 `ink.900` |
| 副見出し | Noto Sans JP 500 `text.base` 色 `ink.500`、主見出しの直下 |
| 下端 | 見出しブロックの下に `border-b 2px ink.900` を引く |

### 5.15 共通: リンクスタイル

- 本文中のリンク: 色 `accent.500`、下線なし、Hover で下線 1px `accent.500` と色 `accent.700`
- ナビリンク: 色 `ink.900`、下線なし、現在ページのみ色 `accent.500` + 下線 1px
- 外部リンク: 本文中では末尾に `↗` を自動で付けない（情報密度が落ちる）。ただし PortfolioDetail の「リンク」ブロックでは付ける

### 5.16 共通: ボタン

塗りボタンを原則使わない。以下の3種のみ定義。

| 種別 | 形 | 用途 |
|---|---|---|
| `btn.text` | 下線付きテキスト＋`→` | 既定のアクション。Hero の CTA もこれ |
| `btn.outline` | 1px `ink.900` 矩形、塗りなし、内側 padding 12-24px | 強調が必要なとき。角丸なし |
| `btn.inverted` | `ink.900` 塗り + `paper.0` 文字 | 最も強い CTA、ページ1箇所まで |

塗りの `bg-accent` 系ボタンは禁止（§3）。

---

## 6. ページ別仕様

### 6.1 Top ページ（`/`、`src/pages/index.astro`）

**構成**:

1. Hero（§5.6）
2. 「RECENT WORK」セクション：最新ポートフォリオ3件を PortfolioCard で表示（§5.9）
3. 「SHORT BIO」セクション：自己紹介を極小の PortfolioList 風レイアウトで。`ABOUT`ページへの導線
4. 「LINKS」セクション：SnsLinks の簡易版（横並びアイコン列）
5. Footer

**セクション間の罫**: 各セクションの上端に 1px の水平罫線を引き、セクション番号ラベル `01` `02` `03` を等幅で配置。

### 6.2 About ページ（`/about.html`、`src/pages/about.astro`）

**構成**:

1. ページ見出し `ABOUT` / `プロフィール・略歴`（§5.14）
2. ProfileSection（§5.11）
3. Timeline（§5.10）
4. SnsLinks（§5.12）

**幅**: `max-w-[720px]` ではなく `max-w-[1120px]` にして ProfileSection の2カラムを活かす。Timeline も2カラムなので広い幅が必要。

### 6.3 Portfolio index ページ（`/portfolio.html`）

**構成**:

1. ページ見出し `PORTFOLIO` / `制作実績 — N 件`（§5.14）
2. カテゴリフィルタ（等幅タブ）。`ALL / ROBOT / BOARD / GADGET`。クリックで同一ページ内アンカーに飛ぶか、JS で絞り込み
3. カテゴリごとに PortfolioList を繰り返し表示。カテゴリ見出しは `NO. 01 / ROBOT` の形で左上に添える

**幅**: `max-w-[1120px]`。

### 6.4 Portfolio detail ページ（`/portfolio/:slug.html`）

**構成**:

1. 上部: 戻るリンク「← PORTFOLIO」（等幅、小）
2. ページ見出し: 日本語タイトル＋英語タイトル。§5.14 に準じるが、`NO.` は作例の `order` を使う
3. メインビジュアル: `aspect-[16/9]`。`radius.none`、`border 1px ink.900`
4. メタブロック: `DATE` `CATEGORY` `TAGS` `LINKS` を2列または4列の等幅グリッドで
5. 本文: `prose` クラスをカスタマイズ（§6.4.1）
6. 下部: 前後の作例へのリンク（あれば）

#### 6.4.1 prose のカスタマイズ

Tailwind typography プラグインの既定を、本書のトークンに合わせて上書きする。最低限、以下を設定。

| 項目 | 値 |
|---|---|
| 本文 | `font.sans` `text.base` 色 `ink.900` line-height 1.85（日本語に合わせる） |
| h2 | `font.sans` 700 `text.2xl` 色 `ink.900`、前 48px 後 16px |
| h3 | `font.sans` 700 `text.xl` |
| リンク | 色 `accent.500`、下線なし、hover で下線 |
| `code` インライン | `font.mono`、背景 `paper.100`、padding `0 4px` |
| 引用 | 左に 2px `ink.900` の罫線、文字はイタリックにしない（英日混在で崩れるため） |
| 画像 | 上下 24px、影なし、`radius.none`、幅 100% |

### 6.5 Blog archive ページ（`/blog.html`）

**構成**:

1. ページ見出し `BLOG ARCHIVE` / `過去記事 — N 件`
2. **年ごとの新聞式グリッド**: 年を年号で大きく（§5.10 の流儀）、その右に記事タイトル＋日付の等幅リスト
3. 以下を繰り返し

### 6.6 Blog post ページ（`/:categories/:year/:month/:day/:slug.html`）

**構成**:

1. 上部: 戻るリンク「← BLOG ARCHIVE」
2. ページ見出し: 記事タイトル。§5.14 に準じる
3. BlogMeta（§5.13）
4. 本文: §6.4.1 の prose
5. 下部: 前後記事へのリンク（すでに `post_pagination` があるなら踏襲）

### 6.7 404 ページ（`/404.html`）

**構成**: 中央寄せでシンプルに。`404` を `text.display`（104px）の等幅で、下に `ページが見つかりません / Not Found`、その下にホームへの下線付きテキストリンク。

---

## 7. アクセシビリティ

### 7.1 コントラスト

- 本文テキスト（`ink.900` / `paper.50`）: 目標 17:1（実測値を確認）
- 補助テキスト（`ink.500` / `paper.50`）: 目標 AA 4.5:1 以上
- `ink.300` は本文・補助テキストで使用禁止。装飾・極小ラベルのみ許可
- リンク（`accent.500` / `paper.50`）: 実測 6.6:1 程度を想定、AA 合格
- リンク Hover（`accent.700` / `paper.50`）: 実測 9:1 程度、AAA 合格

### 7.2 フォーカス

- `focus-visible` 限定で `outline: 2px solid accent.500; outline-offset: 2px;` を全インタラクティブ要素に適用
- `focus` 時のリング表示だけを `no-underline` で消さない
- モバイルメニュー内の最初のフォーカス要素は閉じるボタン

### 7.3 タッチターゲット

- 全インタラクティブ要素は最小 44×44px。Footer の SNS アイコンも `p-3` で確保
- クリック判定は視覚要素より広くてよい（`relative` + `before` 疑似要素で拡張）

### 7.4 スクリーンリーダー

- アバター画像はコンテンツなので `alt="孔明 - B-SKY Lab"` のような固有の説明を付ける
- SVG アイコンのみの要素は `aria-label` を付ける（現状の SnsLinks はできている）
- セクション見出しは `<h2>` を正しく使う

### 7.5 prefers-reduced-motion

- `@media (prefers-reduced-motion: reduce)` で `transition` と `animation` を `none` に
- ScrollToTop のスクロールアニメは `behavior: 'smooth'` を `'auto'` にフォールバック

---

## 8. インタラクション

### 8.1 Hover のルール

- **色変化のみ**を基本とする。形を変えない
- カード Hover は枠線色の変化（`rule.soft` → `ink.900`）＋タイトル色の変化（`ink.900` → `accent.500`）
- PortfolioList Hover は §5.8 に従い、右下サムネの 300ms フェード＋スライド（4px 右→元位置）
- ボタン系は色変化のみ、scale や shadow は禁止

### 8.2 トランジション

- 既定: `transition-colors duration-200 ease-out`
- 長めの遷移（PortfolioList サムネ）: `duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]`
- それ以外のイージングは使わない

### 8.3 スクロール連動

- 連動効果は原則なし。Hero に入った時のフェードインのようなエフェクトは使わない
- ただし Hero の下辺の 1px 罫線が固定ヘッダに「粘着」して見える程度の効果は許容

---

## 9. レスポンシブ方針

### 9.1 モバイルファースト

- 360px 幅（iPhone SE 世代）でも主要情報が全て読めること
- ガター 24px を下限。本文の水平パディングは 24px

### 9.2 各ブレークでのふるまい

| ブレーク | 変化点 |
|---|---|
| < sm (640px) | 全て縦積み。ヘッダはハンバーガーのみ |
| sm–md (640–768) | グリッドは 2 カラム。Hero のメタは右上から下に移動 |
| md (768) | デスクトップナビ表示、PortfolioList のタグ列が現れる |
| lg (1024) | PortfolioList の hover サムネが現れる |
| xl (1280) | 最大幅 1120/1200px で固定 |

---

## 10. 実装制約

### 10.1 技術スタック再確認

- Astro v5（依存関係は `package.json`、解決済みバージョンは `package-lock.json` を参照）
- Tailwind CSS v3.4 + `@tailwindcss/typography` v0.5
- `remark-math` + `rehype-katex`（既存ブログ記事の数式用、触らない）
- Node.js / npm

### 10.2 URL 保持要件

- 既存ブログ41件の URL `/:categories/:year/:month/:day/:slug.html` を保持
- Portfolio は `/portfolio/:slug.html`
- Top は `/` と `/index.html`
- About は `/about.html`
- Blog archive は `/blog.html`

### 10.3 BASE_URL 扱い

- GitHub Pages では `https://kim-xps12.github.io/b-sky-lab/` 配信のため、`astro.config.mjs` の `base: '/b-sky-lab'` を遵守
- コンポーネント内の絶対パスは `import.meta.env.BASE_URL` もしくは Astro の `<a href={`${base}/...`}>` 経由で組み立てる
- Markdown と frontmatter の内部パスは `/b-sky-lab/` から始める

### 10.4 既存 `.md` コンテンツとの互換

- `src/content/blog/*.md`（41件） の frontmatter スキーマは変更しない
- `src/content/portfolio/*.md` の frontmatter は `title` `titleEn` `description` `descriptionEn` `category` `thumbnail` `date` `tags` `links` `order` を継続
- 既存記事の本文に含まれる画像パス・相対リンクは壊さない

---

## 11. 品質保証

### 11.1 ビルド通過

- `npm run build` がエラー・警告なしで完走すること
- `npm run dev` で `localhost:4321/b-sky-lab/` を開き全ページ目視確認

### 11.2 リンク切れ 0

- 内部リンクの404が無いこと。特に既存ブログ記事URL、Portfolioカード→詳細ページ

### 11.3 タッチターゲット検査

- 全インタラクティブ要素が 44×44px 以上であること。ブラウザのデベロッパツールで個別に確認

### 11.4 コントラスト検査

- Lighthouse もしくは axe DevTools を用いて Accessibility スコアを計測し、**全ページ 95 以上**を目標とする

### 11.5 パフォーマンス

- LCP < 2.5s（ローカル環境、3G Fast 相当）
- 画像は `loading="lazy"`、Hero のメインビジュアルは `loading="eager"` + `fetchpriority="high"`

---

## 付録A: 現状 (before) と新 (after) の対応表（主要コンポーネント）

| コンポーネント | before（現状） | after（本書） |
|---|---|---|
| Hero | 丸アイコン中央寄せ＋青CTA | 左寄せタイポ主導、等幅メタ、下線付きテキストリンク |
| Header ロゴ | `font-bold text-lg` | 等幅 `uppercase tracking-[0.14em]` |
| Header ナビ | 日本語混じり | 全て大文字英語、等幅 |
| PortfolioCard | 青枠 hover ＋ scale-105 | 黒枠 hover、拡大なし |
| PortfolioGrid | グリッド一本 | トップページ限定のカード並び |
| PortfolioList | 未使用・未完 | **メインの一覧表現**。editorial list |
| Timeline | 青ドット＋青ピル＋左ボーダー | 新聞式 2カラム、巨大年号 |
| ProfileSection | 青ピルタグ Skills | スラッシュ区切りの平文 Skills |
| Skills タグ | `rounded-full bg-blue-50` | 平文 `/` 区切り |
| CTA ボタン | `rounded-lg bg-accent` | 下線付きテキスト＋矢印 |
| 角丸全般 | `rounded-lg` 多用 | 既定 `radius.none` |
| 影全般 | `shadow-md` `shadow-lg` | 既定なし |
| アバター | 全画面で登場 | About にのみ登場 |

---

## 付録B: フォント読み込み方針

`BaseLayout.astro` の head 内を以下の通りに整理する。

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Noto+Sans+JP:wght@400;500;700&family=JetBrains+Mono:wght@400;500&display=swap"
  rel="stylesheet"
/>
```

- `display=swap` は維持
- 不要なウェイトは除外（Inter 600 は使わない）
- 将来的にセルフホストに切替える場合は `public/fonts` に .woff2 を配置、CSS で `@font-face` 定義

---

## 付録C: Tailwind config の具体実装例

以下は `tailwind.config.mjs` の参考実装。実装者はこれを雛形にしつつ、§2 のトークンに忠実に差し替えること。

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#0B0B0F',
          700: '#2A2A30',
          500: '#4A4A52',
          300: '#8B8B93',
        },
        paper: {
          0: '#FFFFFF',
          50: '#FAFAF7',
          100: '#F1F0EA',
        },
        rule: {
          soft: '#E5E3DC',
          hard: '#1A1A1F',
        },
        accent: {
          50:  '#EEF3FB',
          100: '#D9E3F5',
          200: '#B5C7EA',
          500: '#0B4FAD',
          DEFAULT: '#0B4FAD',
          700: '#083A80',
          900: '#041E43',
        },
        'accent-alt': {
          500: '#0E9FB6',
        },
      },
      fontFamily: {
        sans: ['"Inter"', '"Noto Sans JP"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        xs:  ['0.6875rem', { lineHeight: '1rem' }],
        sm:  ['0.8125rem', { lineHeight: '1.25rem' }],
        base:['0.9375rem', { lineHeight: '1.625rem' }],
        md:  ['1.0625rem', { lineHeight: '1.75rem' }],
        lg:  ['1.25rem',   { lineHeight: '1.875rem' }],
        xl:  ['1.5rem',    { lineHeight: '2.125rem' }],
        '2xl':['2rem',     { lineHeight: '2.5rem' }],
        '3xl':['2.5rem',   { lineHeight: '3rem' }],
        '4xl':['3.5rem',   { lineHeight: '3.75rem' }],
        '5xl':['4.5rem',   { lineHeight: '4.75rem' }],
        display: ['6.5rem', { lineHeight: '1' }],
      },
      letterSpacing: {
        mono: '0.14em',
        tightish: '-0.01em',
        jpNormal: '0.02em',
      },
      borderRadius: {
        none: '0',
        sm: '2px',
        md: '4px',
      },
      maxWidth: {
        prose: '720px',
        page: '1120px',
        wide: '1200px',
      },
      screens: {
        // Tailwind default
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
```

---

## 改訂履歴

| 日付 | 版 | 変更者 | 変更概要 |
|---|---|---|---|
| 2026-04-18 | 1.0 | 孔明 / Cowork | 初版。ヒアリング結果に基づく確定方針を反映 |
| 2026-04-18 | 1.1 | 孔明 / Claude Code | §2.1.1 paper 系と rule.soft を暖色寄り(#FAFAF7 等)から寒色寄り(#F8F9FB 等)に変更。工学系／アクセント青との色相整合を優先し、暖色紙感の romantic さを撤去 |
| 2026-12-29 | 1.2 | 孔明 / Claude Code | §5.6.2 Hero の「右側 or 下部メタ」（計測系のダミー表示、撤去済み）を、作例写真のコラージュに置き換え |
| 2026-12-29 | 1.3 | Codex | 参照先、初期設計の位置付け、依存バージョンと Markdown のパス表記を整理 |
