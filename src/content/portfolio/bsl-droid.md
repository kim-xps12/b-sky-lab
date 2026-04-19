---
title: "二脚ロボット BSL-Droid [青舶/AOBA]"
titleEn: "Bipedal Robot BSL-Droid / AOBA"
description: "Disney Research の二脚キャラクタロボットを参考に，メカ・エレキ・制御をゼロから構築する完全オープンソースの二脚ロボット．両脚 BLDC × 5 軸の QDD 構成で，かわいさと本格的な運動性能の両立を目指す．"
descriptionEn: "An all-open-source bipedal robot inspired by Disney Research's bipedal character, built from scratch in mechanics, electronics, and control. Targets both kawaii presence and serious mobility with BLDC × 5 axes per leg in a QDD configuration."
category: robot
thumbnail: /b-sky-lab/images/portfolio/bsl-droid/cover.jpg
date: 2025-10-04
tags: [Robot, Bipedal, BLDC, QDD, Jetson, Reinforcement Learning]
links:
  - label: "GitHub"
    url: "https://github.com/kim-xps12"
  - label: "強化学習の試行錯誤ドキュメント (bsl_droid_control)"
    url: "https://github.com/kim-xps12/bsl_droid_control/tree/main/doc/experiments"
order: 3
---

## 概要

BSL-Droid（プロジェクト名 **青舶 / AOBA = All Open source Bipedal Automata**）は，Disney Research の二脚キャラクタロボット[1]を参考に，メカ・エレキ・制御すべてをフルスクラッチで構築している完全オープンソースの二脚ロボットです．片脚あたり BLDC QDD モータ × 5 軸，両脚で計 10 軸の高出力構成を採用し，「かわいいロボット」を最大限の技術力で作るという一点を目的に掲げています．Maker Faire Tokyo 2025（2025-10-04〜05）で初展示しました．

![BSL-Droid 機体全景](/b-sky-lab/images/portfolio/bsl-droid/01_overview.jpg)

## コンセプト

- **かわいいロボットを本気の技術で作る** — 愛嬌のある外観と動きを，ごまかしのない工学で実装する
- **Disney Research の二脚キャラクタロボット再現** — 現地で 2 度の取材を経て形状・構成を参考に，自分たちの手に届く部材で再構築
- **両脚 BLDC × 5 軸 の QDD 構成** — ギヤ比を低く抑えたダイレクトドライブ系で，外乱に強く応答の速い歩容を狙う
- **全フルスクラッチ & 全 OSS 公開** — メカ CAD・エレキ・ファーム・制御コードを，再現可能な調達経路とともに公開予定
- **命名** — 「舶」にフラッグシップ・船出・羅針盤の意を込め，「あお」に芽吹きと新世代の力を重ねた当て字

## 主要スペック（v1 / 2026 年 3 月現在）

| 項目 | 内容 |
|---|---|
| 構成 | 両脚 BLDC × 5 軸（QDD）+ 首 4 軸（BLDC + DC サーボ併用） |
| アクチュエータ | RS02（RobStride 製 BLDC サーボ，v0 は GIM6010-8） |
| 計算機 | NVIDIA Jetson Orin Nano Super |
| 電源 | DC 36V（工具用バッテリ） |
| 安全装置 | Harmony ZBRRA + パワーリレー |
| フレーム・外装 | 3D プリント製 ABS-GF25 / PPS-CF（QIDI TECH），大腿部は板材で BLDC をサンド |
| 設計環境 | Autodesk Fusion（メカ） / ROS 2（制御系） |
| 3D プリンタ | QIDI Q2 Combo（ヒートチャンバ付き） |
| シミュレーション | Genesis（PPO による歩容獲得），Isaac Lab 系連携は今後 |

## 技術的なポイント

- **QDD サーボ選定の試行錯誤**: v0 は SteadyWin GIM6010-8 × 10 で走り出したが，データシートに反して 48V 印加でエンコーダを破損した／ロットごとにファームが違いゼロ点挙動が変わる／固定穴位置がズレているなどの実問題が連続し，v1 で RobStride RS02 へ切替
- **USB-CAN 200Hz の鬼門**: Jetson 内蔵 CAN(mttcan) は外付けトランシーバの絶縁型で適合品が見つからず USB-CAN に寄せたが，ジッタが大きく 1 スレッドで詰めるのが困難．送信と受信を別スレッドに分割して暫定運用中
- **強化学習の半自動化**: Genesis の犬ロボサンプルの完成度が高く基準がずれがちだったため，Claude Code で「シミュレータの定量分析 → 改善案考察 → 実装」までを自動化．人間は目視評価と作業開始指示に専念
- **安全第一のエレキ設計**: 制御系の電源喪失時に駆動系のリレーを遮断，遠隔非常停止の無線部分は産業グレードの既製品（Harmony ZBRRA）に任せる
- **3D プリント前提 × 切削 + CFRP 差し替え可能な設計**: 大腿は板材で BLDC をサンドし，それ以外は樹脂マシマシで頑張る構成．PPS-CF / PPA-CF で印刷し，将来的に切削＋CFRP への置換を視野に入れる

![試作 v0（GIM6010-8 採用版）の機体](/b-sky-lab/images/portfolio/bsl-droid/02_v0_prototype.jpg)

![試作 v1（RS02 採用版）の CAD](/b-sky-lab/images/portfolio/bsl-droid/03_v1_cad.jpg)

![BLDC モータの MIT 方式位置制御動作確認](/b-sky-lab/images/portfolio/bsl-droid/04_bldc_test.jpg)

![QIDI Q2 Combo による ABS-GF25 の印刷完了直後](/b-sky-lab/images/portfolio/bsl-droid/05_print.jpg)

![腰＋左脚ユニット試作の組立状態](/b-sky-lab/images/portfolio/bsl-droid/06_waist_leg.jpg)

![Genesis による PPO 歩容獲得の予備実験](/b-sky-lab/images/portfolio/bsl-droid/07_genesis.jpg)

![ROS 2 システム構成（一部モジュール実装済）](/b-sky-lab/images/portfolio/bsl-droid/08_ros2.jpg)

## 開発の経緯

- 2025-07 **スタックチャンお誕生日会 2025 LT** — 「BDX ドロイドをフルスクラッチ再現」としてプロジェクトを告知
- 2025-10-04〜05 **Maker Faire Tokyo 2025** — 初展示．腰＋左脚試作 + 全体 CAD を持参
- 2026-03-14 **ロボット夜話** — AOBA 命名と最新進捗を共有（v0 → v1 移行，Genesis での歩容獲得，USB-CAN 問題など）
- 2026-04 時点: v1 メカ設計中／歩容獲得の予備実験完了／ROS 2 システム全体構成 + 一部モジュール実装まで完了

## 参考文献

- [1] G. Grandia et al., *Design and Control of a Bipedal Robotic Character*, Robotics: Science and Systems (RSS), 2024
