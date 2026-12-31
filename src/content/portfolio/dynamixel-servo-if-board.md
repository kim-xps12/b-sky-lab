---
title: "DYNAMIXELサーボ用M5Stack向けIF基板"
titleEn: "DYNAMIXEL Servo Interface Board for M5Stack"
description: "DYNAMIXEL TTL系シリアルサーボ（XL330ほかProtocol 2.0）をM5StackのGROVEポートから1本で制御する半二重UART IF基板です．BSL-Balancerの支援基板として設計し，MITライセンスで公開し，BOOTHで完成品を頒布しています．"
descriptionEn: "A compact half-duplex UART interface board that lets an M5Stack drive DYNAMIXEL TTL servos (XL330 and other Protocol 2.0 families) over a single GROVE cable. Designed to support BSL-Balancer, released under MIT and distributed as an assembled product via BOOTH."
highlights:
  対応サーボ: "DYNAMIXEL TTL"
  通信: "半二重UART"
  接続: "Grove 4ピン"
  設計: "KiCad 7"
category: board
card:
  title: "DYNAMIXEL用基板"
  description: "M5StackのGroveポートからXL330などのサーボを制御できます．"
thumbnail: /b-sky-lab/images/portfolio/dynamixel-servo-if-board/cover.jpg
date: 2023-09-12
tags: [PCB, DYNAMIXEL, M5Stack, Serial Servo, KiCad, Interface Board]
links:
  - label: "GitHub（本基板のリポジトリ）"
    url: "https://github.com/kim-xps12/m5stack_board_dynamixel_ttl_rs3485"
  - label: "サンプルコード（同梱Arduinoスケッチ）"
    url: "https://github.com/kim-xps12/m5stack_board_dynamixel_ttl_rs3485/tree/master/example_m5core2_dynamixel_arduino_ide"
  - label: "BOOTH（完成品を頒布中）"
    url: "https://b-sky-lab.booth.pm/items/5576375"
  - label: "関連作例（BSL-Balancer）"
    url: "/b-sky-lab/portfolio/bsl-balancer.html"
  - label: "関連作例（M5Core2 DYNAMIXEL Wizard）"
    url: "/b-sky-lab/portfolio/m5core2-dynamixel-wizard.html"
  - label: "関連作例（Feetech用IF基板）"
    url: "/b-sky-lab/portfolio/feetech-servo-if-board.html"
order: 1
---

## 概要

ROBOTIS社のDYNAMIXEL TTLシリアルサーボ（XL330系などProtocol 2.0対応モデル）をM5Stackから制御するための半二重UARTインターフェース基板です．M5StackのGROVEケーブル1本で指令値送信とフィードバック値受信の双方向通信を完結でき，[BSL-Balancer](/b-sky-lab/portfolio/bsl-balancer.html)の部品として設計に着手しました．KiCad 7で回路図・パターンを起こし，余剰ロットを完成品としてBOOTHで頒布し，回路データ一式をMITライセンスでGitHubに公開しています．

![ピンアサインと対応サーボの概要](/b-sky-lab/images/portfolio/dynamixel-servo-if-board/04_pin_assign.jpg)

## 推しポイント

- GROVEケーブル1本でM5StackとDYNAMIXEL TTLサーボを直結できます．
- 小型の半二重UART変換回路で，XL330などProtocol 2.0対応のTTLサーボをそのまま扱えます．
- KiCad 7プロジェクト・回路図・BOM・サンプルコードを一式MITライセンスで公開しています．
- 完成品をBOOTHで頒布しています（2,000円）．

## コンセプト

- **BSL-Balancerの開発資産を公開する** — タイリンチャンに組み込むために必要だった半二重UART変換をコンパクトに実装し，他のM5Stackユーザーにも役立つ形で公開します．
- **GROVE 1本で済む** — 追加配線や変換治具なしでM5Stack標準のGROVEポートに挿せば使える構成です．
- **MITで全公開** — 回路図・パターン図・BOM・フットプリント・ArduinoサンプルをまとめてMITライセンスで公開しました．

## 主要スペック

| 項目 | 内容 |
|---|---|
| 対応サーボ | DYNAMIXEL TTL系（XL330ほかProtocol 2.0） |
| 対応マイコン | M5Stack系（GROVE互換4ピン） |
| 通信 | 半二重UART（RS-485トランシーバでTX/RXを切替） |
| 主要IC | MAX3485ED（RS-485トランシーバ）／AP7333（3.3V LDO）／2SA1162GR（方向制御用PNP） |
| コネクタ | M5Stack側JST B4B-PH-K-S（PH 2.0mm）／内部HY2.0-4PZZ／サーボ側JST B3B-EH（EH 2.5mm） |
| 受動部品 | チップ抵抗0608inch（R1=7.5k / R2=20k / R3=R4=2.2k）／チップコンデンサ0608inch（C1=0.1u / C2=C3=1u） |
| 電源 | サーボ電源入力用コネクタ搭載（サーボ定格に合わせて外部給電） |
| 設計 | KiCad 7（回路図・パターン図・フットプリント） |
| サンプル | Arduino IDE用`Dynamixel2Arduino`サンプルを同梱（M5Stack Core2） |
| ライセンス | MIT |
| 頒布 | BOOTHにて完成品（￥2,000，発送目安は入金から4日以内） |

## 技術的なポイント

- **MAX3485による半二重UART変換**: DYNAMIXEL Protocol 2.0の1線式半二重プロトコルをM5Stack側の通常UART（TX/RX分離）から扱えるよう，MAX3485EDで送受切替をハードウェア側で行います．ソフト側はDYNAMIXEL公式ライブラリをそのまま利用できます．
- **サーボ側はEH 2.5mmコネクタ**: DYNAMIXEL XL330等に合わせて3極EHコネクタを採用しました．
- **M5Stack親和形状**: GROVE互換PH 4ピンでM5Stack Core2 / Basic / StickC系から統一的に挿せます．
- **FB値取得にも対応**: 位置・電流・温度などサーボ側のFBをProtocol 2.0経由で読み出せるため，PID応答の可視化や外乱観測にも使えます．
- **フットプリント運用の注意**: `HY2.0-4P.kicad_mod`はリポジトリ直下に同梱しています．自分のライブラリ（作者はグローバルライブラリに登録）へインポートしてからKiCadプロジェクトを開くとフットプリントの欠落なく展開できます．

![KiCad回路図](/b-sky-lab/images/portfolio/dynamixel-servo-if-board/02_schematic.webp)

![外形寸法（単位: mm）](/b-sky-lab/images/portfolio/dynamixel-servo-if-board/05_size.webp)

![KiCadパターン図](/b-sky-lab/images/portfolio/dynamixel-servo-if-board/03_pattern.webp)

## 実際の動作の様子

M5Stack Core2に本基板を載せ，同梱のArduinoサンプル（`Dynamixel2Arduino`使用）でDYNAMIXEL TTLサーボを駆動した様子です．

<iframe src="https://www.youtube.com/embed/RdcbOagrEI8" title="DYNAMIXEL TTLインターフェース基板 動作確認" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%; max-width:560px; aspect-ratio:16/9; height:auto;"></iframe>

## 開発の経緯 / 頒布

- 2023-09 KiCad 7で回路図・パターン図を起こし，JLCPCBで基板を製造しました．
- [BSL-Balancer](/b-sky-lab/portfolio/bsl-balancer.html)本体に組み込み，タイリンチャンの支援基板として安定稼働を確認しました．
- Arduino IDE用サンプルスケッチ（`Dynamixel2Arduino`利用）を同梱し，M5Stack Core2からXL330を駆動する最小構成を検証しました．
- BOOTHにて完成品の頒布を開始しました（[b-sky-lab.booth.pm/items/5576375](https://b-sky-lab.booth.pm/items/5576375)）．
- 本基板をGUIから使うM5Core2向けツール[M5Core2 DYNAMIXEL Wizard](/b-sky-lab/portfolio/m5core2-dynamixel-wizard.html)を派生プロジェクトとして公開しました．

## 参考

- ROBOTIS[『Arduino IDE (Japanese)』（e-manual）](https://emanual.robotis.com/docs/en/software/arduino_ide_jp/) — `Dynamixel2Arduino`のインストール手順です．
- [Feetech Digital Servoインターフェースボード回路図（秋月電子）](https://akizukidenshi.com/download/ds/akizuki/feetech_digital_servo_20220729.pdf) — MAX3485周辺のリファレンス回路です．Feetech用ですが，MAX3485の使い方は共通です．
