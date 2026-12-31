---
title: "Feetech STSサーボ用M5Stack向けIF基板"
titleEn: "Feetech STS Servo Interface Board for M5Stack"
description: "Feetech STSシリアルサーボをM5Stackから半二重UART 1本で駆動するIF基板です．BSL-Snakeの支援基板として設計し，MITライセンスで公開し，BOOTHで頒布しています．"
descriptionEn: "A compact half-duplex UART interface board that lets an M5Stack drive Feetech STS serial servos. Designed to support BSL-Snake, released under MIT and distributed via BOOTH."
highlights:
  対応サーボ: "Feetech STS"
  通信: "半二重UART"
  接続: "Grove 4ピン"
  マイコン: "M5Stack"
category: board
card:
  title: "Feetech STS用基板"
  description: "BSL-Snake用に設計しました．M5Stackから半二重UARTでサーボを駆動します．"
thumbnail: /b-sky-lab/images/portfolio/feetech-servo-if-board/cover.jpg
date: 2023-05-31
tags: [PCB, Feetech, M5Stack, Serial Servo, KiCad, Interface Board]
links:
  - label: "GitHub（本基板のリポジトリ）"
    url: "https://github.com/kim-xps12/m5stack_board_feetech_sts_rs3485"
  - label: "サンプルコード（M5Stackファーム）"
    url: "https://github.com/kim-xps12/m5stack_uart_feetech_sts"
  - label: "BOOTH（完成品を頒布中）"
    url: "https://b-sky-lab.booth.pm/items/5083992"
  - label: "関連ブログ記事"
    url: "/b-sky-lab/technology/2023/05/31/feetech_serial_board.html"
  - label: "関連作例（BSL-Snake）"
    url: "/b-sky-lab/portfolio/bsl-snake.html"
  - label: "関連作例（DYNAMIXEL用IF基板）"
    url: "/b-sky-lab/portfolio/dynamixel-servo-if-board.html"
order: 3
---

## 概要

Feetech STSシリーズのシリアルサーボをM5Stackから操作するためのオリジナル基板です．秋月電子で扱われている純正IFモジュールFE-URT-1のうちUART部分のみを抽出・実装することで，同モジュールより小型にまとめています．[BSL-Snake](/b-sky-lab/portfolio/bsl-snake.html)の関節を駆動する部品として設計に着手しました．回路データ一式をKiCad 7プロジェクトとしてMITライセンスで公開しています．

![完成品基板の全景](/b-sky-lab/images/portfolio/feetech-servo-if-board/01_assembled.jpg)

## 推しポイント

- GROVEケーブル1本でM5StackとFeetech STSシリーズを直結できます．
- FE-URT-1のUART部分だけを取り出し，基板を小型化しました．
- KiCad 7プロジェクト・回路図・BOMを一式MITライセンスで公開しています．
- 完成品をBOOTHで頒布しています（2,000円）．

## コンセプト

- **FE-URT-1からUART部だけを抜き出す** — USB-UART機能を持つFE-URT-1からMAX3485周辺のUART変換だけを切り出し，M5StackのGROVEポートに接続できる形にまとめます．
- **作例を再現できる形で全公開** — 回路図・パターン図・BOM・組立資料と参考データシートへのリンクを揃え，手元で追試・改造できる状態にします．

## 主要スペック

| 項目 | 内容 |
|---|---|
| 対応サーボ | Feetech STSシリーズ（SCSシリーズもUART仕様が共通なら流用可） |
| 対応マイコン | M5Stack系（GROVE互換4ピン） |
| 通信 | 半二重UART（RS-485トランシーバでTX/RXを切替） |
| 主要IC | MAX3485ED（RS-485トランシーバ）／AP7333（3.3V LDO）／2SA1162GR（方向制御用PNP） |
| コネクタ | M5Stack側JST B4B-PH-K-S／サーボ側Molex 5267-03A-X／電源側JST B2B-XH-A |
| 受動部品 | チップ抵抗0608inch（R1=7.5k / R2=20k / R3=R4=2.2k）／チップコンデンサ0608inch（C1=0.1u / C2=C3=1u） |
| 電源 | サーボ電源入力用XHコネクタ（サーボ定格に合わせて外部給電） |
| 設計 | KiCad 7（回路図・パターン図） |
| ライセンス | MIT |
| 頒布 | BOOTHにて完成品（￥2,000，発送目安は入金から4日以内） |

## 技術的なポイント

- **MAX3485による半二重UART変換**: Feetech STSの1線式半二重プロトコルをM5Stack側の通常UART（TX/RX分離）から扱えるよう，MAX3485EDで送受切替をハードウェア側で行います．ソフト側は公式のライブラリをそのまま使用できます．
- **FE-URT-1をUART機能に絞って再設計**: 純正FE-URT-1が持つUSB-シリアル変換回路を省き，MAX3485／LDO／コネクタ類のみを再配置しました．結果としてM5Stackの底面に収まるサイズまで縮小しました．
- **秋月・千石で揃うBOM**: 主要部品は秋月電子と千石電商の通販品に統一し，BOM表に購入リンクを並べました．手配しやすさを優先したため，研究室や個人でも再現性が高いです．
- **データシート準拠のリファレンス回路**: 回路は秋月電子で公開されているFeetech digital servo用IF基板の回路図をリファレンスとし，変更点と削除点をGitHub READMEに明記しています．

![KiCad回路図](/b-sky-lab/images/portfolio/feetech-servo-if-board/03_schematics.webp)

![組み立て前の生基板](/b-sky-lab/images/portfolio/feetech-servo-if-board/02_raw.jpg)

## 実際の動作の様子

M5Stackに本基板を載せ，Feetech STSサーボ2軸を半二重UARTで駆動した様子です．サンプルファームは別リポジトリ[m5stack_uart_feetech_sts](https://github.com/kim-xps12/m5stack_uart_feetech_sts)で公開しています．

<iframe src="https://www.youtube.com/embed/_5FpvqL4ExI" title="Feetech STSインターフェース基板 動作確認" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%; max-width:560px; aspect-ratio:16/9; height:auto;"></iframe>

## 開発の経緯 / 頒布

- 2023-05 KiCad 7で回路図・パターン図を起こし，JLCPCBで基板を製造しました．関連ブログ記事で設計意図を公開しました．
- 2023 [BSL-Snake](/b-sky-lab/portfolio/bsl-snake.html)の関節制御に投入し，M5StackからのSTSサーボ多軸制御を実機で検証しました．
- 2024-01 BOOTHにて完成品の頒布を開始しました（[b-sky-lab.booth.pm/items/5083992](https://b-sky-lab.booth.pm/items/5083992)）．
- M5Stack向けサンプルファームは別リポジトリ`m5stack_uart_feetech_sts`で公開し，動作確認手順は本基板を前提として記述しています．

## 参考

- 秋月電子通商 [『Feetechインターフェースボード回路図（feetech_digital_servo_20220729.pdf）』](https://akizukidenshi.com/download/ds/akizuki/feetech_digital_servo_20220729.pdf) — MAX3485周辺のリファレンス回路です．
