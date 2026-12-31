---
title: "RobStride QDD BLDC用Python制御ライブラリrobstride-python"
titleEn: "robstride-python"
description: "RobStride社のQDD BLDCモータをUbuntu + SocketCANからPythonで制御するためのライブラリです．運控（運動制御・MIT方式）／PP／速度／電流／CSPの5種の制御モードとゼロ点設定に対応し，MITライセンスで公開しています．"
descriptionEn: "A Python library for driving RobStride QDD BLDC motors from Ubuntu via SocketCAN. Supports six control modes including MIT-style joint control (Mode 0) and profile position, released under MIT."
highlights:
  対応OS: "Ubuntu 24.04"
  実行環境: "Python 3.11以上"
  通信: "SocketCAN"
  ビットレート: "1 Mbps"
category: software
card:
  title: "robstride-python"
  description: "UbuntuからRobStrideモーターを制御するPythonライブラリです．5種類の制御モードに対応しています．"
thumbnail: /b-sky-lab/images/portfolio/robstride-python/cover.jpg
date: 2025-12-09
tags: [Python, RobStride, BLDC, QDD, CAN, SocketCAN]
links:
  - label: "GitHub（本リポジトリ）"
    url: "https://github.com/kim-xps12/robstride-python"
  - label: "Qiita記事（ACCESS Advent Calendar 2025 9日目）"
    url: "https://qiita.com/B-SKY-Lab/items/efc4848be1a10e475bfc"
  - label: "公式リファレンス実装（RobStride ROS Bridge）"
    url: "https://github.com/RobStride/robstride_actuator_bridge"
order: 2
---

## 概要

RobStride社のQDD（Quasi Direct Drive）BLDCモータRS02系を，Ubuntu + SocketCAN経由でPythonから制御するための自作ライブラリです．公式の[RobStride ROS Bridge（C++）](https://github.com/RobStride/robstride_actuator_bridge)を参照しつつPythonへ移植し，`ROBSTRIDE_00`〜`ROBSTRIDE_06`の型違いを`ActuatorType` enumで吸収しています．運控（運動制御・MIT方式）／位置PP／速度／電流／CSPの5種の制御指令と，ゼロ点設定・ID / Baudrate変更・スキャン用のユーティリティを`examples/` に10本揃え，`uv sync` → `uv run examples/...` でそのまま試せる構成でMITライセンスのもと公開しています．

移植元のROS 2パッケージでは，制御ノードからSocketCANを介してモータに指令を送ります．

![移植元のROS 2ノードからLinuxカーネルのSocketCANを経由してモータに至る構成図](/b-sky-lab/images/portfolio/robstride-python/01_architecture.webp)

## 推しポイント

- Ubuntu + Python + CANだけでQDDモータが回ります．ROSは不要です．
- 運控モード（MIT方式）で毎周期torque / position / velocity / Kp / Kdを送る柔関節制御に対応しています．
- `uv`で依存関係を解決します．`uv sync` → `uv run examples/...`で手軽に試せます．
- `ROBSTRIDE_00`〜 `_06`の型違いを`ActuatorType` enumで抽象化しています．
- サンプルスクリプト10本をMITライセンスで公開しています．

## コンセプト

- **Pythonで手軽に扱いたい** — 公式の実装はC++のROS Bridgeです．ロボットプロトタイピングの現場ではPythonから手軽に制御したいと考えました．ROSをビルドせずにインポートするだけで使えるようにしました．
- **ROSレスで動かす** — SocketCANと`python-can`だけで済ませ，依存関係を減らしました．Jetsonやラップトップ単体でも動かせます．
- **仕様書実装を諦めて移植へ切り替え** — 当初はRobStride仕様書ベースで一から書きましたが，実装の勘所（デフォルトID 0x7F・29-bit拡張フレームのビット配置・エラーハンドル）を揃える労力が重く，公式C++実装を読み解いてPythonへ移植する方針に途中で切り替えました．

## 仕様

| 項目 | 内容 |
|---|---|
| 対応ホストOS | Ubuntu 24.04（SocketCAN前提．Linux限定） |
| フレームワーク・ビルド環境 | Python 3.11以上／`uv`パッケージマネージャ／`hatchling`ビルドバックエンド |
| 主要ライブラリ | `python-can >= 4.6.1`（SocketCANバックエンド）／`matplotlib >= 3.10.7`（プロット系サンプル用） |
| 対応プロトコル | CAN 2.0B拡張フレーム（29-bit ID），ビットレート1 Mbps，RobStride独自コマンドセット（Comm Type 0x00〜0x16） |
| 対応モータ | `ROBSTRIDE_00`〜`ROBSTRIDE_06`（`ActuatorType` enumで抽象化．実機検証はRS02 / RS05） |
| 必要ハードウェア | DSD TECH SH-C30G（CANable互換USB-CANアダプタ）等．RobStrideモータ本体＋モータ用電源 |
| UI構成 | CLIサンプル10本（`examples/*.py`）＋ `RobStrideMotor`クラスAPI |
| ライセンス | MIT |
| リポジトリ状態 | 公開中です．各制御コマンド・ゼロ点設定・ID変更の動作を確認しました．ファームウェアのバージョン取得などは開発中です． |

## 技術的なポイント

- **運控モード（Mode 0，MIT方式）**: 毎制御周期にtorque / position / velocity / Kp / Kdの5パラメータをまとめて送信し，モータ側で弾性制御する方式です．DYNAMIXELの内部PID相当を毎ステップ書き換えながら位置指令を送っているイメージに近く，関節の柔らかさを動的に変えられます．`examples/enable_torque_mit.py --kp 2 --kd 0.02`のようにKp / Kdを下げれば手で押し戻せる柔らかさまで落とせます．
- **5種の制御モードとゼロ点設定を単一クラスで統一**: `RobStrideMotor`に`send_motion_command` / `send_position_pp_command` / `send_velocity_command` / `send_current_command` / `send_position_csp_command` / `set_zero_position`を揃え，`ActuatorType`ごとの位置・速度・トルク・Kp / Kdの上限を内部テーブルで吸収しています．利用側は型違いを気にせず同じAPIで制御できます．
- **CAN 29-bit拡張フレームの分解**: 上位5 bitに`Comm Type`，続いてPattern / Error Code / Master ID / Motor IDを割り付けるRobStride独自フォーマットを`types.py`のビットフィールド定義に落とし込み，送受信時にencode / decodeします．仕様書では図解されない細部（ping的な使い方や`zero_sta`による0〜2π / -π〜π 切替）もC++実装と突き合わせて再現しました．
- **公式C++ ROS Bridgeをリファレンス実装として移植**: 仕様書だけでは曖昧になる部分（デフォルトID 0x7F・`zero_sta`モード・ゼロ点設定のタイミング・エラーコードの意味付け）を[RobStride/robstride_actuator_bridge](https://github.com/RobStride/robstride_actuator_bridge)に当ててPythonへ移植し，移植元と挙動を揃えました．
- **サンプル＝CLIツール化**: `scan_motors.py --start 0x7F --end 0x7F`でping，`set_motor_id.py --current-id 127 --new-id 1 --save`でID変更，`move_to_zero_mit_plot.py`で指令値と実測値をリアルタイムプロットします．ライブラリのショーケース兼セットアップユーティリティとして機能します．
- **`uv`によるモダンな依存管理**: `uv sync` → `uv run`で仮想環境を意識せず即実行できます．`pyproject.toml` + `uv.lock`による再現性と，`ruff` / `mypy`等の開発ツールの一括管理を両立しています．

![移植元のC++ 実装におけるMotorControlSample，RobStrideMotor，ActuatorTypeの関係図](/b-sky-lab/images/portfolio/robstride-python/02_class_diagram.webp)

![RobStride独自プロトコルにおけるCAN 29-bit拡張フレームのフィールド割付](/b-sky-lab/images/portfolio/robstride-python/04_can_protocol.webp)

## 実機デモ

1本目がRS02でのゼロ点復帰，2本目がEduLite 05での正弦波振動のデモです．

RS02のゼロ点復帰デモ：現在位置をゼロ点に設定 → 指で軸をぐりぐり回す → 指を離すと設定したゼロ点まで戻る，という動作を運控モードで実演しています．

<blockquote class="twitter-tweet"><p lang="ja" dir="ltr">RobStride RS02のPython向けライブラリとUbuntuでぐるぐるするサンプル、置いておきますね。流行りのuvで依存解消できて便利に仕上げました！！（おしごとで使って覚えた<a href="https://twitter.com/hashtag/RobStride?src=hash&amp;ref_src=twsrc%5Etfw">#RobStride</a> <a href="https://t.co/BgWFQBOKPs">https://t.co/BgWFQBOKPs</a> <a href="https://t.co/FO8dCXBvOf">pic.twitter.com/FO8dCXBvOf</a></p>&mdash; 孔明@B-SKY Lab (@eternalfriend17) <a href="https://twitter.com/eternalfriend17/status/1986799558635212810?ref_src=twsrc%5Etfw">November 7, 2025</a></blockquote>

RobStride EduLite 05の正弦波振動デモ：運控モードで正弦波指令を送り続けると「ﾌﾞﾝﾌﾞﾝﾌﾞﾝﾌﾞﾝ…ﾋﾞﾀｯ…」と振動してぴたっと止まる挙動が出せます．運控モードの応答性を示すカットとしてわかりやすいため掲載しています．

<blockquote class="twitter-tweet"><p lang="ja" dir="ltr">ﾌﾞﾝﾌﾞﾝﾌﾞﾝﾌﾞﾝ…ﾋﾞﾀｯ…<br><br>RobStride EduLite 05、良い動き<a href="https://twitter.com/hashtag/RobStride?src=hash&amp;ref_src=twsrc%5Etfw">#RobStride</a> <a href="https://twitter.com/RobStride_com?ref_src=twsrc%5Etfw">@RobStride_com</a><br><br>（vive coding便利ですね、そのうち弊社アドカレあたりで書こうと思います） <a href="https://t.co/0I6JtyXWqN">pic.twitter.com/0I6JtyXWqN</a></p>&mdash; 孔明@B-SKY Lab (@eternalfriend17) <a href="https://twitter.com/eternalfriend17/status/1994401814104695286?ref_src=twsrc%5Etfw">November 28, 2025</a></blockquote>

QDD / BLDC / CANの用語解説やハードウェア選定の理由，SocketCANセットアップ手順などの背景解説はQiita側 [『流行りのQDD BLDCをUbuntuからCAN通信で回したい！』](https://qiita.com/B-SKY-Lab/items/efc4848be1a10e475bfc)にまとめています．そちらも併せてご覧ください．

## 開発の経緯

- 2025-10-15: リポジトリを作成し，初版をコミットしました．当初はRobStride仕様書ベースで一から実装しました．
- 2025-10-22: `examples/` 整備・matplotlib連携・ログ追加・制御ループ改善を集中的に行いました．
- 2025-11-07: RS02でゼロ点復帰デモをXに投稿しました（本文の1本目のツイート）．
- 2025-11-28: RS05で正弦波振動デモをXに投稿しました（本文の2本目のツイート）．
- 2025-12-01: 公式ROS Bridge（C++）をリファレンス実装に据え，`robstride_motor/motor.py`の中核を差し替えました．
- 2025-12-09: Qiita（ACCESS Advent Calendar 2025 9日目）で [『流行りのQDD BLDCをUbuntuからCAN通信で回したい！』](https://qiita.com/B-SKY-Lab/items/efc4848be1a10e475bfc)を公開しました．
- 2025-12-25: ユーティリティスクリプトを追加しました．モータIDの引数を16進数と10進数の両方で指定できるように修正しました．

## 参考

- RobStride[『robstride_actuator_bridge』（公式ROS Bridge，C++）](https://github.com/RobStride/robstride_actuator_bridge) — 本ライブラリが参照した実装です．
- B-SKY Lab[『流行りのQDD BLDCをUbuntuからCAN通信で回したい！』（Qiita，ACCESS Advent Calendar 2025）](https://qiita.com/B-SKY-Lab/items/efc4848be1a10e475bfc) — 用語解説・ハードウェア選定・実機デモを含む解説記事です．
- DSD TECH[『SH-C30G USB-CANアダプタ』（Amazon）](https://amzn.asia/d/4n2BXfD) — 検証に使用したCANable互換アダプタです．
