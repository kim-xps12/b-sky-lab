---
title: "ヘビ型ロボット BSL-Snake /ｽﾈｰｸﾁｬﾝ"
titleEn: "Snake Robot BSL-Snake"
description: "ヨー7軸・ピッチ6軸を交互接続したフルスクラッチの受動輪型ヘビ型ロボット。Serpenoid Curve に基づく蛇行・捻転・Sinus-Lifting を M5Stack Core2 + Micro-ROS で実演する。"
descriptionEn: "A fully scratch-built passive-wheel snake robot with seven yaw and six pitch joints interleaved, performing serpenoid curve locomotion, rolling, and sinus-lifting via M5Stack Core2 with Micro-ROS."
category: robot
thumbnail: /b-sky-lab/images/portfolio/bsl-snake/cover.jpg
date: 2023-07-16
tags: [Robot, Snake Robot, Feetech, M5Stack, Micro-ROS, 3D Printed]
links:
  - label: "GitHub"
    url: "https://github.com/kim-xps12"
  - label: "関連作例（Feetech IF 基板）"
    url: "/b-sky-lab/portfolio/feetech-servo-if-board.html"
order: 1
---

## 概要

BSL-Snake（愛称 ｽﾈｰｸﾁｬﾝ）は、ヨー 7 軸・ピッチ 6 軸を交互に接続した三次元動作可能な受動輪型のヘビ型ロボットです。学生時代の研究テーマだったヘビ型ロボットを社会人になってから**公開情報のみ**で 1 から再構築する趣味プロジェクトとして始まり、メカ・エレキ・制御の全てをフルスクラッチで実装しています。Stack-Chan 由来の LCD 顔を搭載し、Maker Faire Tokyo 2023 / 2024 などで実演しています。

![BSL-Snake 全景](/b-sky-lab/images/portfolio/bsl-snake/01_overview.jpg)

## コンセプト

- **三次元的にぐりぐり動かしたい** — ヨーとピッチを交互に組み、Serpenoid Curve と Sinus-Lifting の両方を実機で見せる
- **原則フルスクラッチ** — 古巣のラボのコードは一切流用せず、論文化されている基礎知識のみを足場にする
- **ご家庭で作る** — 6 畳 1K 賃貸で作るため金属加工機は置かず、3D プリンタでメカを量産する
- **kawaii ロボット** — Stack-Chan 顔を組み込み、親しみやすさと工学的な制御を両立する

## 主要スペック

| 項目 | 内容 |
|---|---|
| 関節構成 | ヨー 7 軸 + ピッチ 6 軸（交互接続） |
| アクチュエータ | Feetech STS3215（シリアルサーボ） |
| 計算機 | M5Stack Core2（機体側） / ThinkPad X390（母艦 PC 側） |
| 電源 | DC 7.5V（DC ジャック給電、バッテリ駆動も開発中） |
| フレーム・外装 | 3D プリント製 / IEMAI PETG-CF（高負荷部） / Polymaker Polyterra PLA（低負荷部） |
| 通信・制御 | ROS 2 Humble + Micro-ROS（Wi-Fi 2.4GHz 経由） |
| 設計環境 | Fusion 360（メカ） / pcbe + KiCad（エレキ） |

## 技術的なポイント

- **Serpenoid Curve**: 生き物のヘビの滑走形状を定式化した曲線で、体軸に沿って曲率が正弦波状に変化する。各ヨー関節の角度を位相差付きの正弦波で揺らし、摩擦異方性を利用して前進する
- **Sinus-Lifting**: Serpenoid Curve に加えピッチ関節も正弦波で揺らして体の一部を浮かせ、推進力を生む接地点に体重を集中させる
- **捻転制御（シフト／ローリング）**: 目標形状の開始位置を体軸上でシフトさせるシフト制御と、初期ねじれを徐々に変化させる捻転制御を組み合わせ、円弧運動や転がり動作を実現する
- **ROS 2 + Micro-ROS**: PC 側の ROS ノードで関節角度を計算し、M5Stack Core2 側はサーボへの角度投擲だけを担う。リアルタイム性を確保するため QoS 設定可能な ROS 2 を採用
- **半二重 RS485 変換基板を自作**: Feetech 純正の変換基板が大きすぎたため、M5Stack の背面に収まるサイズの RS485 ドライバ基板を pcbe で引き、M5 Proto Module に手ハンダ実装（後に[Feetech サーボ用 IF 基板](/b-sky-lab/portfolio/feetech-servo-if-board.html)として独立）
- **家庭用 3D プリンタでの積層異方性対策**: 皿ザグリを避け、積層を剥がす方向に負荷をかけない配置・厚みを確保し、サーボホーンを嵌め込む部材は 4 辺全てで折り曲げ負荷を受ける形状にして組立を片手で完結できるよう設計

![Fusion360 によるサーボ連結アングルの設計](/b-sky-lab/images/portfolio/bsl-snake/03_mech_cad.jpg)

![受動輪ベアリング固定構造](/b-sky-lab/images/portfolio/bsl-snake/04_wheel.jpg)

![M5Stack Core2 と自作 RS485 基板の固定](/b-sky-lab/images/portfolio/bsl-snake/05_m5_mount.jpg)

![自作 RS485 ドライバ基板（pcbe 設計／手ハンダ実装）](/b-sky-lab/images/portfolio/bsl-snake/06_rs485_board.jpg)

![ROS 2 + Micro-ROS の通信構成](/b-sky-lab/images/portfolio/bsl-snake/07_ros2_arch.jpg)

## 開発の経緯

- 大学院在学中にヘビ型ロボットを研究（〜2022）。卒業で実機とお別れになるのが惜しく、秋月電子で買えるようになったシリアルサーボ STS3215 を使って**趣味で 1 から作り直そう**と着想
- 試作 v0（ヨー 3 軸・超薄車輪）→ v1（ヨー 5 軸）→ 試作 1 号機 v0（ピッチ追加）と段階的に更新し、三次元動作に耐える車輪固定とベアリング保持を確立

![試作 0 号機 v0 / v1 / 試作 1 号機 v0 の比較](/b-sky-lab/images/portfolio/bsl-snake/02_prototypes.jpg)
- 2023 年半ばに Stack-Chan 基板（m5-pantilt）の KiCad データを改造した専用シリアルサーボ制御基板を試作、LCD 顔を搭載して「ヘビ型ｽﾀｯｸﾁｬﾝ」に進化

## イベント出展履歴

- 2023-05-10 **BRIDGE TERMINAL 講演**（SONY 大崎）— 「生き物に追い付け追い越せ！ ご家庭で挑戦するヘビ型ロボット」
- 2023-05-10 **ROS Robot Party!** — 立て看板出展
- 2023-07-29 **スタックチャンお誕生日会 2023 LT** — Stack-Chan 顔デビュー
- 2023-10-14〜15 **Maker Faire Tokyo 2023**
- 2023-11-04〜05 **NT 東京 2023**
- 2024-07-14 **スタックチャンお誕生日会 2024 LT**
- 2024 **Maker Faire Tokyo 2024** — BSL-Balancer と並列展示

## 関連リソース

- 索状能動体に関する研究 — システムの自立化と対地適応推進（遠藤玄・外川圭司・広瀬茂男）
- 三次元索状能動体 ACM-R3 の設計開発とその基本操舵制御（森淳・山田浩也・広瀬茂男）
- 森淳『3 次元索条能動体の機構と推進制御の研究』（博士論文）— Serpenoid Curve / Sinus-Lifting の定式化
- Stack-Chan（@meganetaaan）の m5-pantilt 基板データ
