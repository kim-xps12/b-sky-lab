---
title: "完全無線型左右分割キーボード"
titleEn: "Tws-lp-jis60 Wireless Split Keyboard"
description: "Tws-lp-jis60は，左右間もPCとの接続も無線のJIS配列キーボードです．上下のプレートを3Dプリント製から白いプリント基板に変更し，打鍵時の安定感を高めました．"
descriptionEn: "Tws-lp-jis60 is a low-profile JIS split keyboard with Bluetooth LE and ZMK. White PCBs replace the 3D-printed top and bottom plates for a steadier typing feel."
highlights:
  配列: "JISベース"
  キー数: "左31・右39"
  通信: "Bluetooth LE"
  ファームウェア: "ZMK Firmware"
category: gadget
card:
  title: "完全無線型左右分割キーボード"
  description: "左右を離しても，ぴったり合わせても使えます．左右間もPCとの接続もBluetooth LEで無線化しました．"
thumbnail: /b-sky-lab/images/portfolio/wireless-split-keyboard/cover.jpg
date: 2022-05-08
tags: [Keyboard, BLE, Split Keyboard, JIS, ZMK, Self-made]
links:
  - label: "白い基板の発注と組み立て（note）"
    url: "https://note.com/b_sky_lab/n/n293d992c1dc6"
  - label: "初期試作の開発記事（note）"
    url: "https://note.com/b_sky_lab/n/n9fbacc2c5264"
order: 1
---

## 概要

**Tws-lp-jis60**は，左右を離しても中央でかみ合わせても使える白いロープロファイルキーボードです．左右の通信にもPCとの接続にもBluetooth LEを使い，机の上で自由に配置できるようにしました．普段使っているJIS配列を基にキーの位置を調整し，キーキャップも全キー分設計しました．

![iPad miniを中央に置き，左右のキーボードを手首の角度に合わせて離した配置](/b-sky-lab/images/portfolio/wireless-split-keyboard/19_ipad_split.jpg)

左右を合わせると，分割面の切り欠きがかみ合います．ノートPCを使うときは，本体の両脇に置くこともできます．

![iPad miniの前で左右を合わせたTws-lp-jis60](/b-sky-lab/images/portfolio/wireless-split-keyboard/20_ipad_joined.jpg)
![MacBook Airの左右に分けて置いたTws-lp-jis60](/b-sky-lab/images/portfolio/wireless-split-keyboard/21_laptop.jpg)

## 白い基板での組み立て

初期試作では，キースイッチを支えるトッププレートと底面のボトムプレートを3Dプリンタで作りました．本設計版では，この2枚に白いプリント基板を使っています．キーを押したときに安定感があり，試作機よりも打ちやすくなりました．

![PCBWayから届いた白い基板．左右それぞれにメイン基板，スイッチ用の角穴が並ぶトッププレート，ボトムプレートがあります．](/b-sky-lab/images/portfolio/wireless-split-keyboard/18_white_boards.jpg)

**本設計版の試作基板はPCBWayから提供を受けました．** KiCadのPCBWayプラグインを使い，PCBエディターから製造データを書き出してアップロードしました．ソルダーレジストは白を指定し，基板の端面にはんだ付けができるように端面スルーホールの加工も指定しました．

## 推しポイント

- 左右間もPCとの通信もBLEで無線接続します．
- sphh jp v2を参考に，分割面がかみ合うJIS配列にしました．
- Fusion 360で全キー分のロープロファイルキーキャップを設計しました．
- キャップ本体と刻印を2色のフィラメントで3Dプリントしました．
- Seeed XIAO BLE nRF52840 × Charlieplex構成でGPIO不足を解消しました．

## コンセプト

- **理想の左右分割キーボードを自作する** — 既製品で「左右分割／PC無線／左右間無線／JIS配列／真っ白」の5要件を同時に満たすものが見つからなかったため，最初から作る方針に切り替えました．
- **`sphh jp v2`に着想を得たJIS寄せレイアウト** — 分割面の噛み合わせが綺麗なa bit keysの`sphh jp v2`を下敷きにしつつ，JIS配列へ極力近づけ，手癖に合わせて微調整しました．

## 主要スペック

| 項目 | 内容 |
|---|---|
| 配列 | JIS配列ベース（sphh jp v2インスパイア） |
| キー数 | 左31キー／右39キー |
| マイコン | Seeed XIAO BLE nRF52840（左右各1基） |
| キーマトリクス | Charlieplex方式（GPIO削減用） |
| PC接続 | BLE（Bluetooth Low Energy） |
| 左右間接続 | BLE（完全無線） |
| ファームウェア | ZMK Firmware |
| キースイッチ | Kailh White Rain Switch（POM，ロープロファイル） |
| キーキャップ | Fusion 360自設計 + 3Dプリント（Polyterra PLA白＋ eSUN PLA+ シルバー刻印） |
| ケース | Fusion 360自設計 + 3Dプリント（Polyterra PLA白） |
| 基板設計 | KiCad |
| 基板製造 | 初期試作はJLCPCB（緑），本設計版はPCBWay（白，提供） |
| 本設計版の構成 | 左右各3枚（メイン基板，トッププレート，ボトムプレート） |
| 運用形態 | 完全無線（ケーブルレス） |
| 現状 | 本設計版が完成し，BOOTHでのキット頒布に向けて準備しています． |

## 初期試作と設計の経緯

### キーレイアウトを決める

設計のベースとしたのはa bit keys氏の`sphh jp v2`です．HHKB系の並びをベースにしながら，JIS配列に極力寄せ，手癖に合わせて数キーを微調整しました．下図は左半分のトッププレートの初期案で，分割面の切れ込み（右側との噛み合わせ）がそのまま基板・プレート・ケースの輪郭に引き継がれています．

![sphh jp v2を下敷きにした左半分の初期レイアウト案．分割面の切れ込みが基板・ケースの輪郭にも反映されています．](/b-sky-lab/images/portfolio/wireless-split-keyboard/01_layout_initial.png)

### マイコンを選ぶ

キー数は左31個，右39個です．通常のキーマトリクスで素直に組むとGPIOが足りません．候補だった`xiao nRF52840 Plus`（ピン増設版）は半田付け難易度が高く見送り，**通常版のSeeed XIAO BLE nRF52840をCharlieplex方式と組み合わせる**ことで，限られたピンで左右それぞれのマトリクスを読み切る方針に決めました．BLEコントローラを内蔵しているため，左右間・PC間の無線化もこのMCU 1種で完結します．

### 回路と基板を設計する

回路はKiCadで起こし，Charlieplexのお手本回路をベースに左右のキー数に合わせて構成しました．

![左キーボードの回路図．Charlieplexのお手本回路を左側の31キーに合わせて構成しました．](/b-sky-lab/images/portfolio/wireless-split-keyboard/02_circuit_left.png)

![右キーボードの回路図．右側は39キーと多いため配線数も増えます．](/b-sky-lab/images/portfolio/wireless-split-keyboard/03_circuit_right.png)

基板パターンは孔明が担当しました．マイコンを両端外側に暫定配置して配線を引き，`sphh jp v2`と同じく分割面が噛み合うシルエットへ仕上げました．右半分はキー数が多い分だけ横幅が広がり，XIAOの配置分でさらに伸びています．

![左キーボード基板．マイコンを外側に寄せ，Charlieplexの配線網を内側に配置しました．](/b-sky-lab/images/portfolio/wireless-split-keyboard/04_pcb_left.png)

![左キーボード基板の3Dプレビュー．スイッチソケットとマイコンの位置を確認できます．](/b-sky-lab/images/portfolio/wireless-split-keyboard/05_pcb_left_3d.png)

![右キーボード基板．キー数に合わせて横幅が広がります．](/b-sky-lab/images/portfolio/wireless-split-keyboard/06_pcb_right.png)

![右キーボード基板の3Dプレビュー](/b-sky-lab/images/portfolio/wireless-split-keyboard/07_pcb_right_3d.png)

初期試作では，緑色のメイン基板をJLCPCBに発注しました．左右各5枚で約30米ドル，納期は約1週間でした．

### スイッチプレートも基板化する

トッププレートとボトムプレートの輪郭もKiCadで設計しました．XIAOとプレートが干渉しないように，マイコンを載せる部分には切り欠きを設けました．

![左トッププレート．キースイッチ用の角穴とXIAO用の切り欠きがあります．](/b-sky-lab/images/portfolio/wireless-split-keyboard/08_plate_left.png)

![右トッププレート．キー数が多いぶん穴数も増えます．](/b-sky-lab/images/portfolio/wireless-split-keyboard/09_plate_right.png)

### キーキャップを全キー自設計する

JIS × ロープロファイル × 刻印入りのキーキャップセットは市販されておらず，既製品購入は早々に諦めてFusion 360での自設計に切り替えました．Cherry MXの寸法参考資料で軸の仕様を確認したのち，シンプルな形状で全キーを並べ，刻印は**並べた状態のキャップ群に対して一気に掘り込む**ことで印字のばらつきを抑えています．

![Fusion 360で全キーキャップを並べて刻印を一括で掘り込んだところ](/b-sky-lab/images/portfolio/wireless-split-keyboard/10_keycap_design.png)

出力には家庭用3Dプリンタを使いました．キャップ本体をPolyterra PLA白，刻印をeSUN PLA+ シルバーに割り当てて多色印刷しました．切替部は裏側から見ると層がきれいに分かれていることがわかります．

![多色印刷したキャップ群の裏面．本体とシルバー刻印のレイヤがきれいに分かれています．](/b-sky-lab/images/portfolio/wireless-split-keyboard/11_keycap_back.jpg)

![完成したキーキャップ．想像していたよりもかなりきれいに仕上がりました．](/b-sky-lab/images/portfolio/wireless-split-keyboard/12_keycap_done.jpg)

### ケースと基板カバーを設計する

ケースは**側面まで真っ白に覆う**形状にしました．KiCadから出力した基板STEPをFusion 360に取り込み，マージン付きの壁と支柱を生やす形で設計しています．左右の基板カバーも同じファイルで整備し，基板形状を片側（KiCad）だけで一元管理できるようにしました．

![Fusion 360でのケース3D設計．基板のSTEPデータを取り込み，壁と支柱を設計しました．](/b-sky-lab/images/portfolio/wireless-split-keyboard/13_case_3d.png)

初期試作では外観を重視して側壁を薄くしたため，割れやすい部分がありました．そこで，メイン基板を上下のプレートで挟む構造を検討しました．

![初期試作で3Dプリントした白いケースと薄い側壁](/b-sky-lab/images/portfolio/wireless-split-keyboard/14_case_printed.jpg)

### ファームウェアを入れる

nRF52840系の定番である**ZMK Firmware**を採用しました．将来的なトラックボール追加などの拡張を見据えた選択で，細かな設定は公式ドキュメントの手順に沿います．キット化時はリポジトリに設定ファイル込みで公開する予定です．

### 初期試作の組み立て

キースイッチは遊舎工房で購入した`Kailh White Rain Switch`（POM製のロープロファイル，149円）を採用しました．自己潤滑性と白基調への親和性を優先しました．以下の写真は，ZMKを書き込んで動作を確認した後の様子です．

![分割状態．完全ケーブルレスで置き場所を自由に選べます．](/b-sky-lab/images/portfolio/wireless-split-keyboard/15_split.jpg)

![合体状態．分割面の切れ込みが噛み合い，1枚のキーボードのようにまとまります．](/b-sky-lab/images/portfolio/wireless-split-keyboard/16_combined.jpg)

### 初期試作とiPad miniを組み合わせた様子

完全無線なので，iPad miniのような小型端末と一緒に持ち運べます．中央にiPad miniを置き，両脇に左右を広げる運用だと，ノートPCより自由な角度で手首を置けます．

![iPad miniと分割キーボードを組み合わせた運用例．中央にiPad miniを置いて両脇に左右のキーボードを置いています．](/b-sky-lab/images/portfolio/wireless-split-keyboard/17_ipad_size.jpg)

## 初期試作の動作確認

<blockquote class="twitter-tweet" data-lang="ja" data-dnt="true">
  <a href="https://twitter.com/eternalfriend17/status/2006205777183482261">@eternalfriend17による動作確認ツイート その1</a>
</blockquote>

<blockquote class="twitter-tweet" data-lang="ja" data-dnt="true">
  <a href="https://twitter.com/eternalfriend17/status/2006207099081298174">@eternalfriend17による動作確認ツイート その2</a>
</blockquote>

## 開発の経緯

- 既存分割キーボード（KeyBall61）をBLE Micro Proで完全無線化した経験をきっかけに，JIS × 完全無線 × 真っ白の左右分割キーボードを自作しようと考えました．
- a bit keysの`sphh jp v2`に出会い，分割面の噛み合わせデザインとJIS配列の魅力を下敷きにすることを決定しました．自作キーボード設計ガイド（サリチル酸氏）で設計知識を学びました．
- Fusion 360でJISロープロファイルキーキャップ全種を3D設計し，自宅3Dプリンタで多色印刷しました．想定以上に綺麗な仕上がりを確認しました．
- JLCPCBに試作ロット（左右各5枚，約$30）を発注しました．到着後に3Dプリントのケース・キーキャップと組み合わせて試作を完成させました．
- ZMK Firmwareを焼き込み，`Kailh White Rain Switch`を装着して動作を確認しました．
- 2025-12-31に[初期試作の開発記事（note）](https://note.com/b_sky_lab/n/n9fbacc2c5264)を公開しました．
- 2026-02-10にPCBWayから[白い基板と上下のプレート](https://x.com/eternalfriend17/status/2033061741228339265)が届きました．
- 2026-05-15に[本設計版の完成写真](https://x.com/eternalfriend17/status/2055236262462898496)を公開しました．
- 2026-06-19にPCBWayへの発注手順と製造費，納期をまとめたレビューをnoteで公開しました．

## 参考

- a bit keys[『sphh jp v2ビルドガイド』](https://abitkeys.com/sphhjp/build_v2.html) — 分割面の噛み合わせデザインとJIS寄せレイアウトの下敷きにした市販キットです．
- a bit keys[『sphh jp v2（BOOTH）』](https://booth.pm/ja/items/4678724) — 上記キットの頒布ページです．
- サリチル酸 [『自作キーボード設計ガイド』](https://salicylic-acid3.hatenablog.com/entry/guide1-introduction) — 設計知識をまとめて学んだ入門資料です．BOOTHで紙の本とPDFのセットを購入しました．
- 秋月電子通商 [『Seeed XIAO BLE nRF52840』](https://akizukidenshi.com/catalog/g/g117341/) — 採用マイコンの入手ページです．
- Self-Made Keyboards in Japan[『Cherry MX』](https://scrapbox.io/self-made-kbds-ja/Cherry_MX) — キーキャップ寸法の参考にした一次情報です．
- ZMK Project[『Introduction to ZMK』](https://zmk.dev/docs) — 採用したファームウェアの公式ドキュメントです．
- 遊舎工房 [『Kailh White Rain Switch』](https://shop.yushakobo.jp/products/9681) — 採用したロープロファイルキースイッチ（POM素材）です．
