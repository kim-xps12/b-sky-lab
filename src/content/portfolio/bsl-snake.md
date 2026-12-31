---
title: "ヘビ型ロボット BSL-Snake [ｽﾈｰｸﾁｬﾝ]"
titleEn: "Snake Robot BSL-Snake"
description: "ヨー 7 軸・ピッチ 6 軸を交互接続したフルスクラッチの受動輪型ヘビ型ロボット．Standalone と Micro-ROS の 2 系統で蛇行・捻転・Sinus-Lifting を実演し，ｽﾀｯｸﾁｬﾝ基板派生の自作基板で LCD 顔も搭載する．"
descriptionEn: "A fully scratch-built passive-wheel snake robot with seven yaw and six pitch joints interleaved, performing serpenoid-curve locomotion, sinus-lifting and rolling either standalone on M5Stack Core2 or via Micro-ROS bridged to ROS 2 on a host PC. Carries an LCD face on a Stack-Chan derived custom servo board."
highlights:
  関節: "ヨー 7 軸・ピッチ 6 軸"
  サーボ: "Feetech STS3215"
  制御基板: "M5Stack Core2"
  電源: "DC 7.5 V"
category: robot
card:
  title: "ヘビ型ロボット BSL-Snake"
  description: "13軸の関節を交互につなぎ，体をくねらせたり，ひねったりして進みます．"
  image: /b-sky-lab/images/hero/bsl-snake.jpg
thumbnail: /b-sky-lab/images/portfolio/bsl-snake/cover.jpg
date: 2023-07-16
tags: [Robot, Snake Robot, Feetech, M5Stack, Micro-ROS, Stack-Chan]
links:
  - label: "GitHub (bsl-snake-public)"
    url: "https://github.com/kim-xps12/bsl-snake-public"
  - label: "BRIDGE TERMINAL 講演ブログ"
    url: "/b-sky-lab/daily/2023/07/16/sanke-robot-lecture-brideterminal.html"
  - label: "Feetech サーボ用 IF 基板（関連作例）"
    url: "/b-sky-lab/portfolio/feetech-servo-if-board.html"
  - label: "BSL-Balancer（関連作例）"
    url: "/b-sky-lab/portfolio/bsl-balancer.html"
order: 1
---

## 概要

BSL-Snake（愛称 ｽﾈｰｸﾁｬﾝ）は，ヨー 7 軸・ピッチ 6 軸を交互に接続した三次元動作可能な受動輪型のヘビ型ロボットです．大学院でヘビ型ロボットを研究していた著者が，卒業を機に**公開情報のみで一から作り直す**ことをコンセプトに，メカ・エレキ・制御を全てフルスクラッチで開発しています．関節角度の計算と Feetech サーボへの指令を M5Stack Core2 単体で完結させる Standalone 動作と，PC 側 ROS 2 ノードで計算して Wi-Fi で M5Stack に流す Micro-ROS 連携の 2 系統を切り替えられます．

開発の途中でししかわ氏（[@meganetaaan](https://twitter.com/meganetaaan)）の Stack-Chan 基板（[m5-pantilt](https://github.com/meganetaaan/stack-chan/tree/dev/v1.0/schematics/m5-pantilt)）の KiCad データを改造したシリアルサーボ制御基板を立ち上げ，副産物として M5Stack Core2 の LCD に「舌ペロ face」を載せたことで「ヘビ型ｽﾀｯｸﾁｬﾝ」としても展開しています．

![BSL-Snake 全景と各部名称（M5Stack Core2／ヨー 7 軸／ピッチ 6 軸／受動輪／DC 給電／LCD「舌ペロ face」）](/b-sky-lab/images/portfolio/bsl-snake/cover.jpg)

## 推しポイント

- ヨー 7 軸・ピッチ 6 軸の交互配置で**三次元的な蛇行・捻転・Sinus-Lifting**を実機で見せられる
- メカ・エレキ・制御を**全部一から自作**．古巣ラボのコードや論文化されていないノウハウは流用していない
- M5Stack Core2 単体（Standalone）と Micro-ROS 連携の**2 系統アーキテクチャ**を用途で切り替え可能
- ｽﾀｯｸﾁｬﾝ基板の KiCad データを改造した自作基板で LCD「舌ペロ face」を搭載し，研究系の運動学と kawaii を融合
- BRIDGE TERMINAL 講演・Maker Faire Tokyo 2023/2024・スタックチャンお誕生日会 LT など**対外発信の場で繰り返し実演**

## コンセプト

- **三次元的にぐりぐり動かしたい** — ヨーとピッチを交互配置し，Serpenoid Curve に基づく蛇行と Sinus-Lifting を 1 台で実演する
- **原則フルスクラッチ** — 古巣ラボのコードは流用せず，論文化されている基礎知識のみを足場にする．外注もせず家で作り切る
- **ご家庭で作る** — 6 畳 1K 賃貸では金属加工機の置き場も騒音対策も難しいため，3D プリンタを並べてメカを量産する
- **kawaii ロボット** — Stack-Chan 基板派生の LCD 顔を載せ，工学的な制御と親しみやすい見た目を両立する

## 主要スペック

| 項目 | 内容 |
|---|---|
| 関節構成 | ヨー 7 軸 + ピッチ 6 軸（交互接続） |
| アクチュエータ | Feetech STS3215（シリアルサーボ） |
| 計算機 | M5Stack Core2（Standalone or Micro-ROS Agent） / ThinkPad X390（PC 側 ROS 2 ノード） |
| 通信・制御 | M5Stack Core2 単体動作（Standalone）／ROS 2 Humble + Micro-ROS（Wi-Fi 2.4GHz 経由） |
| 自作基板 | Stack-Chan 基板（m5-pantilt）の KiCad データを改造したシリアルサーボ制御基板 |
| 電源 | DC 7.5V（DC ジャック給電．バッテリ駆動も開発中） |
| フレーム・外装 | 3D プリント／IEMAI PETG-CF（高負荷部）／Polymaker Polyterra PLA（低負荷部） |
| 設計環境 | Fusion 360（メカ）／pcbe・KiCad（エレキ） |

## 技術的なポイント

ヘビ型ロボットが車輪を能動駆動せずに前進できる根拠は，ヘビの体表が持つ**摩擦の異方性**（体軸方向には滑りやすく，体軸と直交する方向には滑りにくい）にある．イメージとしてはスケートの滑走を全身で行う動きで，滑らない箇所（赤）で踏ん張り，滑る箇所（緑）で体を支えるサイクルを繰り返すことで，全体が前進する．以下の歩容や制御は全てこの摩擦異方性を前提に組み立てている．

![摩擦の異方性とスケートの滑走イメージ（自作概念図．赤＝踏ん張る，緑＝滑る）](/b-sky-lab/images/portfolio/bsl-snake/09_skate_anisotropy.webp)

- **Serpenoid Curve**: 生き物のヘビの滑走形状を定式化した曲線で，体軸に沿って曲率が正弦波状に変化する．各ヨー関節の角度を位相差付きの正弦波で揺らし，体表の摩擦異方性で前進する
- **Sinus-Lifting**: Serpenoid Curve に加えてピッチ関節も正弦波で揺らし，体の一部を浮かせて推進力を生む接地点に体重を集中させる
- **シフト制御・捻転制御**: 形状フィッティングの開始位置を体軸上で移動させる「シフト制御」と，初期ねじれ角度を徐々に変化させる「捻転制御」を組み合わせ，円弧軌道や転がり動作を実現する
- **Standalone と Micro-ROS の 2 系統アーキテクチャ**: 関節角度の計算と Feetech サーボへの角度指令を M5Stack Core2 単体で完結させる Standalone 動作と，PC 側 ROS 2 ノードで計算して Wi-Fi 経由で M5Stack に送信する Micro-ROS 連携の 2 系統を用途で切り替えられる．通信品質を QoS で制御できる ROS 2 を採用したのは，PC 連携時にダンス等のリアルタイム性を担保するため

![Fusion 360 によるサーボ連結 CAD（90 度ずつ回した交互配置）](/b-sky-lab/images/portfolio/bsl-snake/03_assy_cad.webp)

![サーボ連結アングル単体（4 辺で覆って折り曲げ負荷を部材で受ける）](/b-sky-lab/images/portfolio/bsl-snake/04_servo_bracket_cad.webp)

- **ｽﾀｯｸﾁｬﾝ基板派生のシリアルサーボ制御基板**: Stack-Chan 基板（[m5-pantilt](https://github.com/meganetaaan/stack-chan/tree/dev/v1.0/schematics/m5-pantilt)）の KiCad データを改造して RS485 ドライバを統合した独自基板を立ち上げ．M5Stack Core2 の背面にコンパクトに収まり，副産物として LCD に「舌ペロ face」を表示してｽﾀｯｸﾁｬﾝ系列入りした
- **半二重 RS485 変換基板の手ハンダ試作**: ｽﾀｯｸﾁｬﾝ基板派生版に至る前段として，Feetech 純正の変換基板が大きすぎる課題を解消するため pcbe で配線を引き，M5 Proto Module 上に手ハンダで実装した試作版を製作（後に独立成果物として[Feetech サーボ用 IF 基板](/b-sky-lab/portfolio/feetech-servo-if-board.html)へ発展）

![Feetech 純正変換基板（左）から M5Stack 背面実装の自作 RS485 ドライバ（右）への置換](/b-sky-lab/images/portfolio/bsl-snake/10_board_replacement.webp)

- **受動輪のベアリング保持と片手着脱**: 受動輪の車軸はピッチ関節の軸と同軸に配置し，フランジ付ベアリング F684ZZ でホイールを両側から挟み込む．M5Stack マウントは段差を半周分削ってスライド着脱可能とし，はめ込み式で起こりがちな取り外しにくさを回避
- **家庭用 3D プリンタでの異方性対策**: 皿ザグリを避け，積層を剥がす方向に負荷をかけない配置・厚みを確保した．また，サーボホーンを嵌め込む部材は 4 辺全てで折り曲げ負荷を受ける形状にし，組立を片手で完結できるよう設計している

![受動輪・ベアリング・タイヤ固定の分解 CAD](/b-sky-lab/images/portfolio/bsl-snake/05_wheel_assy_cad.webp)

![M5Stack Core2 マウントアングルの CAD](/b-sky-lab/images/portfolio/bsl-snake/06_m5_mount_cad.webp)

![pcbe 設計＋手ハンダ実装の半二重 RS485 ドライバ試作版](/b-sky-lab/images/portfolio/bsl-snake/07_rs485_proto.jpg)

![Stack-Chan 基板の KiCad データを改造したシリアルサーボ制御基板](/b-sky-lab/images/portfolio/bsl-snake/08_custom_board.jpg)

## 歩容デモ

PC 側 ROS 2 ノードで関節角度を計算し，Wi-Fi 経由で M5Stack Core2 へ流して各歩容を実演している．以下は YouTube に上げた検証動画．

**Serpenoid Curve による前進**

<iframe src="https://www.youtube.com/embed/lStYy0fqUJs" title="Serpenoid Curve による前進" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%; max-width:560px; aspect-ratio:16/9; height:auto;"></iframe>

**Sinus-Lifting による前進**

<iframe src="https://www.youtube.com/embed/k90jVDhdFig" title="Sinus-Lifting による前進" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%; max-width:560px; aspect-ratio:16/9; height:auto;"></iframe>

**捻転による移動（ローリング）**

<iframe src="https://www.youtube.com/embed/f8cS8n9Re34" title="捻転による移動" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%; max-width:560px; aspect-ratio:16/9; height:auto;"></iframe>

## 開発の経緯

- 2021〜2022: 大学院でヘビ型ロボットを研究．基礎の受動輪型は研究テーマで扱わなかったため心残りがあった
- 2022 末: 卒業を機に「秋月で買えるシリアルサーボ STS3215 で公開情報のみで一から作り直す」ことを着想
- 2023 上半期: ヨー 3 軸の試作 0 号機 v0 → ヨー 5 軸の v1 → ピッチ追加の試作 1 号機 v0 と段階的に更新し，三次元動作に耐える車輪固定とベアリング保持を確立．これら試作機を経て**ﾌﾙｽｸﾗｯﾁ 2 号機**として現行 BSL-Snake／ｽﾈｰｸﾁｬﾝ を立ち上げ

![試作 0 号機 v0 / v1 / 試作 1 号機 v0 の比較](/b-sky-lab/images/portfolio/bsl-snake/02_prototypes.jpg)

- 2023-04: 半二重 RS485 ドライバを M5 Proto Module 上に手ハンダ実装した試作版を製作（[関連ブログ](/b-sky-lab/technology/2023/05/31/feetech_serial_board.html)）
- 2023-05: SONY 大崎 BRIDGE TERMINAL にて「生き物に追い付け追い越せ！ ご家庭で挑戦するヘビ型ロボット」と題し 1 時間講演（[ブログ](/b-sky-lab/daily/2023/07/16/sanke-robot-lecture-brideterminal.html)）
- 2023 半ば: ｽﾀｯｸﾁｬﾝ基板（m5-pantilt）の KiCad データを改造したシリアルサーボ制御基板を試作．LCD「舌ペロ face」を載せて「ヘビ型ｽﾀｯｸﾁｬﾝ」へ進化
- 2023-07: Maker Faire Tokyo 2023 出展決定（[ブログ](/b-sky-lab/daily/2023/07/16/MFT2023-Passed.html)）．スタックチャンお誕生日会 2023 の LT で初お披露目
- 2023-10: Maker Faire Tokyo 2023 出展．`#オトナブルー` 首振りダンスを実演
- 2024: スタックチャンお誕生日会 2024 LT で続報を発表，Maker Faire Tokyo 2024 では [BSL-Balancer](/b-sky-lab/portfolio/bsl-balancer.html) と並列展示

## イベント出展履歴

- 2023-05-10 **BRIDGE TERMINAL 講演**（SONY 大崎）— 「生き物に追い付け追い越せ！ ご家庭で挑戦するヘビ型ロボット」
- 2023-05-10 **ROS Robot Party!** — 立て看板出展
- 2023-07-29 **スタックチャンお誕生日会 2023 LT** — Stack-Chan 派生の LCD 顔を初お披露目
- 2023-09-30 **klipper 勉強会 LT** — Maker Faire Tokyo 2023 宣伝
- 2023-10-14〜15 **Maker Faire Tokyo 2023**
- 2023-11-04〜05 **NT 東京 2023**
- 2024-07-14 **スタックチャンお誕生日会 2024 LT**
- 2024 **Maker Faire Tokyo 2024** — [BSL-Balancer](/b-sky-lab/portfolio/bsl-balancer.html) と並列展示

## 参考

- 遠藤玄・外川圭司・広瀬茂男「索状能動体に関する研究 — システムの自立化と対地適応推進」
- 森淳・山田浩也・広瀬茂男 [「三次元索状能動体 ACM-R3 の設計開発とその基本操舵制御」日本ロボット学会誌 23(7), 2005](https://www.jstage.jst.go.jp/article/jrsj1983/23/7/23_7_886/_article/-char/ja/)
- 森淳『3 次元索状能動体の機構と推進制御の研究』（博士論文）— Serpenoid Curve / Sinus-Lifting / シフト制御・捻転制御の定式化
- ししかわ氏（[@meganetaaan](https://twitter.com/meganetaaan)）の Stack-Chan 基板 [m5-pantilt](https://github.com/meganetaaan/stack-chan/tree/dev/v1.0/schematics/m5-pantilt) — シリアルサーボ制御基板の出発点
- [BRIDGE TERMINAL 講演フル版（YouTube アーカイブ）](https://www.youtube.com/watch?v=6VCq5kFy-LE)
- [MFT2023 申し込み用 5 分ダイジェスト（YouTube 動画）](https://www.youtube.com/watch?v=nSGJDxLPG_U)
