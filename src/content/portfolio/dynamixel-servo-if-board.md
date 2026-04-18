---
title: "DYNAMIXELサーボ用M5Stack向けIF基板"
titleEn: "DYNAMIXEL Servo Interface Board for M5Stack"
description: "DYNAMIXEL 系シリアルサーボを M5Stack の GROVE ポートから 1 本で制御するためのコンパクトな半二重 UART IF 基板。BSL-Balancer の支援基板として設計し、MIT ライセンスで公開＋ BOOTH で頒布中。"
descriptionEn: "A compact half-duplex UART interface board that lets an M5Stack drive DYNAMIXEL TTL servos over a single GROVE cable. Designed to support BSL-Balancer, released under MIT and distributed via BOOTH."
category: board
thumbnail: /b-sky-lab/images/portfolio/dynamixel-servo-if-board/cover.jpg
date: 2023-09-12
tags: [PCB, DYNAMIXEL, M5Stack, Serial Servo, KiCad, Interface Board]
links:
  - label: "GitHub"
    url: "https://github.com/kim-xps12"
  - label: "関連作例（BSL-Balancer）"
    url: "/b-sky-lab/portfolio/bsl-balancer.html"
order: 2
---

## 概要

ROBOTIS 社の DYNAMIXEL TTL シリアルサーボを M5Stack から制御するための半二重 UART インターフェース基板です。M5Stack の GROVE ケーブル 1 本だけで指令値送信と FB 値受信の双方向通信を完結できます。[BSL-Balancer](/b-sky-lab/portfolio/bsl-balancer.html) の支援基板として設計し、余剰を BOOTH で頒布、回路データ一式を MIT ライセンスで GitHub 公開しています。

![BSL-Balancer に組み込まれた IF 基板](/b-sky-lab/images/portfolio/dynamixel-servo-if-board/01_integrated.jpg)

## コンセプト

- **Balancer のための Yak Shaving を公開資産にする**: BSL-Balancer を組む前提で必要だった半二重 UART 変換をコンパクトに実装、せっかくなのでドキュメントを整備して他の M5Stack ユーザーにも役立つ形に仕上げる
- **GROVE 1 本で済む**: 追加配線や変換治具なしで M5Stack 標準の GROVE ポートに挿せば使える
- **MIT で全公開**: 回路図・パターン図・BOM・組立手順をまとめて MIT ライセンスで公開

## 主要スペック

| 項目 | 内容 |
|---|---|
| 対応サーボ | DYNAMIXEL TTL 系（XL330 ほか Protocol 2.0） |
| 対応マイコン | M5Stack シリーズ（GROVE 接続） |
| 通信 | 半二重 UART（TX/RX 切替をハードウェア側で処理） |
| 電源入力 | サーボ電源入力用コネクタ搭載 |
| 設計 | KiCad（回路図・パターン図） |
| ライセンス | MIT |
| 頒布 | BOOTH（余剰在庫） |

## 技術的なポイント

- **半二重 UART 変換回路**: DYNAMIXEL Protocol 2.0 の信号レベル・タイミングに合わせ、TX/RX の切替をハードウェアで処理。ソフト側は指令送信と FB 受信を意識せずに扱える
- **M5Stack 親和形状**: GROVE ケーブル 1 本で完結する配置にし、Core2 / Basic / StickC 系のいずれからも使えるよう汎用化
- **組み込みやすいコンパクトサイズ**: 実機（BSL-Balancer）への組み込みを優先し、胴体サイズを圧迫しないフットプリントに収めている
- **FB 値取得にも対応**: 位置・電流・温度などサーボ側の FB を Protocol 2.0 経由で読み出せるため、教材として PID 応答の可視化や外乱観測にも使える

![KiCAD 回路図](/b-sky-lab/images/portfolio/dynamixel-servo-if-board/02_schematic.jpg)

![KiCAD パターン図](/b-sky-lab/images/portfolio/dynamixel-servo-if-board/03_pattern.jpg)

## 開発の経緯 / 頒布

- 2023-09 KiCad で回路図・パターン図を作成、JLCPCB で基板製造
- [BSL-Balancer](/b-sky-lab/portfolio/bsl-balancer.html) 本体に組み込み、タイリンチャンの支援基板として安定稼働を確認
- 余剰ロットを BOOTH にて頒布開始、GitHub に回路データ一式を MIT で公開
- コミュニティから派生製作の報告が上がるなど、Open Source Robot 活動の一翼としても機能

## 関連リソース

- Qiita アドベントカレンダー記事（DYNAMIXEL × M5Stack の接続回路解説）
- 同系統の[Feetech サーボ用 IF 基板](/b-sky-lab/portfolio/feetech-servo-if-board.html)（信号レベル・通信仕様違いで別基板として設計）
