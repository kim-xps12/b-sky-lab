---
title: "2 リンクアーム型ペンプロッタ BSL-Plotter"
titleEn: "Two-Link Pen Plotter BSL-Plotter"
description: "Feetech STS3215 サーボ 3 個で駆動する 2+1 DoF の平面ペンプロッタ．ROS 2 Jazzy + pixi + URDF で構成し，解析的に解ける逆運動学でホワイトボードにマーカー作図するハンズオン教材．MIT で公開．"
descriptionEn: "A 2+1 DoF planar pen plotter driven by three Feetech STS3215 serial servos. Built on ROS 2 Jazzy with pixi and URDF, it draws on a whiteboard via a closed-form inverse kinematics solution. A hands-on teaching rig released under MIT."
highlights:
  関節: "水平 2 軸・上下 1 軸"
  サーボ: "Feetech STS3215"
  IF基板: "Feetech FE-URT-1"
  描画面: "45 × 60 cm"
category: robot
card:
  title: "ペンプロッタ BSL-Plotter"
  description: "2本のリンクを組み合わせたアームで，ホワイトボードに図形を描きます．"
  image: /b-sky-lab/images/hero/bsl-plotter.jpg
thumbnail: /b-sky-lab/images/portfolio/bsl-plotter/cover.jpg
date: 2024-06-02
tags: [Robot, Pen Plotter, 2-Link Arm, Inverse Kinematics, ROS 2, Feetech]
links:
  - label: "GitHub (bsl-plotter, ros2_pixi ブランチ)"
    url: "https://github.com/kim-xps12/bsl-plotter/tree/ros2_pixi"
  - label: "関連記事（Qiita：はじめての ROS 入門とハンズオン）"
    url: "https://qiita.com/B-SKY-Lab/items/e21f8995d43600a48d66"
  - label: "Feetech STS サーボ用 IF 基板（関連作例）"
    url: "/b-sky-lab/portfolio/feetech-servo-if-board.html"
order: 4
---

## 概要

BSL-Plotter は，Feetech STS3215 シリアルサーボを 3 個使った **2+1 DoF** の平面ペンプロッタロボットです．水平 2 リンクアームが XY 平面内で手先位置を決め，3 つめの関節がマーカーの上げ下げを担当します．描画面はダイソーのホワイトボード（45×60cm）で，強力マグネットプレートで机上に固定します．ソフトウェアは ROS 2 Jazzy + [pixi](https://pixi.sh/) で組み上げ，URDF による実機モデルと RViz 可視化，Feetech サーボ用ドライバ，テストスイング用 IK ノードを 2 パッケージに分離して実装しています．**構造も制御も自作を追体験しやすい最小構成** に絞ってあり，Qiita 記事「[はじめての ROS 入門とハンズオン〜2+1 DoF ロボットアームでおえかき〜](https://qiita.com/B-SKY-Lab/items/e21f8995d43600a48d66)」のハンズオン教材として設計しました．リポジトリは MIT ライセンスで公開しています．

![BSL-Plotter の CAD 外観（ベース＋水平 2 リンク＋ペン上下 1 軸）](/b-sky-lab/images/portfolio/bsl-plotter/cover.jpg)

## 推しポイント

- 2 リンク平面＋ペン上下だけで **ホワイトボードにマーカーで実際に絵を描く**
- **解析的に解ける逆運動学** を自前で導出・実装．高校〜学部レベルの三角関数で追える
- ROS 2 Jazzy + pixi 採用で **linux-aarch64（Jetson）/ osx-arm64 を 1 コマンドで環境構築**．Docker や apt リポジトリ追加を不要にした
- URDF + RViz で **実機がなくても joint slider と TF 可視化** まで試せる
- **MIT で公開**．ハンズオン Qiita 記事と合わせて追体験可能な教材として設計

## コンセプト

- **学習と展示の両立** — 逆運動学・ROS 2・シリアルサーボ制御の初学者向けハンズオン教材として十分な学習要素を備えつつ，実物が机上で動いて絵を描く
- **最短の 2 リンク＋ペン上下構成** — DoF を増やさず XY 平面＋Z 二値に絞り，理論と実装の見通しを良くする
- **家で作れて静か** — Feetech サーボ＋ホワイトボード＋マーカーで騒音・粉塵なし，卓上で完結する
- **環境構築の壁を下げる** — pixi で ROS 2 の依存解決と設定を 1 コマンドに圧縮し，読者が手元で再現しやすくする

## 主要スペック

| 項目 | 内容 |
|---|---|
| 関節構成 | 2+1 DoF（水平 2 リンク＋ペン上下 1 軸） |
| アクチュエータ | Feetech STS3215（シリアルサーボ）× 3（ID=1 root / 2 middle / 3 hand） |
| IF 基板 | Feetech FE-URT-1（USB〜サーボ半二重シリアル変換） |
| 計算機 | PC（Linux x86_64）または Jetson（aarch64） |
| 通信・プロトコル | Feetech シリアル（[`feetech-servo-sdk`](https://pypi.org/project/feetech-servo-sdk/) 経由） |
| フレーム・外装 | 3D プリント（ABS / PLA / PETG，ノズル 0.4mm，壁 0.6〜1.0mm） |
| 描画面 | DAISO ホワイトボード 45×60cm ＋ 強力マグネットプレートで固定 |
| ソフトウェア | ROS 2 Jazzy + pixi（`robostack-jazzy` + `conda-forge`）．`bsl_plotter_description`（URDF／RViz）と `plotter_controller`（driver・IK・テストスイング）の 2 パッケージ構成 |
| 対応プラットフォーム | linux-aarch64 / osx-arm64（pixi で統一．NVIDIA GPU ドライバは非対応を明示） |
| 設計環境 | Fusion 360 + 3D プリンタ |
| ライセンス | MIT（Copyright 2023 Yutaro KIMURA / B-SKY Lab） |
| リポジトリ状態 | `ros2_pixi` ブランチが現行．`noetic_arm` / `master` は ROS 1 Noetic 時代のレガシー |

## 技術的なポイント

- **ROS 2 Jazzy × pixi での依存解決**: `pixi install` 一発で ROS 2 Jazzy・xacro・joint_state_publisher_gui・colcon を含む環境を作れる．`robostack-jazzy` と `conda-forge` の 2 チャネルを組み合わせ，PyPI 側から `feetech-servo-sdk` を取得する構成．Docker や `apt-key` などの下準備を読者に要求しない
- **URDF / xacro によるモデル分離**: `bsl_plotter_description` パッケージに URDF・メッシュ・RViz 設定をまとめ，`display.launch.py` で joint slider 付き可視化を起動できる．実機を接続していなくても IK の挙動確認や幾何パラメータの調整を行える
- **driver / controller の分離**: `plotter_controller` パッケージに `feetech_driver.py`（実機サーボ駆動）と `test_swing.py`（IK 指令生成）を分け，RViz 側は `gui:=false` で実機接続モードへ切り替える 3 ターミナル起動の運用として README に明記．ROS 2 のノード分離で役割境界を明確にした
- **スラストベアリングユニットの BB 弾流用**: 市販スラストベアリングに相当するユニットをダイソーの 6mm BB 弾で内製．家庭で入手可能な部材だけで高トルクのシリアルサーボを受けられるようにし，STL ファイルは `stl/` 配下に一式揃えてある
- **サーボ ID と配線の固定運用**: root=1 / middle=2 / hand=3 に ID を固定し，STS3215 付属の信号線を倍長化（コネクタ延長またははんだ付け）して 3 軸分を取り回す．配線のトポロジは FE-URT-1 からのデイジーチェーン 1 本

## 順運動学と逆運動学

以下は [Qiita 記事「はじめての ROS 入門とハンズオン〜2+1 DoF ロボットアームでおえかき〜」](https://qiita.com/B-SKY-Lab/items/e21f8995d43600a48d66) の「順運動学と逆運動学」セクションをそのまま再掲したものです．BSL-Plotter の制御が拠って立つ幾何と解析解を，書き換えずに読めるようにここに置いています．

ロボットアームを制御するために必要な概念として，恐らく最も基本的な考え方である「順運動学」「逆運動学」について紹介します．

### 順運動学(Forward Kinematics)

順運動学とは **「それぞれの関節の角度から，手先の位置や向きを求めるモデル」** を指します．イメージしやすいように書き下すと「1個めの関節が30deg, 2個めが45degだから，三角関数で計算していくと...手先は(x, y)=(3, 14)にあるね！」のような計算を意味しています．一番根本の関節から順番に三角関数を計算していけば良いので，基本的には解析解が求まります．

順運動学は基礎となる考え方であるためここで紹介していますが，この計算そのものは本稿の制御では使いません．実際に使われるのは次節の逆運動学の方です．

### 逆運動学(Inverse Kinematics)

逆運動学とは **「手先の位置や向きを実現するための，関節角度を求めるモデル」** を指します．こちらも書き下すと「手先を(x, y)=(3, 14)にするには…1個めの関節が30deg, 2個めが45degになっていれば良さそうだね！」という内容を求める計算を意味します．ロボットアームの構造によっては，解析解が求まらないことも多々あり，その場合は数値計算で解くことになります．

今回使用するBSL-Plotterの構造であれば解析解を得ることができ，ロボットアームの構造を次図のように定めるとき，

![ロボットアーム構造図（L1 / L2 / j1 / j2 / j3 / p の定義）](/b-sky-lab/images/portfolio/bsl-plotter/02_arm_kinematics.jpg)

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

導出などの詳しい解説は [@Ninagawa123](https://qiita.com/Ninagawa123) さんの記事が詳しいです．気になる方はぜひご覧ください．

## 開発の経緯

- 2023 — 初代 BSL-Plotter を製作．当初は ROS 1 Noetic + Docker 環境で立ち上げ（`noetic_arm` / `master` ブランチ）．MIT ライセンスで公開
- 2024-06-02 — Qiita「[はじめての ROS 入門とハンズオン〜2+1 DoF ロボットアームでおえかき〜](https://qiita.com/B-SKY-Lab/items/e21f8995d43600a48d66)」を公開．ROS の分散処理・Publish / Subscribe の解説と合わせて BSL-Plotter の逆運動学導出・制御実装をハンズオン形式で提示し，教材としての位置づけを固める
- 2025 以降 — ROS 2 Jazzy + pixi へ全面移行．`ros2_pixi` ブランチで Docker 依存を排除し，linux-aarch64（Jetson）と osx-arm64 を pixi の `platforms` に正式サポート．ROS 1 系は README で非推奨（Legacy）扱いに

## 参考

- [@Ninagawa123](https://qiita.com/Ninagawa123) — 2 リンクアームの逆運動学導出について詳しい Qiita 記事を公開している．「順運動学と逆運動学」節の末尾で参照した参考記事
- Prefix Dev [『pixi — Package management made easy』](https://pixi.sh/) — ROS 2 環境を Docker なしで組むために採用したパッケージマネージャ．`robostack-jazzy` + `conda-forge` の組み合わせの根拠となる公式ドキュメント
