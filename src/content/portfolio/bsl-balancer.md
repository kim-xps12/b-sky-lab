---
title: "対向二輪型倒立振子 BSL-Balancer /ﾀｲﾘﾝﾁｬﾝ"
titleEn: "Two-Wheeled Inverted Pendulum BSL-Balancer"
description: "制御工学を実機で学ぶための教材を志向した対向二輪型倒立振子。M5Stack Core2 + DYNAMIXEL XL330 + 乾電池駆動で、メカ・エレキ・制御の全てを MIT ライセンスで公開している。"
descriptionEn: "A two-wheeled inverted pendulum designed as hands-on teaching material for control engineering, driven by M5Stack Core2, DYNAMIXEL XL330 and AAA batteries, with full mechanics / electronics / firmware released under the MIT license."
category: robot
thumbnail: /b-sky-lab/images/portfolio/bsl-balancer/cover.jpg
date: 2022-12-31
tags: [Robot, Inverted Pendulum, PID, DYNAMIXEL, M5Stack, OSR]
links:
  - label: "GitHub"
    url: "https://github.com/kim-xps12/bsl-balancer"
  - label: "関連作例（DYNAMIXEL IF 基板）"
    url: "/b-sky-lab/portfolio/dynamixel-servo-if-board.html"
order: 2
---

## 概要

BSL-Balancer（愛称 ﾀｲﾘﾝﾁｬﾝ）は、M5Stack Core2 と DYNAMIXEL XL330、単 4 乾電池 3 本で動く対向二輪型の倒立振子ロボットです。制御が専門であるにもかかわらず自分で倒立振子を作ったことがなかった、という動機から始まり、**「制御工学を実機で手軽に学べる教材」** を目標にメカ・エレキ・制御・ソフトの全てをフルスクラッチで開発。成果物は MIT ライセンスで公開し、Open Source Robot(OSR) の文化を広げる試みも兼ねています。

![BSL-Balancer 全景](/b-sky-lab/images/portfolio/bsl-balancer/01_overview.jpg)

## コンセプト

- **乾電池で安全・安心な実機**: 電源を単 4 乾電池 3 本に絞り、教材として手軽に扱える
- **制御に専念できる構成**: 安定供給されている高品質な部品（M5Stack / DYNAMIXEL）を選び、HW 側の細かい調整を極力不要にする
- **M5Stack をフル活用したデザイン**: Stack-Chan 顔を通常表示にして親しみやすく、同時に制御パラメータの調整パネルとしても使う
- **Open Source Robot (OSR)**: メカ CAD・回路図・ファーム・制御コードを MIT ライセンスで公開。集合知によるブラッシュアップとコミュニティ貢献を狙う

## 主要スペック

| 項目 | 内容 |
|---|---|
| MPU | M5Stack Core2 |
| IMU | MPU6886（M5Stack Core2 内蔵） |
| アクチュエータ | DYNAMIXEL XL330-M077-T（対向二輪） |
| 電源 | DC 4.5V / 単 4 乾電池 3 本 |
| フレーム | 3D プリント製 / eSUN PLA+ |
| IF 基板 | M5Stack ↔ DYNAMIXEL 接続用 KiCad 自作基板（[別作例として頒布中](/b-sky-lab/portfolio/dynamixel-servo-if-board.html)） |
| 制御 | PID 制御 + カルマンフィルタによる姿勢推定 |
| ライセンス | MIT（メカ CAD・回路図・ファームウェア一式） |

## 技術的なポイント

- **カルマンフィルタで姿勢角推定**: M5Stack Core2 内蔵 MPU6886 の加速度・ジャイロをカルマンフィルタで融合し、倒立振子胴体の角度を安定推定
- **PID 制御の実装**: 目標角度と推定角度の誤差に対する P / I / D 各ゲインを Core2 画面上で調整可能。教材として「ゲインを触って挙動がどう変わるか」を即座に確認できる
- **RTOS × マルチコアで制御周期を担保**: `vTaskDelayUntil` で一定周期の制御ループを確保し、画面描画と制御計算を別コアに分離して GUI が制御周期を乱さないようにしている
- **M5Stack 画面を調整パネルに流用**: 通常は Stack-Chan 顔を表示、ボタン操作でゲイン調整画面に切り替え。追加ハードウェアなしで試行錯誤のループを速く回せる
- **DYNAMIXEL 通信 IF は自作基板で集約**: 半二重 UART を M5Stack の GROVE から 1 本で扱えるよう、DYNAMIXEL TTL IF 基板を自作・頒布。BSL-Balancer に組み込み済

![Fusion360 によるメカ組立 CAD](/b-sky-lab/images/portfolio/bsl-balancer/02_mech_cad.jpg)

![KiCAD による IF 基板の回路図](/b-sky-lab/images/portfolio/bsl-balancer/03_pcb_schematic.jpg)

![RTOS × マルチコアによる制御周期担保のコード](/b-sky-lab/images/portfolio/bsl-balancer/04_rtos_code.jpg)

## 開発の経緯 / イベント出展履歴

- **動機**: 制御が専門であるにも関わらず倒立振子を作ったことがない、という反省からスタート。家にあった部品で組めるサイズ感を優先して DYNAMIXEL XL330 と M5Stack Core2 を選定
- **試作と検証**: Fusion 360 でメカをフルスクラッチ、KiCad で IF 基板を起こし、RTOS × マルチコア構成で制御周期が担保できることを確認
- 2024-07-14 **スタックチャンお誕生日会 2024 LT** で OSS 公開を発表
- 2024 **Maker Faire Tokyo 2024** で BSL-Snake と並列展示
- 2026-04 時点: コミュニティで「お迎え」報告・派生改造の投稿が続いており、Twitter ハッシュタグ #ﾀｲﾘﾝﾁｬﾝ で追跡可能

![コミュニティからの「お迎え」報告](/b-sky-lab/images/portfolio/bsl-balancer/05_community.jpg)

## オープンソース化の方針

- **MIT ライセンス**: 改変・商用利用・再頒布いずれも OK。再頒布時は著作権表示とライセンスの保持のみ必須
- **公開の狙い**:
  - 集合知によるコード・ドキュメント修正を受け入れる
  - 自分自身の「メカ〜ソフトまで一通り扱える」エビデンスとして機能させる
  - OSS・技術ブログから恩恵を受けてきた側から、提供する側への転換
- **整備コスト**: 3D プリンタ依存の寸法差、組立手順書、部品リスト整備は想定以上に重いが、リポジトリ整理と README 充実で対応中

## 関連リソース

- cotorlab「PID 制御とは？」— PID 制御の基本解説
- FreeRTOS `vTaskDelayUntil` によるループ周期制御
- Stack-Chan（@meganetaaan）— 顔デザインの着想元
