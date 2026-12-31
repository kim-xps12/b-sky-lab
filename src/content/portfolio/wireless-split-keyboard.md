---
title: "完全無線型左右分割キーボード"
titleEn: "Wireless Split Keyboard"
description: "JIS 配列・ロープロファイル・真っ白デザインの左右分割キーボード．左右間も PC 間も BLE で完全無線．基板・ケース・キーキャップを自設計し ZMK で動かした自作キーボード．"
descriptionEn: "A JIS-layout low-profile split keyboard with BLE between halves and to the host. Custom PCB, 3D-printed case and keycaps, ZMK firmware."
highlights:
  配列: "JIS ベース"
  キー数: "左 31・右 39"
  通信: "Bluetooth LE"
  ファームウェア: "ZMK Firmware"
category: gadget
card:
  title: "完全無線型左右分割キーボード"
  description: "左右の接続も PC との通信も Bluetooth LE を使う JIS 配列のキーボードです．基板からキーキャップまで自作しました．"
  image: /b-sky-lab/images/portfolio/wireless-split-keyboard/15_split.jpg
thumbnail: /b-sky-lab/images/portfolio/wireless-split-keyboard/cover.jpg
date: 2022-05-08
tags: [Keyboard, BLE, Split Keyboard, JIS, ZMK, Self-made]
links:
  - label: "開発記事（note）"
    url: "https://note.com/b_sky_lab/n/n9fbacc2c5264"
order: 1
---

## 概要

JIS 配列・ロープロファイル・完全無線・真っ白デザインを満たす左右分割キーボードを自作した作例です．左右のハーフ間も PC 間もすべて BLE（Bluetooth Low Energy）でつながっており，ケーブルを一切使わずに運用できます．市販されていない JIS × ロープロファイル × 白のキーキャップセットを Fusion 360 で全キー分設計し，基板・ケースとあわせて家庭の 3D プリンタで仕上げました．ファームウェアは ZMK Firmware ベース．全体プロデュースとメカ／基板レイアウトを孔明，回路設計と ZMK 整備を妻（[@eternalfriend17](https://x.com/eternalfriend17)）が担当した夫婦ペア開発です．

![合体状態の全景．左右ハーフ間も PC 間もケーブルが一切無く，キャップ・ケースを真っ白で揃えた](/b-sky-lab/images/portfolio/wireless-split-keyboard/00_hero.jpg)

## 推しポイント

- 左右間・PC 間ともに BLE でつながる完全無線トポロジ
- sphh jp v2 インスパイアの継ぎ目噛み合わせデザイン × JIS 配列
- Fusion 360 で全キー分を起こした自作ロープロファイルキーキャップ
- キャップ本体 × 刻印を 2 色フィラメントで多色 3D プリント
- Seeed XIAO BLE nRF52840 × Charlieplex 構成で GPIO 不足を解消

## コンセプト

- **理想の左右分割キーボードを自作する** — 既製品で「左右分割／PC 無線／左右間無線／JIS 配列／真っ白」の 5 要件を同時に満たすものが見つからなかったため，最初から作る方針に切り替えた
- **`sphh jp v2` に着想を得た JIS 寄せレイアウト** — 分割面の噛み合わせが綺麗な a bit keys の `sphh jp v2` を下敷きにしつつ，JIS 配列へ極力近づけ，手癖に合わせて微調整
- **夫婦ペア開発** — 全体プロデュース・基板レイアウト・キーキャップ／ケース 3D 設計を孔明，環境設営・回路設計・ZMK ファーム整備を妻（[@eternalfriend17](https://x.com/eternalfriend17)）が担当する分担で開発

## 主要スペック

| 項目 | 内容 |
|---|---|
| 配列 | JIS 配列ベース（sphh jp v2 インスパイア） |
| キー数 | 左 31 キー／右 39 キー |
| マイコン | Seeed XIAO BLE nRF52840（左右各 1 基） |
| キーマトリクス | Charlieplex 方式（GPIO 削減用） |
| PC 接続 | BLE（Bluetooth Low Energy） |
| 左右間接続 | BLE（完全無線） |
| ファームウェア | ZMK Firmware |
| キースイッチ | Kailh White Rain Switch（POM，ロープロファイル） |
| キーキャップ | Fusion 360 自設計 + 3D プリント（Polyterra PLA 白＋ eSUN PLA+ シルバー刻印） |
| ケース | Fusion 360 自設計 + 3D プリント（Polyterra PLA 白） |
| 基板設計 | KiCad |
| 基板製造 | JLCPCB（試作は緑，本番は白予定） |
| 運用形態 | 完全無線（ケーブルレス） |
| 現状 | 試作完了．キット化に向けた微調整中，BOOTH での頒布を予定 |

## 制作プロセス

### キーレイアウトを決める

設計のベースとしたのは a bit keys の `sphh jp v2`．HHKB 系の並びをベースにしながら，JIS 配列に極力寄せ，手癖に合わせて数キーを微調整した．下図は左半分のトッププレートの初期案で，分割面の切れ込み（右側との噛み合わせ）がそのまま基板・プレート・ケースの輪郭に引き継がれている．

![sphh jp v2 を下敷きにした左半分の初期レイアウト案．分割面の切れ込みが基板・ケースの輪郭まで連動する](/b-sky-lab/images/portfolio/wireless-split-keyboard/01_layout_initial.png)

### マイコンを選ぶ

キー数は左 31・右 39．通常のキーマトリクスで素直に組むと GPIO が足りない．候補だった `xiao nRF52840 Plus`（ピン増設版）は半田付け難易度が高く見送り，**通常版の Seeed XIAO BLE nRF52840 を Charlieplex 方式と組み合わせる**ことで，限られたピンで左右それぞれのマトリクスを読み切る方針に決めた．BLE コントローラを内蔵しているため，ハーフ間・PC 間の無線化もこの MCU 1 種で完結する．

### 回路と基板を設計する

回路は妻（[@eternalfriend17](https://x.com/eternalfriend17)）が KiCad で起こし，Charlieplex のお手本回路をベースに左右のキー数に合わせて構成した．ERC のエラー・警告が完全に消えるまで修正を重ねている．

![左キーボードの回路図．Charlieplex のお手本回路を左 31 キー用に構成](/b-sky-lab/images/portfolio/wireless-split-keyboard/02_circuit_left.png)

![右キーボードの回路図．右側は 39 キーと多いため配線数も増える](/b-sky-lab/images/portfolio/wireless-split-keyboard/03_circuit_right.png)

基板パターンは孔明が担当．マイコンを両端外側に暫定配置して配線を引き，`sphh jp v2` と同じく分割面が噛み合うシルエットへ仕上げた．右ハーフはキー数が多い分だけ横幅が広がり，XIAO の配置分でさらに伸びている．

![左キーボード基板．マイコンを外側に寄せ，Charlieplex の配線網を内側に展開](/b-sky-lab/images/portfolio/wireless-split-keyboard/04_pcb_left.png)

![左キーボード基板の 3D プレビュー．スイッチソケットとマイコン位置を確認](/b-sky-lab/images/portfolio/wireless-split-keyboard/05_pcb_left_3d.png)

![右キーボード基板．キー数に合わせて横幅が広がる](/b-sky-lab/images/portfolio/wireless-split-keyboard/06_pcb_right.png)

![右キーボード基板の 3D プレビュー](/b-sky-lab/images/portfolio/wireless-split-keyboard/07_pcb_right_3d.png)

製造は JLCPCB．最小ロット（左右各 5 枚）で約 $30，約 1 週間で到着する．試作は緑色基板で動作確認，本番ロットは白色基板で発注予定．

### スイッチプレートも基板化する

トッププレート（スイッチプレート）とボトムプレートも KiCad 上で基板として設計している．XIAO が載る領域は厚みが干渉するため逃げ（切り欠き）を設けた．試作は 3D プリントで代用，本番は JLCPCB に他の基板と同時発注する流れを想定．

![左トッププレート．キースイッチ用の角穴と XIAO 用の逃げを持つ](/b-sky-lab/images/portfolio/wireless-split-keyboard/08_plate_left.png)

![右トッププレート．キー数が多いぶん穴数も増える](/b-sky-lab/images/portfolio/wireless-split-keyboard/09_plate_right.png)

### キーキャップを全キー自設計する

JIS × ロープロファイル × 刻印入りのキーキャップセットは市販されておらず，既製品購入は早々に諦めて Fusion 360 での自設計に切り替えた．Cherry MX の寸法参考資料で軸の仕様を確認したのち，シンプルな形状で全キーを並べ，刻印は**並べた状態のキャップ群に対して一気に掘り込む**ことで印字のばらつきを抑えている．

![Fusion 360 で全キーキャップを並べて刻印を一括で掘り込んだところ](/b-sky-lab/images/portfolio/wireless-split-keyboard/10_keycap_design.png)

出力は家庭用 3D プリンタ．キャップ本体を Polyterra PLA 白，刻印を eSUN PLA+ シルバーに割り当てて多色印刷した．切替部は裏側から見ると層がきれいに分かれていることがわかる．

![多色印刷したキャップ群の裏面．本体とシルバー刻印のレイヤが綺麗に分かれている](/b-sky-lab/images/portfolio/wireless-split-keyboard/11_keycap_back.jpg)

![完成したキーキャップ．想像していたよりもかなり綺麗に仕上がった](/b-sky-lab/images/portfolio/wireless-split-keyboard/12_keycap_done.jpg)

### ケースと基板カバーを設計する

ケースは**側面まで真っ白に覆う**ボトム形状．KiCad から出力した基板 STEP を Fusion 360 に取り込み，マージン付きの壁と支柱を生やす形で設計している．左右の基板カバーも同じファイルで整備し，基板形状を片側（KiCad）だけで一元管理できるようにした．

![Fusion 360 でのケース 3D 設計．基板 STEP をインポートし壁・支柱を生やす](/b-sky-lab/images/portfolio/wireless-split-keyboard/13_case_3d.png)

見た目重視で薄く作ったため，試作の壁は薄く割れやすい仕上がりになっている．キット化にあたっては強度確保のため**上下サンドイッチ式**に変更する予定．

![3D プリントで出力したケース．試作は見た目重視で壁が薄い．キット化時は上下サンドイッチ式へ強化予定](/b-sky-lab/images/portfolio/wireless-split-keyboard/14_case_printed.jpg)

### ファームウェアを入れる

nRF52840 系の定番である **ZMK Firmware** を採用．将来的なトラックボール追加などの拡張を見据えた選択で，細かな設定は公式ドキュメントの手順に沿う．キット化時はリポジトリに設定ファイル込みで公開する予定．

### 組み立て・完成

キースイッチは遊舎工房で購入した `Kailh White Rain Switch`（POM 製のロープロファイル，149 円）を採用．自己潤滑性と白基調への親和性を優先した．ZMK を焼き込んで動作確認した後の，完成状態が以下．

![分割状態．ハーフ間はケーブルレスで置き場所を自由にとれる](/b-sky-lab/images/portfolio/wireless-split-keyboard/15_split.jpg)

![合体状態．分割面の切れ込みが噛み合い，1 枚のキーボードのようにまとまる](/b-sky-lab/images/portfolio/wireless-split-keyboard/16_combined.jpg)

### iPad mini と組み合わせた様子

完全無線ゆえに iPad mini のような小型端末と一緒に持ち運べる．中央に iPad mini を置き，両脇に左右ハーフを広げる運用だと，ノート PC より自由な角度で手首を置ける．

![iPad mini と分割キーボードを組み合わせた運用例．中央に iPad mini を置いて両脇に左右ハーフを広げる](/b-sky-lab/images/portfolio/wireless-split-keyboard/17_ipad_size.jpg)

## 動作の様子

ZMK ファームを焼き込んだ後の動作確認の様子を，妻（[@eternalfriend17](https://x.com/eternalfriend17)）が投稿したツイートから引用する．

<blockquote class="twitter-tweet" data-lang="ja" data-dnt="true">
  <a href="https://twitter.com/eternalfriend17/status/2006205777183482261">@eternalfriend17 による動作確認ツイート その 1</a>
</blockquote>

<blockquote class="twitter-tweet" data-lang="ja" data-dnt="true">
  <a href="https://twitter.com/eternalfriend17/status/2006207099081298174">@eternalfriend17 による動作確認ツイート その 2</a>
</blockquote>

## 開発の経緯

- 既存分割キーボード（KeyBall61）を BLE Micro Pro で完全無線化した経験をきっかけに，JIS × 完全無線 × 真っ白の左右分割キーボードを自作する構想が立ち上がる
- a bit keys の `sphh jp v2` に出会い，分割面の噛み合わせデザインと JIS 配列の魅力を下敷きにすることを決定．自作キーボード設計ガイド（サリチル酸氏）で設計知識を習得する
- Fusion 360 で JIS ロープロファイルキーキャップ全種を 3D 設計し，自宅 3D プリンタで多色印刷．想定以上に綺麗な仕上がりを確認
- KiCad で左 31 キー／右 39 キーの Charlieplex 回路と基板を設計．妻（[@eternalfriend17](https://x.com/eternalfriend17)）が回路，孔明が基板パターンとレイアウトを担当
- JLCPCB に試作ロット（左右各 5 枚，約 $30）を発注．到着後に 3D プリントのケース・キーキャップと組み合わせて試作を完成
- ZMK Firmware を焼き込み，`Kailh White Rain Switch` を装着して動作確認
- 2025-12-31 に [開発記事（note）](https://note.com/b_sky_lab/n/n9fbacc2c5264) で経緯を公開．キット化に向けた微調整を継続中（本番基板は白，ケースは上下サンドイッチ式への強度強化を予定）

## 参考

- a bit keys [『sphh jp v2 ビルドガイド』](https://abitkeys.com/sphhjp/build_v2.html) — 分割面の噛み合わせデザインと JIS 寄せレイアウトの下敷きにした市販キット
- a bit keys [『sphh jp v2（BOOTH）』](https://booth.pm/ja/items/4678724) — 上記キットの頒布ページ
- サリチル酸 [『自作キーボード設計ガイド』](https://salicylic-acid3.hatenablog.com/entry/guide1-introduction) — 設計知識をまとめて学んだ入門資料（BOOTH で紙＋ PDF セット購入）
- 秋月電子通商 [『Seeed XIAO BLE nRF52840』](https://akizukidenshi.com/catalog/g/g117341/) — 採用マイコンの入手ページ
- Self-Made Keyboards in Japan [『Cherry MX』](https://scrapbox.io/self-made-kbds-ja/Cherry_MX) — キーキャップ寸法の参考にした一次情報
- ZMK Project [『Introduction to ZMK』](https://zmk.dev/docs) — 採用したファームウェアの公式ドキュメント
- 遊舎工房 [『Kailh White Rain Switch』](https://shop.yushakobo.jp/products/9681) — 採用したロープロファイルキースイッチ（POM 素材）
