---
title: "RobStride QDD BLDC 用 Python 制御ライブラリ robstride-python"
titleEn: "robstride-python"
description: "RobStride 社の QDD BLDC モータを Ubuntu + SocketCAN から Python で制御するためのライブラリ．運控（運動制御・MIT 方式）／PP／速度／電流／CSP の 5 種の制御モードとゼロ点設定に対応し，MIT ライセンスで公開．"
descriptionEn: "A Python library for driving RobStride QDD BLDC motors from Ubuntu via SocketCAN. Supports six control modes including MIT-style joint control (Mode 0) and profile position, released under MIT."
highlights:
  対応OS: "Ubuntu 24.04"
  実行環境: "Python 3.11 以上"
  通信: "SocketCAN"
  ビットレート: "1 Mbps"
category: software
card:
  title: "robstride-python"
  description: "Ubuntu から RobStride モーターを制御する Python ライブラリです．5種類の制御モードに対応しています．"
thumbnail: /b-sky-lab/images/portfolio/robstride-python/cover.jpg
date: 2025-12-09
tags: [Python, RobStride, BLDC, QDD, CAN, SocketCAN]
links:
  - label: "GitHub（本リポジトリ）"
    url: "https://github.com/kim-xps12/robstride-python"
  - label: "Qiita 記事（ACCESS Advent Calendar 2025 9 日目）"
    url: "https://qiita.com/B-SKY-Lab/items/efc4848be1a10e475bfc"
  - label: "公式リファレンス実装（RobStride ROS Bridge）"
    url: "https://github.com/RobStride/robstride_actuator_bridge"
order: 2
---

## 概要

RobStride 社の QDD（Quasi Direct Drive）BLDC モータ RS02 系を，Ubuntu + SocketCAN 経由で Python から制御するための自作ライブラリです．公式の [RobStride ROS Bridge（C++）](https://github.com/RobStride/robstride_actuator_bridge) を参照しつつ Python へ移植し，`ROBSTRIDE_00` 〜 `ROBSTRIDE_06` の型違いを `ActuatorType` enum で吸収．運控（運動制御・MIT 方式）／位置 PP ／速度／電流／CSP の 5 種の制御指令と，ゼロ点設定・ID / Baudrate 変更・スキャン用のユーティリティを `examples/` に 10 本揃え，`uv sync` → `uv run examples/...` でそのまま試せる構成で MIT ライセンスのもと公開しています．

移植元の ROS 2 パッケージでは，制御ノードから SocketCAN を介してモータに指令を送ります．

![移植元の ROS 2 ノードから Linux カーネルの SocketCAN を経由してモータに至る構成図](/b-sky-lab/images/portfolio/robstride-python/01_architecture.webp)

## 推しポイント

- Ubuntu + Python + CAN だけで QDD モータが回る．ROS 不要
- 運控モード（MIT 方式）で毎周期 torque / position / velocity / Kp / Kd を送る柔関節制御に対応
- `uv` で依存解決．`uv sync` → `uv run examples/...` で即試せる
- `ROBSTRIDE_00` 〜 `_06` の型違いを `ActuatorType` enum で抽象化
- サンプルスクリプト 10 本＋ MIT ライセンス

## コンセプト

- **Python で手軽に扱いたい** — 公式は C++ ROS Bridge．ロボットプロトタイピングの現場では Python から手軽に制御したい．ROS をビルドせずに import 一発で使える導線を作る
- **ROS レスで動かす** — SocketCAN と `python-can` だけで済ませ，重い依存を入れない．Jetson やラップトップ単体でも動かせる
- **仕様書実装を諦めて移植へ切り替え** — 当初は RobStride 仕様書ベースで一から書いたが，実装の勘所（デフォルト ID 0x7F・29-bit 拡張フレームのビット配置・エラーハンドル）を揃える労力が重く，公式 C++ 実装を読み解いて Python へ移植する方針に途中で切り替えた
- **アドベントカレンダー記事としての公開** — ACCESS Advent Calendar 2025 の一記事として公開し，BLDC に興味を持つ人が辿れる場所に置く．解説は Qiita 側，コードはここに置くという役割分担にする

## 主要スペック

| 項目 | 内容 |
|---|---|
| 対応ホスト OS | Ubuntu 24.04（SocketCAN 前提．Linux 限定） |
| フレームワーク・ビルド環境 | Python 3.11 以上／`uv` パッケージマネージャ／`hatchling` ビルドバックエンド |
| 主要ライブラリ | `python-can >= 4.6.1`（SocketCAN バックエンド）／`matplotlib >= 3.10.7`（プロット系サンプル用） |
| 対応プロトコル | CAN 2.0B 拡張フレーム（29-bit ID），ビットレート 1 Mbps，RobStride 独自コマンドセット（Comm Type 0x00〜0x16） |
| 対応モータ | `ROBSTRIDE_00` 〜 `ROBSTRIDE_06`（`ActuatorType` enum で抽象化．実機検証は RS02 / RS05） |
| 必要ハードウェア | DSD TECH SH-C30G（CANable 互換 USB-CAN アダプタ）等．RobStride モータ本体＋モータ用電源 |
| UI 構成 | CLI サンプル 10 本（`examples/*.py`）＋ `RobStrideMotor` クラス API |
| ライセンス | MIT |
| リポジトリ状態 | 公開中．各制御コマンド・ゼロ点設定・ID 変更は動作確認済み．ファームウェアバージョン取得など一部 WIP |

## 技術的なポイント

- **運控モード（Mode 0，MIT 方式）**: 毎制御周期に torque / position / velocity / Kp / Kd の 5 パラメータをまとめて送信し，モータ側で弾性制御する方式．DYNAMIXEL の内部 PID 相当を毎ステップ書き換えながら位置指令を送っているイメージに近く，関節の柔らかさを動的に変えられる．`examples/enable_torque_mit.py --kp 2 --kd 0.02` のように Kp / Kd を下げれば手で押し戻せる柔らかさまで落とせる
- **5 種の制御モードとゼロ点設定を単一クラスで統一**: `RobStrideMotor` に `send_motion_command` / `send_position_pp_command` / `send_velocity_command` / `send_current_command` / `send_position_csp_command` / `set_zero_position` を揃え，`ActuatorType` ごとの位置・速度・トルク・Kp / Kd の上限を内部テーブルで吸収．利用側は型違いを気にせず同じ API で制御できる
- **CAN 29-bit 拡張フレームの分解**: 上位 5 bit に `Comm Type`，続いて Pattern / Error Code / Master ID / Motor ID を割り付ける RobStride 独自フォーマットを `types.py` のビットフィールド定義に落とし込み，送受信時に encode / decode する．仕様書では図解されない細部（ping 的な使い方や `zero_sta` による 0〜2π / -π〜π 切替）も C++ 実装を突き合わせて再現
- **公式 C++ ROS Bridge をリファレンス実装として移植**: 仕様書だけでは曖昧になる部分（デフォルト ID 0x7F・`zero_sta` モード・ゼロ点設定のタイミング・エラーコードの意味付け）を [RobStride/robstride_actuator_bridge](https://github.com/RobStride/robstride_actuator_bridge) に当てて Python へ移植し，移植元と挙動を揃えた
- **サンプル＝CLI ツール化**: `scan_motors.py --start 0x7F --end 0x7F` で ping，`set_motor_id.py --current-id 127 --new-id 1 --save` で ID 変更，`move_to_zero_mit_plot.py` で指令値と実測値をリアルタイムプロット．ライブラリのショーケース兼セットアップユーティリティとして機能する
- **`uv` によるモダンな依存管理**: `uv sync` → `uv run` で仮想環境を意識せず即実行．`pyproject.toml` + `uv.lock` による再現性と，`ruff` / `mypy` 等の開発ツールの一括管理を両立

![移植元の C++ 実装における MotorControlSample，RobStrideMotor，ActuatorType の関係図](/b-sky-lab/images/portfolio/robstride-python/02_class_diagram.webp)

![RobStride 独自プロトコルにおける CAN 29-bit 拡張フレームのフィールド割付](/b-sky-lab/images/portfolio/robstride-python/04_can_protocol.webp)

## 実機デモ

GitHub README には実機の動作映像が置けないため，Qiita 記事で引用した作者本人のツイートをここでも掲載します．1 本目が RS02 でのゼロ点復帰，2 本目が EduLite 05 での正弦波振動のデモです．

RS02 のゼロ点復帰デモ：現在位置をゼロ点に設定 → 指で軸をぐりぐり回す → 指を離すと設定したゼロ点まで戻る，という動作を運控モードで実演しています．

<blockquote class="twitter-tweet"><p lang="ja" dir="ltr">RobStride RS02のPython向けライブラリとUbuntuでぐるぐるするサンプル、置いておきますね。流行りのuvで依存解消できて便利に仕上げました！！（おしごとで使って覚えた<a href="https://twitter.com/hashtag/RobStride?src=hash&amp;ref_src=twsrc%5Etfw">#RobStride</a> <a href="https://t.co/BgWFQBOKPs">https://t.co/BgWFQBOKPs</a> <a href="https://t.co/FO8dCXBvOf">pic.twitter.com/FO8dCXBvOf</a></p>&mdash; 孔明@B-SKY Lab (@eternalfriend17) <a href="https://twitter.com/eternalfriend17/status/1986799558635212810?ref_src=twsrc%5Etfw">November 7, 2025</a></blockquote>

RobStride EduLite 05 の正弦波振動デモ：運控モードで正弦波指令を送り続けると「ﾌﾞﾝﾌﾞﾝﾌﾞﾝﾌﾞﾝ…ﾋﾞﾀｯ…」と振動してぴたっと止まる挙動が出せます．運控モードの応答性を示すカットとしてわかりやすいため掲載しています．

<blockquote class="twitter-tweet"><p lang="ja" dir="ltr">ﾌﾞﾝﾌﾞﾝﾌﾞﾝﾌﾞﾝ…ﾋﾞﾀｯ…<br><br>RobStride EduLite 05、良い動き<a href="https://twitter.com/hashtag/RobStride?src=hash&amp;ref_src=twsrc%5Etfw">#RobStride</a> <a href="https://twitter.com/RobStride_com?ref_src=twsrc%5Etfw">@RobStride_com</a><br><br>（vive coding便利ですね、そのうち弊社アドカレあたりで書こうと思います） <a href="https://t.co/0I6JtyXWqN">pic.twitter.com/0I6JtyXWqN</a></p>&mdash; 孔明@B-SKY Lab (@eternalfriend17) <a href="https://twitter.com/eternalfriend17/status/1994401814104695286?ref_src=twsrc%5Etfw">November 28, 2025</a></blockquote>

QDD / BLDC / CAN の用語解説やハードウェア選定の理由，SocketCAN セットアップ手順などの背景解説は Qiita 側 [『流行りのQDD BLDCをUbuntuからCAN通信で回したい！』](https://qiita.com/B-SKY-Lab/items/efc4848be1a10e475bfc) にまとめています．そちらも併せてご覧ください．

## 開発の経緯

- 2025-10-15: リポジトリ作成・初版コミット．当初は RobStride 仕様書ベースで一から実装
- 2025-10-22: `examples/` 整備・matplotlib 連携・ログ追加・制御ループ改善を集中的に実施
- 2025-11-07: RS02 でゼロ点復帰デモを X に投稿（本文の 1 本目のツイート）
- 2025-11-28: RS05 で正弦波振動デモを X に投稿（本文の 2 本目のツイート）
- 2025-12-01: 公式 ROS Bridge（C++）をリファレンス実装に据え，`robstride_motor/motor.py` の中核を差し替える大規模リファクタ
- 2025-12-09: Qiita（ACCESS Advent Calendar 2025 9 日目）で [『流行りのQDD BLDCをUbuntuからCAN通信で回したい！』](https://qiita.com/B-SKY-Lab/items/efc4848be1a10e475bfc) を公開
- 2025-12-25: ユーティリティスクリプト追加．モータ ID 引数の 16 進／10 進両対応を修正

## 参考

- RobStride [『robstride_actuator_bridge』（公式 ROS Bridge，C++）](https://github.com/RobStride/robstride_actuator_bridge) — 本ライブラリが参照した一次実装
- B-SKY Lab [『流行りのQDD BLDCをUbuntuからCAN通信で回したい！』（Qiita，ACCESS Advent Calendar 2025）](https://qiita.com/B-SKY-Lab/items/efc4848be1a10e475bfc) — 用語解説・ハードウェア選定・実機デモを含む解説記事（本ページの補足記事）
- DSD TECH [『SH-C30G USB-CAN アダプタ』（Amazon）](https://amzn.asia/d/4n2BXfD) — 検証に使用した CANable 互換アダプタ
