---
title: "Feetech STSサーボ用M5Stack向けIF基板"
titleEn: "Feetech STS Servo Interface Board for M5Stack"
description: "Feetech STS シリアルサーボを M5Stack から半二重 UART 1 本で駆動する IF 基板．BSL-Snake の支援基板として設計し，MIT で公開＋ BOOTH で頒布中．"
descriptionEn: "A compact half-duplex UART interface board that lets an M5Stack drive Feetech STS serial servos. Designed to support BSL-Snake, released under MIT and distributed via BOOTH."
highlights:
  対応サーボ: "Feetech STS"
  通信: "半二重 UART"
  接続: "Grove 4 ピン"
  マイコン: "M5Stack"
category: board
card:
  title: "Feetech STS 用基板"
  description: "BSL-Snake 用に設計しました．M5Stack から半二重 UART でサーボを駆動します．"
thumbnail: /b-sky-lab/images/portfolio/feetech-servo-if-board/cover.jpg
date: 2023-05-31
tags: [PCB, Feetech, M5Stack, Serial Servo, KiCad, Interface Board]
links:
  - label: "GitHub（本基板のリポジトリ）"
    url: "https://github.com/kim-xps12/m5stack_board_feetech_sts_rs3485"
  - label: "サンプルコード（M5Stack ファーム）"
    url: "https://github.com/kim-xps12/m5stack_uart_feetech_sts"
  - label: "BOOTH（完成品を頒布中）"
    url: "https://b-sky-lab.booth.pm/items/5083992"
  - label: "関連ブログ記事"
    url: "/b-sky-lab/technology/2023/05/31/feetech_serial_board.html"
  - label: "関連作例（BSL-Snake）"
    url: "/b-sky-lab/portfolio/bsl-snake.html"
  - label: "関連作例（DYNAMIXEL 用 IF 基板）"
    url: "/b-sky-lab/portfolio/dynamixel-servo-if-board.html"
order: 3
---

## 概要

Feetech STS シリーズのシリアルサーボを M5Stack から操作するためのオリジナル基板です．秋月電子で扱われている純正 IF モジュール FE-URT-1 のうち UART 部分のみを抽出・実装することで，同モジュールより小型にまとめています．[BSL-Snake](/b-sky-lab/portfolio/bsl-snake.html) の関節群を駆動する支援基板として設計し，余剰ロットを完成品として BOOTH で頒布し，回路データ一式を KiCad 7 プロジェクトとして MIT ライセンスで公開しています．

![完成品基板の全景](/b-sky-lab/images/portfolio/feetech-servo-if-board/01_assembled.jpg)

## 推しポイント

- GROVE ケーブル 1 本で M5Stack と Feetech STS シリーズを直結できる
- FE-URT-1 の UART 部だけを凝縮したコンパクトなフットプリント
- KiCad 7 プロジェクト・回路図・BOM を一式 MIT で公開
- 完成品として BOOTH で頒布中（￥2,000）

## コンセプト

- **BSL-Snake の開発を止めない** — 多関節ロボで多用する Feetech STS を M5Stack から制御するための自作支援基板を，BSL-Snake 本体の開発と並行して整備する
- **FE-URT-1 から UART 部だけを抜き出す** — USB-UART 機能を持つ FE-URT-1 から MAX3485 周辺の UART 変換だけを切り出し，M5Stack の GROVE ポートに接続できる形にまとめる
- **作例を再現できる形で全公開** — 回路図・パターン図・BOM・組立資料と参考データシートへのリンクを揃え，手元で追試・改造できる状態にする

## 主要スペック

| 項目 | 内容 |
|---|---|
| 対応サーボ | Feetech STS シリーズ（SCS シリーズも UART 仕様が共通なら流用可） |
| 対応マイコン | M5Stack 系（GROVE 互換 4 ピン） |
| 通信 | 半二重 UART（RS-485 トランシーバで TX/RX を切替） |
| 主要 IC | MAX3485ED（RS-485 トランシーバ）／AP7333（3.3V LDO）／2SA1162GR（方向制御用 PNP） |
| コネクタ | M5Stack 側 JST B4B-PH-K-S ／サーボ側 Molex 5267-03A-X ／電源側 JST B2B-XH-A |
| 受動部品 | チップ抵抗 0608inch（R1=7.5k / R2=20k / R3=R4=2.2k）／チップコンデンサ 0608inch（C1=0.1u / C2=C3=1u） |
| 電源 | サーボ電源入力用 XH コネクタ（サーボ定格に合わせて外部給電） |
| 設計 | KiCad 7（回路図・パターン図） |
| ライセンス | MIT |
| 頒布 | BOOTH にて完成品（￥2,000，発送目安は入金から 4 日以内） |

## 技術的なポイント

- **MAX3485 による半二重 UART 変換**: Feetech STS の 1 線式半二重プロトコルを M5Stack 側の通常 UART（TX/RX 分離）から扱えるよう，MAX3485ED で送受切替をハードウェア側で行う．ソフトからは送信方向と受信方向を明示的に切り替えるだけで扱えるため，サーボごとのタイミング待ちや衝突回避を最小限のコードで書ける
- **FE-URT-1 を UART 機能に絞って再設計**: 純正 FE-URT-1 が持つ USB-シリアル変換回路を省き，MAX3485／LDO／コネクタ類のみを再配置．結果として M5Stack の底面に収まるサイズまで縮小した
- **秋月・千石で揃う BOM**: 主要部品は秋月電子と千石電商の通販品に統一し，BOM 表に購入リンクを並べた．手配しやすさを優先したため，研究室や個人でも再現性が高い
- **データシート準拠のリファレンス回路**: 回路は秋月電子で公開されている Feetech digital servo 用 IF 基板の回路図をリファレンスとし，変更点と削除点を GitHub README に明記している

![KiCad 回路図](/b-sky-lab/images/portfolio/feetech-servo-if-board/03_schematics.webp)

![組み立て前の生基板](/b-sky-lab/images/portfolio/feetech-servo-if-board/02_raw.jpg)

## 実際の動作の様子

M5Stack に本基板を載せ，Feetech STS サーボ 2 軸を半二重 UART で駆動した様子です．サンプルファームは別リポジトリ [m5stack_uart_feetech_sts](https://github.com/kim-xps12/m5stack_uart_feetech_sts) で公開しています．

<iframe src="https://www.youtube.com/embed/_5FpvqL4ExI" title="Feetech STS インターフェース基板 動作確認" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%; max-width:560px; aspect-ratio:16/9; height:auto;"></iframe>

## 開発の経緯 / 頒布

- 2023-05 KiCad 7 で回路図・パターン図を起こし，JLCPCB で基板を製造．関連ブログ記事で設計意図を公開
- 2023 [BSL-Snake](/b-sky-lab/portfolio/bsl-snake.html) の関節制御に投入し，M5Stack からの STS サーボ多軸制御を実機で検証
- 2024-01 BOOTH にて完成品の頒布を開始（[b-sky-lab.booth.pm/items/5083992](https://b-sky-lab.booth.pm/items/5083992)）
- M5Stack 向けサンプルファームは別リポジトリ `m5stack_uart_feetech_sts` で公開し，動作確認手順は本基板を前提として記述している

## 参考

- 秋月電子通商 [『Feetech インターフェースボード回路図（feetech_digital_servo_20220729.pdf）』](https://akizukidenshi.com/download/ds/akizuki/feetech_digital_servo_20220729.pdf) — MAX3485 周辺のリファレンス回路
