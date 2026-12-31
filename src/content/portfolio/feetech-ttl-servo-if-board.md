---
title: "Feetech TTLサーボ用M5Stack向けIF基板"
titleEn: "Feetech TTL Servo Interface Board for M5Stack"
description: "STS3215・HD-1910・HL-2915用の3種類のコネクタを50 × 35 mmに載せ，M5StackからFeetech TTLシリアルサーボを動かすIF基板です．設計データをMITライセンスで公開し，BOOTHで完成品を頒布しています．"
descriptionEn: "A 50 x 35 mm half-duplex UART interface board that drives Feetech TTL serial servos from an M5Stack, with dedicated connectors for the STS3215, HD-1910 and HL-2915. Released under MIT and distributed as an assembled product via BOOTH."
highlights:
  対応サーボ: "Feetech TTL"
  通信: "半二重UART"
  コネクタ: "3種類・各2個"
  基板寸法: "50 × 35 mm"
category: board
card:
  title: "Feetech TTL用基板"
  description: "3種類のコネクタでSTS3215，HD-1910，HL-2915をM5Stackに接続できます．"
thumbnail: /b-sky-lab/images/portfolio/feetech-ttl-servo-if-board/cover.jpg
date: 2026-12-13
tags: [PCB, Feetech, M5Stack, Serial Servo, KiCad, Interface Board]
links:
  - label: "GitHub（本基板のリポジトリ）"
    url: "https://github.com/kim-xps12/m5stack_board_feetech_ttl_rs3485"
  - label: "サンプルコード（M5Stackファーム）"
    url: "https://github.com/kim-xps12/m5stack_uart_feetech"
  - label: "BOOTH（完成品を頒布中）"
    url: "https://b-sky-lab.booth.pm/items/9370029"
  - label: "関連作例（Feetech STS用IF基板）"
    url: "/b-sky-lab/portfolio/feetech-servo-if-board.html"
  - label: "関連作例（DYNAMIXEL用IF基板）"
    url: "/b-sky-lab/portfolio/dynamixel-servo-if-board.html"
order: 2
---

## 概要

M5StackからFeetechのTTLシリアルバスサーボを動かすための実験用インターフェース基板です．STS3215，HD-1910，HL-2915用のコネクタを2個ずつ載せており，1枚の基板でコネクタの異なる機種に対応します．現時点で動作確認できているのは，同じ機種・同じ電圧仕様のサーボの同時接続までです．KiCad 9の設計データはMITライセンスでGitHubに公開し，完成品をBOOTHで頒布しています．

![完成した基板の全景](/b-sky-lab/images/portfolio/feetech-ttl-servo-if-board/01_overview.jpg)

## 推しポイント

- STS3215・HD-1910・HL-2915用のコネクタを1枚に集約しました．
- M5StackとはGROVEケーブル1本で接続できます．
- 50 × 35 mmの小型基板で，四隅にM3の取付穴を配置しました．
- KiCad 9の設計データとJLCPCB向けの製造スクリプトをMITライセンスで公開しています．

## 主要スペック

| 項目 | 内容 |
|---|---|
| 動作確認済みサーボ | Feetech STS3215／HD-1910-C001／HLS2915M（1機種ずつ接続して確認） |
| 動作確認済みマイコン | M5Stack AtomS3 Lite |
| 通信 | 半二重UART（送受信の切替は基板上の回路で自動） |
| 主要IC | SP3485EN（RS-485トランシーバ）／XC6206（3.3V LDO）／S8550（送信切替用PNP） |
| サーボ側コネクタ | Molex Mini-SPOX 2.5 mm（STS3215）／TE AMP CT 2.0 mm（HD-1910）／Molex PicoBlade 1.25 mm（HL-2915），各2個 |
| サーボ電源電圧 | STS3215: 4–7.4 V／HD-1910: 4–8.4 V／HL-2915: 9–14 V（JST XHコネクタから外部給電） |
| 基板 | 50 × 35 mm，2層，M3取付穴4か所（40 × 25 mm間隔） |
| 設計 | KiCad 9 |
| ライセンス | MIT |
| 頒布 | BOOTHにて完成品（￥3,000） |

## 技術的なポイント

- **送受信の自動切替**: M5StackのTX信号でトランジスタを駆動し，RS-485トランシーバの送信と受信を切り替えます．ソフトウェア側で切替用のピンを制御する必要がありません．
- **サーボ電源とロジック電源の分離**: サーボの電源とM5Stackの5Vを基板上でつながない構成とし，電圧の高いサーボ電源がM5Stack側へ回り込むことを防ぎます．
- **電圧変動の抑制**: 電源コネクタの隣に100 µF・35 Vの電解コンデンサを置き，サーボの電流が急に変化したときの電圧低下を抑えます．
- **ピンの並びの統一**: 6個のサーボ用コネクタは，表から見て左からGND，V+，SIGの順にそろえ，ピン名を基板上に印刷しています．

![回路図](/b-sky-lab/images/portfolio/feetech-ttl-servo-if-board/02_schematic.webp)

![表面のパターン図](/b-sky-lab/images/portfolio/feetech-ttl-servo-if-board/04_pattern_front.webp)

![外形と取付穴の寸法図](/b-sky-lab/images/portfolio/feetech-ttl-servo-if-board/03_dimensions.webp)

## 使用上の注意

- **機種の混在は不可**: すべてのサーボ用コネクタが電源を共有するため，電圧の異なるサーボを同時に接続すると低電圧側のサーボが破損します．
- **保護回路は非搭載**: サーボ電源の逆接続と過電流に対する保護回路はありません．極性を確認し，電源側に電流制限などの保護を設けてください．
- **コネクタの定格**: 電源コネクタの定格は3 A（AWG22），HL-2915用コネクタは1接点あたり1 Aです．サーボの軸が動けなくなると，この値を超える場合があります．

ご購入・ご使用の前に，[使用上の注意（全文）](https://github.com/kim-xps12/m5stack_board_feetech_ttl_rs3485/blob/main/docs/booth.txt)と[回路図](https://github.com/kim-xps12/m5stack_board_feetech_ttl_rs3485/blob/main/docs/images/schematic.png)を必ずお読みください．

## 開発の経緯 / 頒布

- 2026-12 DYNAMIXEL用IF基板の設計を基に，Feetech用の基板として再設計しv1.0を公開しました．
- 2026-12-13 BOOTHにて完成品の頒布を開始しました（[b-sky-lab.booth.pm/items/9370029](https://b-sky-lab.booth.pm/items/9370029)）．
