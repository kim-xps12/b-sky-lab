---
title: "Feetech TTLサーボ用M5Stack向けIF基板"
titleEn: "Feetech TTL Servo Interface Board for M5Stack"
description: "STS3215・HD-1910・HL-2915 用の 3 種類のコネクタを 50 × 35 mm に載せ，M5Stack から Feetech TTL シリアルサーボを動かす IF 基板．MIT で公開＋ BOOTH で完成品を頒布中．"
descriptionEn: "A 50 x 35 mm half-duplex UART interface board that drives Feetech TTL serial servos from an M5Stack, with dedicated connectors for the STS3215, HD-1910 and HL-2915. Released under MIT and distributed as an assembled product via BOOTH."
highlights:
  対応サーボ: "Feetech TTL"
  通信: "半二重 UART"
  コネクタ: "3 種類・各 2 個"
  基板寸法: "50 × 35 mm"
category: board
card:
  title: "Feetech TTL 用基板"
  description: "3種類のコネクタで STS3215，HD-1910，HL-2915 を M5Stack に接続できます．"
thumbnail: /b-sky-lab/images/portfolio/feetech-ttl-servo-if-board/cover.jpg
date: 2026-12-13
tags: [PCB, Feetech, M5Stack, Serial Servo, KiCad, Interface Board]
links:
  - label: "GitHub（本基板のリポジトリ）"
    url: "https://github.com/kim-xps12/m5stack_board_feetech_ttl_rs3485"
  - label: "サンプルコード（M5Stack ファーム）"
    url: "https://github.com/kim-xps12/m5stack_uart_feetech"
  - label: "BOOTH（完成品を頒布中）"
    url: "https://b-sky-lab.booth.pm/items/9370029"
  - label: "関連作例（Feetech STS 用 IF 基板）"
    url: "/b-sky-lab/portfolio/feetech-servo-if-board.html"
  - label: "関連作例（DYNAMIXEL 用 IF 基板）"
    url: "/b-sky-lab/portfolio/dynamixel-servo-if-board.html"
order: 2
---

## 概要

M5Stack から Feetech の TTL シリアルバスサーボを動かすための実験用インターフェース基板です．STS3215，HD-1910，HL-2915 用のコネクタを 2 個ずつ載せており，1 枚の基板でコネクタの異なる機種に対応します．ただし，一度に接続できるのは同じ機種・同じ電圧仕様のサーボだけです．KiCad 9 の設計データは MIT ライセンスで GitHub に公開し，完成品を BOOTH で頒布しています．

![完成した基板の全景](/b-sky-lab/images/portfolio/feetech-ttl-servo-if-board/01_overview.jpg)

## 推しポイント

- STS3215・HD-1910・HL-2915 用のコネクタを 1 枚に集約
- M5Stack とは GROVE ケーブル 1 本で接続
- 50 × 35 mm の小型基板で，四隅に M3 の取付穴を配置
- KiCad 9 の設計データと JLCPCB 向けの製造スクリプトを MIT で公開

## 主要スペック

| 項目 | 内容 |
|---|---|
| 動作確認済みサーボ | Feetech STS3215／HD-1910-C001／HLS2915M（1 機種ずつ接続して確認） |
| 動作確認済みマイコン | M5Stack AtomS3 Lite |
| 通信 | 半二重 UART（送受信の切替は基板上の回路で自動） |
| 主要 IC | SP3485EN（RS-485 トランシーバ）／XC6206（3.3V LDO）／S8550（送信切替用 PNP） |
| サーボ側コネクタ | Molex Mini-SPOX 2.5 mm（STS3215）／TE AMP CT 2.0 mm（HD-1910）／Molex PicoBlade 1.25 mm（HL-2915），各 2 個 |
| サーボ電源電圧 | STS3215: 4–7.4 V／HD-1910: 4–8.4 V／HL-2915: 9–14 V（JST XH コネクタから外部給電） |
| 基板 | 50 × 35 mm，2 層，M3 取付穴 4 か所（40 × 25 mm 間隔） |
| 設計 | KiCad 9 |
| ライセンス | MIT |
| 頒布 | BOOTH にて完成品（￥3,000） |

## 技術的なポイント

- **送受信の自動切替**: M5Stack の TX 信号でトランジスタを駆動し，RS-485 トランシーバの送信と受信を切り替える．ソフトウェア側で切替用のピンを制御する必要がない
- **サーボ電源とロジック電源の分離**: サーボの電源と M5Stack の 5V を基板上でつながない構成とし，電圧の高いサーボ電源が M5Stack 側へ回り込むことを防ぐ
- **電圧変動の抑制**: 電源コネクタの隣に 100 µF・35 V の電解コンデンサを置き，サーボの電流が急に変化したときの電圧低下を抑える
- **ピンの並びの統一**: 6 個のサーボ用コネクタは，表から見て左から GND，V+，SIG の順にそろえ，ピン名を基板上に印刷している

![回路図](/b-sky-lab/images/portfolio/feetech-ttl-servo-if-board/02_schematic.webp)

![表面のパターン図](/b-sky-lab/images/portfolio/feetech-ttl-servo-if-board/04_pattern_front.webp)

![外形と取付穴の寸法図](/b-sky-lab/images/portfolio/feetech-ttl-servo-if-board/03_dimensions.webp)

## 使用上の注意

- **機種の混在は不可**: すべてのサーボ用コネクタが電源を共有するため，電圧の異なるサーボを同時に接続すると低電圧側のサーボが壊れる
- **保護回路は非搭載**: サーボ電源の逆接続と過電流に対する保護回路はない．極性を確認し，電源側に電流制限などの保護を設ける
- **コネクタの定格**: 電源コネクタの定格は 3 A（AWG22），HL-2915 用コネクタは 1 接点あたり 1 A．サーボの軸が動けなくなると，この値を超える場合がある

ご購入・ご使用の前に，[使用上の注意（全文）](https://github.com/kim-xps12/m5stack_board_feetech_ttl_rs3485/blob/main/docs/booth.txt)と[回路図](https://github.com/kim-xps12/m5stack_board_feetech_ttl_rs3485/blob/main/docs/images/schematic.png)を必ずお読みください．

## 開発の経緯 / 頒布

- 2026-12 DYNAMIXEL 用 IF 基板の設計を基に，Feetech 用の基板として再設計し v1.0 を公開
- 2026-12-13 BOOTH にて完成品の頒布を開始（[b-sky-lab.booth.pm/items/9370029](https://b-sky-lab.booth.pm/items/9370029)）
