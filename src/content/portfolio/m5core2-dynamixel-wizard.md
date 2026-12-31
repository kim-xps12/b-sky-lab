---
title: "M5Core2 DYNAMIXEL Wizard"
titleEn: "M5Core2 DYNAMIXEL Wizard"
description: "M5Core2のタッチ液晶でDYNAMIXELサーボのID / Baudrateを設定・確認できるGUIツールです．ROBOTIS純正DYNAMIXEL Wizard 2.0の中核機能をM5Core2側で再現し，MITライセンスで公開しています．"
descriptionEn: "A touchscreen GUI tool running on M5Core2 that reproduces the core features of ROBOTIS DYNAMIXEL Wizard 2.0 — scanning servos, changing ID / Baudrate, and exercising position / velocity control samples. Released under MIT."
highlights:
  対応サーボ: "DYNAMIXEL TTL"
  マイコン: "M5Stack Core2"
  開発環境: "PlatformIO・Arduino"
  操作: "タッチ画面・ボタン"
category: software
card:
  title: "M5Core2 DYNAMIXEL Wizard"
  description: "M5Core2のタッチ画面から，サーボのIDと通信速度を確認・変更できます．"
thumbnail: /b-sky-lab/images/portfolio/m5core2-dynamixel-wizard/cover.jpg
date: 2024-10-01
tags: [M5Core2, PlatformIO, Arduino, DYNAMIXEL, GUI, Tool]
links:
  - label: "GitHub（本リポジトリ）"
    url: "https://github.com/kim-xps12/m5core2_dynamixel_wizard"
  - label: "Qiita記事（ACCESS Advent Calendar 2024 16日目）"
    url: "https://qiita.com/B-SKY-Lab/items/9edf7ffa277933186655"
  - label: "関連作例（DYNAMIXEL用IF基板）"
    url: "/b-sky-lab/portfolio/dynamixel-servo-if-board.html"
order: 1
---

## 概要

M5Stack Core2のタッチ液晶1枚でDYNAMIXELサーボのID / Baudrate設定や動作確認ができるGUIツールです．ROBOTIS純正の設定ソフト[DYNAMIXEL Wizard 2.0](https://emanual.robotis.com/docs/en/software/dynamixel/dynamixel_wizard2/)を，M5Stack Core2と[DYNAMIXEL用IF基板](/b-sky-lab/portfolio/dynamixel-servo-if-board.html)だけあれば同等の初期設定が完結するよう，必要な機能を絞って再実装ました．PlatformIO + Arduinoフレームワークで組み，MITライセンスで公開しています．

![M5Core2に本ツールを書き込んでIF基板と接続した様子](/b-sky-lab/images/portfolio/m5core2-dynamixel-wizard/01_overview.jpg)

## 推しポイント

- タッチ液晶だけでDYNAMIXELのID / Baudrateを書き換えられます．
- PC・USBドライバ不要で，M5Core2 + IF基板だけで現場設定が完結します．
- スキャン／ID・Baudrate変更／位置・速度制御サンプル実行の3機能を1台に集約しました．
- MITライセンスで全ソースコードを公開しています．`Dynamixel2Arduino` + `M5Unified`だけに依存するため，簡単にビルドできます．

## コンセプト

- **PCを開かずに現場でサーボ設定を済ませる** — 純正WizardはPCアプリで，ロボット運搬後の現地セットアップには持ち運びが不便です．M5Core2をそのまま設定ツールとして使えるようにします．
- **IF基板とセットで動く最小ワークベンチ** — 自作の[DYNAMIXEL用IF基板](/b-sky-lab/portfolio/dynamixel-servo-if-board.html)を前提に，同じ半二重UART配線のまま使い回せます．
- **オープンな代替を用意する** — 純正Wizardと同等の中核操作を，ソースコードごとMITライセンスで公開します．

## 主要スペック

| 項目 | 内容 |
|---|---|
| 対応MCU | M5Stack Core2（ESP32 + 3.5inch静電容量式タッチ液晶） |
| フレームワーク | PlatformIO + Arduino（espressif32） |
| 主要ライブラリ | `Dynamixel2Arduino ^0.8.1`（ROBOTIS）／`M5Unified ^0.2.7`（M5Stack） |
| 対応サーボ | DYNAMIXEL TTL系（Protocol 2.0．XL330等で動作確認） |
| 必要ハードウェア | [DYNAMIXEL用IF基板v2.0](/b-sky-lab/portfolio/dynamixel-servo-if-board.html)（v1.0もRX/TXピン番号の入れ替えで対応可） |
| UI | タッチ液晶上のボタンメニュー．物理ボタンA / B / Cにスキャン・ID/Baud変更・サンプル実行を割り当てています． |
| ライセンス | MIT |
| リポジトリ状態 | 2024年10月に初版を公開し，定期的にUIを調整しています． |

## 技術的なポイント

- **ボタンA: サーボスキャン**: 接続中のサーボをID / Baudrate込みで列挙します．現場で「いま繋がっているのはどれか」を手軽に確認できます．
- **ボタンB: ID / Baudrate変更**: 現行Baud → 対象IDを指定し，新しいIDやBaudを入力して`Apply ID` / `Apply Baud`をタップするだけで書き込めます．設定の取り違えが起きにくい段階的なUIにしています．
- **ボタンC: 位置・速度制御サンプル**: `Position Mode`で0° / 90° / 180° / 270° を順に指令，`Velocity Mode`で+60 / -60 rpmを各1秒回します．ロボット組み上げ後に関節の動作確認を素早く済ませるためのプリセットです．
- **IF基板のバージョン差をピン定義で吸収**: 既定は[IF基板v2.0](/b-sky-lab/portfolio/dynamixel-servo-if-board.html)向けのピン配置です．v1.0を使う場合は`main.cpp`の`PIN_RX_SERVO` / `PIN_TX_SERVO`を入れ替えるだけで済みます．
- **`Dynamixel2Arduino` + `M5Unified`に依存集約**: PlatformIOの`lib_deps`で2本だけです．M5Unifiedが液晶・タッチ・ボタンを一括で抽象化しているため，UIコードは画面遷移や制御ロジックの実装に集中できます．

## 開発の経緯

- 2024-10 — リポジトリの初版を公開しました．スキャン・ID/Baud変更・サンプル実行の3機能を揃えてリリースしました．
- 2024-12 ACCESS Advent Calendar 2024の16日目として，Qiitaに [『M5StackからDYNAMIXELの内部パラメータを設定するツールを作った話』](https://qiita.com/B-SKY-Lab/items/9edf7ffa277933186655)を公開しました．ビルド手順・IF基板v1.0/v2.0のピン差異・各画面の操作フローをスクリーンショット付きで解説し，導入のハードルを下げる解説記事として運用しています．
- 以降，現場利用で気付いたUIの取り回しを適宜調整しました．
- [DYNAMIXEL用IF基板](/b-sky-lab/portfolio/dynamixel-servo-if-board.html)のBOOTH頒布に合わせ，購入者が動作確認と初期設定を一気通貫で行えるコンパニオンツールとして運用しています．

## 参考

- ROBOTIS[『DYNAMIXEL Wizard 2.0』公式ドキュメント（e-manual）](https://emanual.robotis.com/docs/en/software/dynamixel/dynamixel_wizard2/) — 本ツールの設計で参考にした公式ドキュメントです．
- ROBOTIS[『Dynamixel2Arduino』](https://github.com/ROBOTIS-GIT/Dynamixel2Arduino) — ArduinoからProtocol 2.0を扱うためのライブラリです．
- m5stack[『M5Unified』](https://github.com/m5stack/M5Unified) — M5シリーズの液晶・タッチ・ボタンAPIを統一するライブラリです．
- B-SKY Lab[『M5StackからDYNAMIXELの内部パラメータを設定するツールを作った話』（Qiita，ACCESS Advent Calendar 2024）](https://qiita.com/B-SKY-Lab/items/9edf7ffa277933186655) — 本ツールの導入経緯と使い方を作者自身がまとめた解説記事です．
