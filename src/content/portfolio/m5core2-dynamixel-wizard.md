---
title: "M5Core2 DYNAMIXEL Wizard"
titleEn: "M5Core2 DYNAMIXEL Wizard"
description: "M5Core2 のタッチ液晶で DYNAMIXEL サーボの ID / Baudrate を設定・確認できる GUI ツール．ROBOTIS 純正 DYNAMIXEL Wizard 2.0 の中核機能を M5Core2 側で再現し，MIT で公開．"
descriptionEn: "A touchscreen GUI tool running on M5Core2 that reproduces the core features of ROBOTIS DYNAMIXEL Wizard 2.0 — scanning servos, changing ID / Baudrate, and exercising position / velocity control samples. Released under MIT."
highlights:
  対応サーボ: "DYNAMIXEL TTL"
  マイコン: "M5Stack Core2"
  開発環境: "PlatformIO・Arduino"
  操作: "タッチ画面・ボタン"
category: software
card:
  title: "M5Core2 DYNAMIXEL Wizard"
  description: "M5Core2 のタッチ画面から，サーボの ID と通信速度を確認・変更できます．"
thumbnail: /b-sky-lab/images/portfolio/m5core2-dynamixel-wizard/cover.jpg
date: 2024-10-01
tags: [M5Core2, PlatformIO, Arduino, DYNAMIXEL, GUI, Tool]
links:
  - label: "GitHub（本リポジトリ）"
    url: "https://github.com/kim-xps12/m5core2_dynamixel_wizard"
  - label: "Qiita 記事（ACCESS Advent Calendar 2024 16 日目）"
    url: "https://qiita.com/B-SKY-Lab/items/9edf7ffa277933186655"
  - label: "関連作例（DYNAMIXEL 用 IF 基板）"
    url: "/b-sky-lab/portfolio/dynamixel-servo-if-board.html"
order: 1
---

## 概要

M5Stack Core2 のタッチ液晶 1 枚で DYNAMIXEL サーボの ID / Baudrate 設定や動作確認ができる GUI ツールです．ROBOTIS 純正の [DYNAMIXEL Wizard 2.0](https://emanual.robotis.com/docs/en/software/dynamixel/dynamixel_wizard2/) はデスクトップアプリですが，現場に PC を持ち込めない場面（ロボット搬入時・展示会ブース・教室実習など）でも M5Core2 と [DYNAMIXEL 用 IF 基板](/b-sky-lab/portfolio/dynamixel-servo-if-board.html) だけあれば同等の初期設定が完結するよう，必要な機能を絞って再実装したファームウェアです．PlatformIO + Arduino フレームワークで組み，MIT ライセンスで公開しています．

![M5Core2 に本ツールを書き込んで IF 基板と接続した様子](/b-sky-lab/images/portfolio/m5core2-dynamixel-wizard/01_overview.jpg)

## 推しポイント

- タッチ液晶だけで DYNAMIXEL の ID / Baudrate を書き換えられる
- PC・USB ドライバ不要で，M5Core2 + IF 基板だけで現場設定が完結
- スキャン／ID・Baudrate 変更／位置・速度制御サンプル実行の 3 機能を 1 台に集約
- MIT ライセンスで全ソース公開．`Dynamixel2Arduino` + `M5Unified` 依存でビルド手順も平易

## コンセプト

- **PC を開かずに現場でサーボ設定を済ませる** — 純正 Wizard は PC アプリで，ロボット運搬後の現地セットアップには取り回しが悪い．M5Core2 をそのまま設定ツールとして使えるようにする
- **IF 基板とセットで動く最小ワークベンチ** — 自作の [DYNAMIXEL 用 IF 基板](/b-sky-lab/portfolio/dynamixel-servo-if-board.html) を前提に，同じ半二重 UART 配線のまま使い回せる
- **オープンな代替を用意する** — 純正 Wizard と同等の中核操作を，ソースコードごと MIT ライセンスで公開する

## 主要スペック

| 項目 | 内容 |
|---|---|
| 対応 MCU | M5Stack Core2（ESP32 + 3.5inch 静電容量式タッチ液晶） |
| フレームワーク | PlatformIO + Arduino（espressif32） |
| 主要ライブラリ | `Dynamixel2Arduino ^0.8.1`（ROBOTIS）／`M5Unified ^0.2.7`（M5Stack） |
| 対応サーボ | DYNAMIXEL TTL 系（Protocol 2.0．XL330 等で動作確認） |
| 必要ハードウェア | [DYNAMIXEL 用 IF 基板 v2.0](/b-sky-lab/portfolio/dynamixel-servo-if-board.html)（v1.0 も RX/TX ピン番号の入れ替えで対応可） |
| UI | タッチ液晶上のボタンメニュー．物理ボタン A / B / C にスキャン・ID/Baud 変更・サンプル実行を割り当て |
| ライセンス | MIT |
| リポジトリ状態 | 初版 2024-10 リリース．定期的に UI 調整を継続 |

## 技術的なポイント

- **ボタン A: サーボスキャン**: 接続中のサーボを ID / Baudrate 込みで列挙．現場で「いま繋がっているのはどれか」を即座に確認できる
- **ボタン B: ID / Baudrate 変更**: 現行 Baud → 対象 ID を指定し，新しい ID や Baud を入力して `Apply ID` / `Apply Baud` をタップするだけで書き込み．設定の取り違えが起きにくい段階的な UI にしている
- **ボタン C: 位置・速度制御サンプル**: `Position Mode` で 0° / 90° / 180° / 270° を順に指令，`Velocity Mode` で +60 / -60 rpm を各 1 秒回す．ロボット組み上げ後に関節の動作確認を素早く済ませるためのプリセット
- **IF 基板のバージョン差をピン定義で吸収**: 既定は [IF 基板 v2.0](/b-sky-lab/portfolio/dynamixel-servo-if-board.html) 向けのピン配置．v1.0 を使う場合は `main.cpp` の `PIN_RX_SERVO` / `PIN_TX_SERVO` を入れ替えるだけで済む
- **`Dynamixel2Arduino` + `M5Unified` に依存集約**: PlatformIO の `lib_deps` で 2 本だけ．M5Unified が液晶・タッチ・ボタンを一括で抽象化しているため，UI コードは画面遷移や制御ロジックの実装に集中できる

## 開発の経緯

- 2024-10 リポジトリ初版．スキャン・ID/Baud 変更・サンプル実行の 3 機能を揃えてリリース
- 2024-12 ACCESS Advent Calendar 2024 の 16 日目として，Qiita に [『M5StackからDYNAMIXELの内部パラメータを設定するツールを作った話』](https://qiita.com/B-SKY-Lab/items/9edf7ffa277933186655) を公開．ビルド手順・IF 基板 v1.0/v2.0 のピン差異・各画面の操作フローをスクリーンショット付きで解説し，導入のハードルを下げる解説記事として運用
- 以降，現場利用で気付いた UI の取り回しを適宜調整
- [DYNAMIXEL 用 IF 基板](/b-sky-lab/portfolio/dynamixel-servo-if-board.html) の BOOTH 頒布に合わせ，購入者が動作確認と初期設定を一気通貫で行えるコンパニオンツールとして運用

## 参考

- ROBOTIS [『DYNAMIXEL Wizard 2.0』公式ドキュメント（e-manual）](https://emanual.robotis.com/docs/en/software/dynamixel/dynamixel_wizard2/) — 本ツールの設計で参考にした公式ドキュメント
- ROBOTIS [『Dynamixel2Arduino』](https://github.com/ROBOTIS-GIT/Dynamixel2Arduino) — Arduino から Protocol 2.0 を扱うためのライブラリ
- m5stack [『M5Unified』](https://github.com/m5stack/M5Unified) — M5 シリーズの液晶・タッチ・ボタン API を統一するライブラリ
- B-SKY Lab [『M5StackからDYNAMIXELの内部パラメータを設定するツールを作った話』（Qiita，ACCESS Advent Calendar 2024）](https://qiita.com/B-SKY-Lab/items/9edf7ffa277933186655) — 本ツールの導入経緯と使い方を作者自身がまとめた解説記事
