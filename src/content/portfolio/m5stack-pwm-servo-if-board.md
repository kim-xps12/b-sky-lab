---
title: "M5Stack用Grove PWMサーボIF基板"
titleEn: "Grove PWM Servo Interface Board for M5Stack"
description: "M5StackのGroveポートからSG90等のPWMサーボ2軸を直結駆動するミニマルな受動基板です．ｽﾀｯｸﾁｬﾝ系キットでも採用されています．設計データをMITライセンスで公開し，BOOTHで未組立キットと組立済品を頒布しています．"
descriptionEn: "A minimal passive board that lets an M5Stack drive two PWM servos (e.g. SG90) directly from its Grove port. Adopted in some stack-chan kits, released under MIT and distributed via BOOTH as both an unassembled kit and a pre-assembled unit."
highlights:
  対応サーボ: "SG90など"
  信号: "PWM 2軸"
  接続: "Grove 4ピン"
  設計: "KiCad 7"
category: board
card:
  title: "PWMサーボ用基板"
  description: "M5StackのGroveポートにSG90などのPWMサーボを2台接続できます．"
thumbnail: /b-sky-lab/images/portfolio/m5stack-pwm-servo-if-board/cover.jpg
date: 2023-10-16
tags: [PCB, M5Stack, Grove, PWM, SG90, Stack-chan, KiCad, Interface Board]
links:
  - label: "GitHub（本基板のリポジトリ）"
    url: "https://github.com/kim-xps12/m5stack_board_grove_port_servo"
  - label: "BOOTH（未組立キット／組立済を頒布中）"
    url: "https://b-sky-lab.booth.pm/items/5194419"
  - label: "関連作例（Feetech用IF基板）"
    url: "/b-sky-lab/portfolio/feetech-servo-if-board.html"
  - label: "関連作例（DYNAMIXEL用IF基板）"
    url: "/b-sky-lab/portfolio/dynamixel-servo-if-board.html"
order: 4
---

## 概要

M5StackシリーズのGroveポートからSG90等のPWMサーボを2軸まで直結駆動できるオリジナル基板です．能動ICを使わず，HY2.0-4P GROVEコネクタ・電解コンデンサ・ピンヘッダだけで構成したミニマル設計で，M5Stackの底面に収まるサイズに仕上げています．ｽﾀｯｸﾁｬﾝの一部キットでも採用しています．KiCad 7のプロジェクト一式をMITライセンスで公開しつつ，BOOTHで**未組立キット（￥1,000）と組立済品（￥2,000）の2種**を2枚1セットで頒布しています．

![ｽﾀｯｸﾁｬﾝの背面から本基板経由でサーボケーブルを引き出した様子](/b-sky-lab/images/portfolio/m5stack-pwm-servo-if-board/01_in_stackchan.jpg)

## 推しポイント

- Groveケーブル1本でM5StackにPWMサーボ2軸を手軽に増設できます．
- 能動ICゼロ・電解コンデンサ1個＋ピンヘッダだけのシンプルな構成です．
- BOOTHにて未組立キット（￥1,000）／組立済（￥2,000）の2種を2枚1セットで頒布しています．

## コンセプト

- **M5StackのGroveポートを最短で活かす** — 通信用ICやUSB-UARTを介さず，Groveの5V／GND／信号を素直にPWMサーボへ引き出す最短経路の基板にします．
- **ｽﾀｯｸﾁｬﾝのカスタムを後押しする** — 顔以外の関節を増やしたい人や，ハンダ付けに不慣れな人にも使ってもらえるよう，組立済とキット形態を両方用意します．
- **回路一式をMITで全公開** — KiCad 7プロジェクト・3Dモデル・自作フットプリントまで含めてGitHubに公開し，再現や改造を自由に行えるようにします．

## 主要スペック

| 項目 | 内容 |
|---|---|
| 対応サーボ | SG90等のPWM入力サーボ × 2軸 |
| 対応マイコン | M5Stack系（Groveポート互換4ピン） |
| 通信方式 | PWM（信号線直結，能動素子なし） |
| 電源 | M5StackのGroveポートから5Vを取得（部品相性によっては動作不安定の可能性あり） |
| 主要部品 | HY2.0-4P GROVEコネクタ／2×3 2.54mmピンヘッダ／電解コンデンサ35V 100uF |
| フットプリント | M5Stack底面に収まる小型サイズ |
| 設計 | KiCad 7（Windows 11環境） |
| ライセンス | MIT |
| 頒布 | BOOTHにて未組立キット（￥1,000）／組立済（￥2,000）の2種を2枚1セットで頒布（発送目安は入金から4日以内） |

## 技術的なポイント

- **Groveポートからの直結設計**: 通信用ICを入れず，Groveポートの5V／GND／信号2本をそのまま2軸のPWMサーボに分岐します．M5Stack側のファームでも特別な初期化は不要で，`ledcWrite`系の標準PWM APIだけで駆動できます．
- **電解コンデンサ1個でリップル対策**: M5StackのGrove 5Vを直接サーボ電源に使う前提のため，35V 100uFの電解コンデンサで瞬間的な電流変動を吸収します．
- **HY2.0-4Pフットプリントを自前ライブラリで提供**: KiCad標準ライブラリに無いHY2.0-4Pコネクタ用フットプリントを`HY2.0-4P.kicad_mod`として同梱しています．グローバルライブラリへインポートしておけば他プロジェクトからも流用可能で，README NOTE節にも手順を記載しています．
- **3Dアセンブリ画像で実装イメージを共有**: GitHub `docs/assembly_board.jpg`で実装時の部品の向きを3D画像で提示し，未組立キット購入者が組み立てで迷わないようにしています．

![組み立て前の生基板（パッド配置）](/b-sky-lab/images/portfolio/m5stack-pwm-servo-if-board/02_raw_board.jpg)

## 開発の経緯 / 頒布

- 2023-10 KiCad 7（Windows 11環境）で回路図・パターン図を起こし，GitHubにてMITライセンスで初版を公開しました．
- 2024-03 GROVE互換コネクタをHY2.0-4Pへ差し替える改修（PR #1: `Feature/replace to hy2.0`）を実施し，自作フットプリント`HY2.0-4P.kicad_mod`を同梱しています．
- ｽﾀｯｸﾁｬﾝ系の一部キットに採用され，M5Stackベースのサーボ駆動用IF基板として実機運用しています．
- BOOTHにて未組立キット（￥1,000）と組立済品（￥2,000）の2種を2枚1セットで頒布を開始しました（[b-sky-lab.booth.pm/items/5194419](https://b-sky-lab.booth.pm/items/5194419)）．

## 参考

- スイッチサイエンス[HY2.0-4P GROVE互換コネクタ](https://ssci.to/1122) — 本基板のM5Stack側に採用したコネクタです．
- 秋月電子通商 [ピンヘッダ2×3（2.54mm）](https://akizukidenshi.com/catalog/g/gC-16883/) — サーボ側のPWM出力に使うピンヘッダです．
- 秋月電子通商 [電解コンデンサ35V 100µF](https://akizukidenshi.com/catalog/g/gP-02724/) — 電源のリップルを抑えるために使います．
