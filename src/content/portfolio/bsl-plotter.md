---
title: "2リンクアーム型ペンプロッタBSL-Plotter"
titleEn: "Two-Link Pen Plotter BSL-Plotter"
description: "Feetech STS3215サーボ3個で駆動する2+1 DoFの平面ペンプロッタです．ROS 2 Jazzy + pixi + URDFで構成し，逆運動学の解析解を使ってマーカーでホワイトボードに図形を描くハンズオン教材です．MITライセンスで公開しています．"
descriptionEn: "A 2+1 DoF planar pen plotter driven by three Feetech STS3215 serial servos. Built on ROS 2 Jazzy with pixi and URDF, it draws on a whiteboard via a closed-form inverse kinematics solution. A hands-on teaching rig released under MIT."
highlights:
  関節: "水平2軸・上下1軸"
  サーボ: "Feetech STS3215"
  IF基板: "Feetech FE-URT-1"
  描画面: "45 × 60 cm"
category: robot
card:
  title: "ペンプロッタBSL-Plotter"
  description: "2本のリンクを組み合わせたアームで，ホワイトボードに図形を描きます．"
  image: /b-sky-lab/images/hero/bsl-plotter.jpg
thumbnail: /b-sky-lab/images/portfolio/bsl-plotter/cover.jpg
date: 2024-06-02
tags: [Robot, Pen Plotter, 2-Link Arm, Inverse Kinematics, ROS 2, Feetech]
links:
  - label: "GitHub (bsl-plotter, ros2_pixiブランチ)"
    url: "https://github.com/kim-xps12/bsl-plotter/tree/ros2_pixi"
  - label: "関連記事（Qiita：はじめてのROS入門とハンズオン）"
    url: "https://qiita.com/B-SKY-Lab/items/e21f8995d43600a48d66"
  - label: "Feetech STSサーボ用IF基板（関連作例）"
    url: "/b-sky-lab/portfolio/feetech-servo-if-board.html"
order: 4
---

## 概要

BSL-Plotterは，Feetech STS3215シリアルサーボを3個使った**2+1 DoF**の平面ペンプロッタロボットです．水平2リンクアームがXY平面内で手先位置を決め，3つめの関節がマーカーの上げ下げを担当します．描画面はダイソーのホワイトボード（45×60cm）で，強力マグネットプレートで机上に固定します．ソフトウェアはROS 2 Jazzy + [pixi](https://pixi.sh/)で組み上げ，URDFによる実機モデルとRViz可視化，Feetechサーボ用ドライバ，テストスイング用IKノードを2パッケージに分離して実装しています．**構造も制御も自作を追体験しやすい最小構成** に絞ってあり，Qiita記事「[はじめてのROS入門とハンズオン〜2+1 DoFロボットアームでおえかき〜](https://qiita.com/B-SKY-Lab/items/e21f8995d43600a48d66)」のハンズオン教材として設計しました．リポジトリはMITライセンスで公開しています．

![BSL-PlotterのCAD外観（ベース＋水平2リンク＋ペン上下1軸）](/b-sky-lab/images/portfolio/bsl-plotter/cover.jpg)

## 推しポイント

- 2リンク平面＋ペン上下だけで**ホワイトボードにマーカーで実際に絵を描きます**．
- **解析的に解ける逆運動学**: 高校〜学部レベルの三角関数で追えます．
- ROS 2 Jazzy + pixiを採用し，**linux-aarch64（Jetson）/ osx-arm64の環境を1コマンドで構築できます**．Dockerやaptリポジトリ追加を不要にしました．
- URDF + RViz，**実機がなくてもjoint sliderとTFの可視化**を試せます．
- **MITライセンスで公開しています**．ハンズオンQiita記事と合わせて追体験可能な教材として設計しました．

## コンセプト

- **学習と展示の両立** — 逆運動学・ROS 2・シリアルサーボ制御の初学者向けハンズオン教材として十分な学習要素を備えつつ，実物が机上で動いて絵を描きます．
- **最短の2リンク＋ペン上下構成** — DoFを増やさずXY平面＋Z二値に絞り，理論と実装の見通しを良くします．
- **環境構築の壁を下げる** — pixiでROS 2の依存解決と設定を1コマンドに圧縮し，読者が手元で再現しやすくします．

## 主要スペック

| 項目 | 内容 |
|---|---|
| 関節構成 | 2+1 DoF（水平2リンク＋ペン上下1軸） |
| アクチュエータ | Feetech STS3215（シリアルサーボ）× 3（ID=1 root / 2 middle / 3 hand） |
| IF基板 | Feetech FE-URT-1（USB〜サーボ半二重シリアル変換） |
| 計算機 | PC（Linux x86_64）またはJetson（aarch64） |
| 通信・プロトコル | Feetechシリアル（[`feetech-servo-sdk`](https://pypi.org/project/feetech-servo-sdk/)経由） |
| フレーム・外装 | 3Dプリント（ABS / PLA / PETG，ノズル0.4mm，壁0.6〜1.0mm） |
| 描画面 | DAISOホワイトボード45×60cm ＋ 強力マグネットプレートで固定 |
| ソフトウェア | ROS 2 Jazzy + pixi（`robostack-jazzy` + `conda-forge`）．`bsl_plotter_description`（URDF／RViz）と`plotter_controller`（driver・IK・テストスイング）の2パッケージ構成 |
| 対応プラットフォーム | linux-aarch64 / osx-arm64（pixiで統一．NVIDIA GPUドライバは非対応を明示） |
| 設計環境 | Fusion 360 + 3Dプリンタ |
| ライセンス | MIT（Copyright 2023 Yutaro KIMURA / B-SKY Lab） |
| リポジトリ状態 | 現行版は`ros2_pixi`ブランチです．`noetic_arm` / `master`はROS 1 Noetic時代の旧版です． |

## 技術的なポイント

- **ROS 2 Jazzy × pixiでの依存解決**: `pixi install`一発でROS 2 Jazzy・xacro・joint_state_publisher_gui・colconを含む環境を作れます．`robostack-jazzy`と`conda-forge`の2チャネルを組み合わせ，PyPI側から`feetech-servo-sdk`を取得する構成です．Dockerや`apt-key`などの事前準備は不要です．
- **URDF / xacroによるモデル分離**: `bsl_plotter_description`パッケージにURDF・メッシュ・RViz設定をまとめ，`display.launch.py`でjoint slider付き可視化を起動できます．実機を接続していなくてもIKの挙動確認や幾何パラメータの調整を行えます．
- **driver / controllerの分離**: `plotter_controller`パッケージに`feetech_driver.py`（実機サーボ駆動）と`test_swing.py`（IK指令生成）を分け，RViz側は`gui:=false`で実機接続モードへ切り替える3ターミナル起動の運用としてREADMEに明記しました．ROS 2のノード分離で役割境界を明確にしました．
- **スラストベアリングユニットのBB弾流用**: 市販スラストベアリングに相当するユニットをダイソーの6mm BB弾で自作しました．家庭で入手可能な部材だけで高トルクのシリアルサーボを受けられるようにし，STLファイルは`stl/`配下に一式揃えてあります．
- **サーボIDと配線の固定運用**: root=1 / middle=2 / hand=3にIDを固定し，STS3215付属の信号線を倍長化（コネクタ延長またははんだ付け）して3軸分を取り回します．配線のトポロジはFE-URT-1からのデイジーチェーン1本です．

## 順運動学と逆運動学

以下は[Qiita記事「はじめてのROS入門とハンズオン〜2+1 DoFロボットアームでおえかき〜」](https://qiita.com/B-SKY-Lab/items/e21f8995d43600a48d66)の「順運動学と逆運動学」セクションをそのまま再掲したものです．BSL-Plotterの制御が拠って立つ幾何と解析解を，書き換えずに読めるようにここに置いています．

ロボットアームを制御するために必要な概念として，恐らく最も基本的な考え方である「順運動学」「逆運動学」について紹介します．

### 順運動学(Forward Kinematics)

順運動学とは **「それぞれの関節の角度から，手先の位置や向きを求めるモデル」** を指します．イメージしやすいように書き下すと「1個めの関節が30deg, 2個めが45degだから，三角関数で計算していくと...手先は(x, y)=(3, 14)にあるね！」のような計算を意味しています．一番根本の関節から順番に三角関数を計算していけば良いので，基本的には解析解が求まります．

順運動学は基礎となる考え方であるためここで紹介していますが，この計算そのものは本稿の制御では使いません．実際に使われるのは次節の逆運動学の方です．

### 逆運動学(Inverse Kinematics)

逆運動学とは **「手先の位置や向きを実現するための，関節角度を求めるモデル」** を指します．こちらも書き下すと「手先を(x, y)=(3, 14)にするには…1個めの関節が30deg, 2個めが45degになっていれば良さそうだね！」という内容を求める計算を意味します．ロボットアームの構造によっては，解析解が求まらないことも多々あり，その場合は数値計算で解くことになります．

今回使用するBSL-Plotterの構造であれば解析解を得ることができ，ロボットアームの構造を次図のように定めるとき，

![ロボットアーム構造図（L1 / L2 / j1 / j2 / j3 / pの定義）](/b-sky-lab/images/portfolio/bsl-plotter/02_arm_kinematics.jpg)

次式で与えられます．

$$
\begin{align}
\theta_1 &= \arctan\left(\frac{y}{x}\right) - \arccos\left(\frac{{L_1}^2-{L_2}^2+(x^2+y^2)}{2L_1L_2}\right) \\
\theta_2 &= \pi - \arccos\left(\frac{{L_1}^2+{L_2}^2-(x^2+y^2)}{2L_1L_2}\right)
\end{align}
$$

ここで，

- $L_1$: $j_1$〜$j_2$の間の長さ
- $L_2$: $j_2$〜$p$の間の長さ
- $\theta_1$: $x$軸と$j_1$-$j_2$を結ぶ直線が成す角度
- $\theta_2$: $j_1$-$j_2$を結ぶ直線と，$j_2$-$p$を結ぶ直線が成す角度

とします．（j3はペンの上げ下げに用いる関節であるため一旦無視しています）

実際に手先を所望の位置へ動かす制御のためには，この逆運動学を計算すれば良いことになります．

導出などの詳しい解説は [@Ninagawa123](https://qiita.com/Ninagawa123)さんの記事が詳しいです．気になる方はぜひご覧ください．

## 開発の経緯

- 2023 — 初代BSL-Plotterを製作しました．当初はROS 1 Noetic + Docker環境で立ち上げました（`noetic_arm` / `master`ブランチ）．MITライセンスで公開しました．
- 2024-06-02 — Qiita「[はじめてのROS入門とハンズオン〜2+1 DoFロボットアームでおえかき〜](https://qiita.com/B-SKY-Lab/items/e21f8995d43600a48d66)」を公開しました．ROSの分散処理・Publish / Subscribeの解説と合わせてBSL-Plotterの逆運動学導出・制御実装をハンズオン形式で提示し，教材としての位置づけを固めました．
- 2025以降 — ROS 2 Jazzy + pixiへ全面移行しました．`ros2_pixi`ブランチでDocker依存を排除し，linux-aarch64（Jetson）とosx-arm64をpixiの`platforms`に追加しました．ROS 1系はREADMEで非推奨（Legacy）としています．

## 参考

- [@Ninagawa123](https://qiita.com/Ninagawa123) — 2リンクアームの逆運動学導出について詳しいQiita記事を公開しています．「順運動学と逆運動学」節の末尾で参照しました．
- Prefix Dev[『pixi — Package management made easy』](https://pixi.sh/) — ROS 2環境をDockerなしで組むために採用したパッケージマネージャです．`robostack-jazzy` + `conda-forge`の組み合わせの根拠となる公式ドキュメントです．
