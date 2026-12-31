---
title: "M5Stack 用 Grove PWM サーボ IF 基板"
titleEn: "Grove PWM Servo Interface Board for M5Stack"
description: "M5Stack の Grove ポートから SG90 等の PWM サーボ 2 軸を直結駆動するミニマルな受動基板．ｽﾀｯｸﾁｬﾝ系キットでも採用，MIT で公開＋ BOOTH で頒布中（未組立キット／組立済の 2 種）．"
descriptionEn: "A minimal passive board that lets an M5Stack drive two PWM servos (e.g. SG90) directly from its Grove port. Adopted in some stack-chan kits, released under MIT and distributed via BOOTH as both an unassembled kit and a pre-assembled unit."
highlights:
  対応サーボ: "SG90 など"
  信号: "PWM 2 軸"
  接続: "Grove 4 ピン"
  設計: "KiCad 7"
category: board
card:
  title: "PWM サーボ用基板"
  description: "M5Stack の Grove ポートに SG90 などの PWM サーボを2台接続できます．"
thumbnail: /b-sky-lab/images/portfolio/m5stack-pwm-servo-if-board/cover.jpg
date: 2023-10-16
tags: [PCB, M5Stack, Grove, PWM, SG90, Stack-chan, KiCad, Interface Board]
links:
  - label: "GitHub（本基板のリポジトリ）"
    url: "https://github.com/kim-xps12/m5stack_board_grove_port_servo"
  - label: "BOOTH（未組立キット／組立済を頒布中）"
    url: "https://b-sky-lab.booth.pm/items/5194419"
  - label: "関連作例（Feetech 用 IF 基板）"
    url: "/b-sky-lab/portfolio/feetech-servo-if-board.html"
  - label: "関連作例（DYNAMIXEL 用 IF 基板）"
    url: "/b-sky-lab/portfolio/dynamixel-servo-if-board.html"
order: 4
---

## 概要

M5Stack シリーズの Grove ポートから SG90 等の PWM サーボを 2 軸まで直結駆動できるオリジナル基板です．能動 IC を一切使わず，HY2.0-4P GROVE コネクタ・電解コンデンサ・ピンヘッダだけで構成したミニマル設計で，M5Stack の底面に収まるサイズに仕上げています．**ｽﾀｯｸﾁｬﾝ（Stack-chan）系の一部キットでも採用**された実績があり，KiCad 7 のプロジェクト一式を MIT ライセンスで公開しつつ，BOOTH で**未組立キット（￥1,000）と組立済品（￥2,000）の 2 種**を 2 枚 1 セットで頒布しています．

![ｽﾀｯｸﾁｬﾝの背面から本基板経由でサーボケーブルを引き出した様子](/b-sky-lab/images/portfolio/m5stack-pwm-servo-if-board/01_in_stackchan.jpg)

## 推しポイント

- Grove ケーブル 1 本で M5Stack に PWM サーボ 2 軸を即増設できる
- 能動 IC ゼロ・電解コンデンサ 1 個＋ピンヘッダだけのミニマル構成
- ｽﾀｯｸﾁｬﾝ系キットで採用された実装実績
- BOOTH にて未組立キット（￥1,000）／組立済（￥2,000）の 2 種を 2 枚 1 セットで頒布中

## コンセプト

- **M5Stack の Grove ポートを最短で活かす** — 通信用 IC や USB-UART を介さず，Grove の 5V／GND／信号を素直に PWM サーボへ引き出す最短経路の基板にする
- **ｽﾀｯｸﾁｬﾝのカスタムを後押しする** — 顔以外の関節を増やしたい人や，ハンダ付けに不慣れな人にも使ってもらえるよう，組立済とキット形態を両方用意する
- **回路一式を MIT で全公開** — KiCad 7 プロジェクト・3D モデル・自作フットプリントまで含めて GitHub に公開し，再現や改造を自由に行えるようにする

## 主要スペック

| 項目 | 内容 |
|---|---|
| 対応サーボ | SG90 等の PWM 入力サーボ × 2 軸 |
| 対応マイコン | M5Stack 系（Grove ポート互換 4 ピン） |
| 通信方式 | PWM（信号線直結，能動素子なし） |
| 電源 | M5Stack の Grove ポートから 5V を取得（部品相性によっては動作不安定の可能性あり） |
| 主要部品 | HY2.0-4P GROVE コネクタ／2×3 2.54mm ピンヘッダ／電解コンデンサ 35V 100uF |
| フットプリント | M5Stack 底面に収まる小型サイズ |
| 設計 | KiCad 7（Windows 11 環境） |
| ライセンス | MIT |
| 頒布 | BOOTH にて未組立キット（￥1,000）／組立済（￥2,000）の 2 種を 2 枚 1 セットで頒布（発送目安は入金から 4 日以内） |

## 技術的なポイント

- **Grove ポートからの直結設計**: 通信用 IC を入れず，Grove ポートの 5V／GND／信号 2 本をそのまま 2 軸の PWM サーボに分岐する．M5Stack 側のファームでも特別な初期化は不要で，`ledcWrite` 系の標準 PWM API だけで駆動できる
- **電解コンデンサ 1 個でリップル対策**: M5Stack の Grove 5V を直接サーボ電源に使う前提のため，35V 100uF の電解コンデンサで瞬間的な電流変動を吸収する．ただし**部品相性によっては動作不安定になる**可能性を README で明示し，安定動作には外部給電やサーボ選定が必要なことを購入者へ案内している
- **HY2.0-4P フットプリントを自前ライブラリで提供**: KiCad 標準ライブラリに無い HY2.0-4P コネクタ用フットプリントを `HY2.0-4P.kicad_mod` として同梱．グローバルライブラリへインポートしておけば他プロジェクトからも流用可能で，README NOTE 節にも手順を記載している
- **3D アセンブリ画像で実装イメージを共有**: GitHub `docs/assembly_board.jpg` で実装時の部品の向きを 3D 画像で提示し，未組立キット購入者が組み立てで迷わないようにしている

![組み立て前の生基板（パッド配置）](/b-sky-lab/images/portfolio/m5stack-pwm-servo-if-board/02_raw_board.jpg)

## 開発の経緯 / 頒布

- 2023-10 KiCad 7（Windows 11 環境）で回路図・パターン図を起こし，GitHub にて MIT ライセンスで初版を公開
- 2024-03 GROVE 互換コネクタを HY2.0-4P へ差し替える改修（PR #1: `Feature/replace to hy2.0`）を実施し，自作フットプリント `HY2.0-4P.kicad_mod` を同梱
- ｽﾀｯｸﾁｬﾝ系の一部キットに採用され，M5Stack ベースのサーボ駆動用 IF 基板として実機運用
- BOOTH にて未組立キット（￥1,000）と組立済品（￥2,000）の 2 種を 2 枚 1 セットで頒布開始（[b-sky-lab.booth.pm/items/5194419](https://b-sky-lab.booth.pm/items/5194419)）

## 参考

- スイッチサイエンス [HY2.0-4P GROVE 互換コネクタ](https://ssci.to/1122) — 本基板の M5Stack 側コネクタ（採用品）
- 秋月電子通商 [ピンヘッダ 2×3（2.54mm）](https://akizukidenshi.com/catalog/g/gC-16883/) — サーボ側 PWM 出力ピンヘッダ
- 秋月電子通商 [電解コンデンサ 35V 100µF](https://akizukidenshi.com/catalog/g/gP-02724/) — 電源リップル対策用
