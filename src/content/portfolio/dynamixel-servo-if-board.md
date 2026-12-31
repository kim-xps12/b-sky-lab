---
title: "DYNAMIXELサーボ用M5Stack向けIF基板"
titleEn: "DYNAMIXEL Servo Interface Board for M5Stack"
description: "DYNAMIXEL TTL 系シリアルサーボ（XL330 ほか Protocol 2.0）を M5Stack の GROVE ポートから 1 本で制御する半二重 UART IF 基板．BSL-Balancer の支援基板として設計し，MIT で公開＋ BOOTH で完成品を頒布中．"
descriptionEn: "A compact half-duplex UART interface board that lets an M5Stack drive DYNAMIXEL TTL servos (XL330 and other Protocol 2.0 families) over a single GROVE cable. Designed to support BSL-Balancer, released under MIT and distributed as an assembled product via BOOTH."
highlights:
  対応サーボ: "DYNAMIXEL TTL"
  通信: "半二重 UART"
  接続: "Grove 4 ピン"
  設計: "KiCad 7"
category: board
card:
  title: "DYNAMIXEL 用基板"
  description: "M5Stack の Grove ポートから XL330 などのサーボを制御できます．"
thumbnail: /b-sky-lab/images/portfolio/dynamixel-servo-if-board/cover.jpg
date: 2023-09-12
tags: [PCB, DYNAMIXEL, M5Stack, Serial Servo, KiCad, Interface Board]
links:
  - label: "GitHub（本基板のリポジトリ）"
    url: "https://github.com/kim-xps12/m5stack_board_dynamixel_ttl_rs3485"
  - label: "サンプルコード（同梱 Arduino スケッチ）"
    url: "https://github.com/kim-xps12/m5stack_board_dynamixel_ttl_rs3485/tree/master/example_m5core2_dynamixel_arduino_ide"
  - label: "BOOTH（完成品を頒布中）"
    url: "https://b-sky-lab.booth.pm/items/5576375"
  - label: "関連作例（BSL-Balancer）"
    url: "/b-sky-lab/portfolio/bsl-balancer.html"
  - label: "関連作例（M5Core2 DYNAMIXEL Wizard）"
    url: "/b-sky-lab/portfolio/m5core2-dynamixel-wizard.html"
  - label: "関連作例（Feetech 用 IF 基板）"
    url: "/b-sky-lab/portfolio/feetech-servo-if-board.html"
order: 1
---

## 概要

ROBOTIS 社の DYNAMIXEL TTL シリアルサーボ（XL330 系など Protocol 2.0 対応モデル）を M5Stack から制御するための半二重 UART インターフェース基板です．M5Stack の GROVE ケーブル 1 本で指令値送信とフィードバック（FB）値受信の双方向通信を完結でき，[BSL-Balancer](/b-sky-lab/portfolio/bsl-balancer.html) の支援基板として設計しました．KiCad 7 で回路図・パターンを起こし，余剰ロットを完成品として BOOTH で頒布し，回路データ一式を MIT ライセンスで GitHub に公開しています．

![ピンアサインと対応サーボの概要](/b-sky-lab/images/portfolio/dynamixel-servo-if-board/04_pin_assign.jpg)

## 推しポイント

- GROVE ケーブル 1 本で M5Stack と DYNAMIXEL TTL サーボを直結できる
- XL330 など Protocol 2.0 TTL サーボをそのまま扱えるコンパクトな半二重 UART 変換
- KiCad 7 プロジェクト・回路図・BOM・サンプルコードを一式 MIT で公開
- 完成品として BOOTH で頒布中（￥2,000）

## コンセプト

- **BSL-Balancer の開発資産を公開する** — タイリンチャンに組み込むために必要だった半二重 UART 変換をコンパクトに実装し，他の M5Stack ユーザーにも役立つ形で公開する
- **GROVE 1 本で済む** — 追加配線や変換治具なしで M5Stack 標準の GROVE ポートに挿せば使える構成
- **MIT で全公開** — 回路図・パターン図・BOM・フットプリント・Arduino サンプルをまとめて MIT ライセンスで公開

## 主要スペック

| 項目 | 内容 |
|---|---|
| 対応サーボ | DYNAMIXEL TTL 系（XL330 ほか Protocol 2.0） |
| 対応マイコン | M5Stack 系（GROVE 互換 4 ピン） |
| 通信 | 半二重 UART（RS-485 トランシーバで TX/RX を切替） |
| 主要 IC | MAX3485ED（RS-485 トランシーバ）／AP7333（3.3V LDO）／2SA1162GR（方向制御用 PNP） |
| コネクタ | M5Stack 側 JST B4B-PH-K-S（PH 2.0mm）／内部 HY2.0-4PZZ／サーボ側 JST B3B-EH（EH 2.5mm） |
| 受動部品 | チップ抵抗 0608inch（R1=7.5k / R2=20k / R3=R4=2.2k）／チップコンデンサ 0608inch（C1=0.1u / C2=C3=1u） |
| 電源 | サーボ電源入力用コネクタ搭載（サーボ定格に合わせて外部給電） |
| 設計 | KiCad 7（回路図・パターン図・フットプリント） |
| サンプル | Arduino IDE 用 `Dynamixel2Arduino` サンプルを同梱（M5Stack Core2） |
| ライセンス | MIT |
| 頒布 | BOOTH にて完成品（￥2,000，発送目安は入金から 4 日以内） |

## 技術的なポイント

- **MAX3485 による半二重 UART 変換**: DYNAMIXEL Protocol 2.0 の 1 線式半二重プロトコルを M5Stack 側の通常 UART（TX/RX 分離）から扱えるよう，MAX3485ED で送受切替をハードウェア側で行う．ソフト側は送受方向を明示するだけで衝突回避を書かずに済む
- **サーボ側は EH 2.5mm コネクタ**: DYNAMIXEL XL330 等に合わせて 3 極 EH コネクタを採用．Feetech 用 IF 基板とはコネクタピッチが異なるため混用できない
- **M5Stack 親和形状**: GROVE 互換 PH 4 ピンで M5Stack Core2 / Basic / StickC 系から統一的に挿せる．内部は HY2.0-4P コネクタで基板間接続を分離可能
- **FB 値取得にも対応**: 位置・電流・温度などサーボ側の FB を Protocol 2.0 経由で読み出せるため，PID 応答の可視化や外乱観測にも使える
- **BOM は秋月・千石・スイッチサイエンスで完結**: 主要部品はすべて国内通販で入手でき，README の BOM 表に購入リンクをまとめた．個人・教育機関レベルでも再現性が高い
- **フットプリント運用の注意**: `HY2.0-4P.kicad_mod` はリポジトリ直下に同梱している．自分のライブラリ（作者はグローバルライブラリに登録）へインポートしてから KiCad プロジェクトを開くとフットプリントの欠落なく展開できる

![KiCad 回路図](/b-sky-lab/images/portfolio/dynamixel-servo-if-board/02_schematic.webp)

![外形寸法（単位: mm）](/b-sky-lab/images/portfolio/dynamixel-servo-if-board/05_size.webp)

![KiCad パターン図](/b-sky-lab/images/portfolio/dynamixel-servo-if-board/03_pattern.webp)

## 実際の動作の様子

M5Stack Core2 に本基板を載せ，同梱の Arduino サンプル（`Dynamixel2Arduino` 使用）で DYNAMIXEL TTL サーボを駆動した様子です．

<iframe src="https://www.youtube.com/embed/RdcbOagrEI8" title="DYNAMIXEL TTL インターフェース基板 動作確認" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%; max-width:560px; aspect-ratio:16/9; height:auto;"></iframe>

## 開発の経緯 / 頒布

- 2023-09 KiCad 7 で回路図・パターン図を起こし，JLCPCB で基板を製造
- [BSL-Balancer](/b-sky-lab/portfolio/bsl-balancer.html) 本体に組み込み，タイリンチャンの支援基板として安定稼働を確認
- Arduino IDE 用サンプルスケッチ（`Dynamixel2Arduino` 利用）を同梱し，M5Stack Core2 から XL330 を駆動する最小構成を検証
- BOOTH にて完成品の頒布を開始（[b-sky-lab.booth.pm/items/5576375](https://b-sky-lab.booth.pm/items/5576375)）
- 本基板を GUI から使う M5Core2 向けツール [M5Core2 DYNAMIXEL Wizard](/b-sky-lab/portfolio/m5core2-dynamixel-wizard.html) を派生プロジェクトとして公開

## 参考

- ROBOTIS [『Arduino IDE (Japanese)』（e-manual）](https://emanual.robotis.com/docs/en/software/arduino_ide_jp/) — `Dynamixel2Arduino` のインストール手順
- [Feetech Digital Servo インターフェースボード回路図（秋月電子）](https://akizukidenshi.com/download/ds/akizuki/feetech_digital_servo_20220729.pdf) — MAX3485 周辺のリファレンス回路（Feetech 用だが MAX3485 の使い方は共通）
