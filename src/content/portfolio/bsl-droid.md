---
title: "二脚ロボットBSL-Droid[青舶/AOBA]"
titleEn: "Bipedal Robot BSL-Droid / AOBA"
description: "Disney Researchの二脚キャラクタロボットを参考に，メカ・エレキ・制御をゼロから構築する完全オープンソースの二脚ロボットです．片脚に5軸ずつBLDC QDDを搭載し，「かわいさ」と運動性能の両立を目指しています．"
descriptionEn: "An all-open-source bipedal robot inspired by Disney Research's bipedal character, built from scratch in mechanics, electronics, and control. Targets both kawaii presence and serious mobility with BLDC × 5 axes per leg in a QDD configuration."
highlights:
  関節: "両脚10軸"
  モーター: "RobStride RS02"
  計算機: "Jetson Orin Nano Super"
  駆動系電源: "DC 36 V"
category: robot
card:
  title: "二脚ロボットBSL-Droid"
  description: "片脚に5個のモーターを搭載した「青舶」です．機構から歩行制御まで自作しています．"
thumbnail: /b-sky-lab/images/portfolio/bsl-droid/cover.jpg
cover:
  src: /b-sky-lab/images/portfolio/bsl-droid/11_pose.jpg
  alt: "フローリングの上で台に支えられ，片足を上げたBSL-Droid"
date: 2025-10-04
tags: [Robot, Bipedal, BLDC, QDD, Jetson, Reinforcement Learning]
links:
  - label: "GitHub"
    url: "https://github.com/kim-xps12"
  - label: "強化学習の試行錯誤ドキュメント (bsl_droid_control)"
    url: "https://github.com/kim-xps12/bsl_droid_control/tree/main/doc/experiments"
  - label: "AIによる開発半自動化の解説ドラフト"
    url: "https://github.com/kim-xps12/bsl_droid_control/blob/main/doc/article/art003_introduce_dev_with_ai/art003_introduce_dev_with_ai.md"
order: 3
---

## 概要

BSL-Droid（プロジェクト名 **青舶 / AOBA = All Open source Bipedal Automata**）は，Disney Researchの二脚キャラクタロボット[1]を参考に，メカ・エレキ・制御すべてをフルスクラッチで構築する完全オープンソースの二脚ロボットです．片脚あたりBLDC QDDモータ × 5軸，両脚で計10軸の高出力構成を核に据え，「かわいいロボットを最大限の技術力で作る」を目的に掲げています．現物をこの目で見るためだけにディズニーランドへ2度通いました．ハードウェアからソフトウェアまで一式を公開対象とするプロジェクトです．

![展示中のBSL-Droidを正面から見た様子](/b-sky-lab/images/portfolio/bsl-droid/12_front.jpg)
![頭部を取り外したBSL-Droidの胴体上部と配線](/b-sky-lab/images/portfolio/bsl-droid/13_chassis.jpg)

![BSL-Droidの全体CADモデル](/b-sky-lab/images/portfolio/bsl-droid/01_overview.webp)

## 歩行動画

<blockquote class="twitter-tweet" data-lang="ja" data-dnt="true">
  <a href="https://x.com/eternalfriend17/status/2040556624377729487">BSL-Droidの歩行テスト（@eternalfriend17）をXで見る</a>
</blockquote>

<blockquote class="twitter-tweet" data-lang="ja" data-dnt="true">
  <a href="https://x.com/beet_lex/status/2041113826360541468">秋葉原ロボットほこ天での歩行動画（@beet_lex）をXで見る</a>
</blockquote>

<blockquote class="twitter-tweet" data-lang="ja" data-dnt="true">
  <a href="https://x.com/skylark_mmm/status/2040677281862156305">秋葉原ロボットほこ天での歩行動画（@skylark_mmm）をXで見る</a>
</blockquote>

## 推しポイント

- **Disney Researchの二脚キャラを個人でフルスクラッチ再現** — 現地取材を2度行い，CADから制御までまるごと作りました．
- **両脚BLDC QDD × 10軸という「本気の運動性能」** — 低減速比のダイレクトドライブで応答の速い歩容を狙います．
- **メカ・エレキ・ファーム・制御の全てを公開予定** — 再現可能な調達経路とともに段階的に公開します．
- **「青舶 / AOBA」という命名まで作品の一部** — 船出・羅針盤の「舶」と芽吹きの「あお」を当て字で重ねました．
- **強化学習の試行錯誤をClaude Codeで半自動化** — 人間は目視評価と作業開始指示だけに専念する分業を採用しています．

## コンセプト

- **かわいいロボットを本気の技術で作る** — 愛嬌のある外観と動きを，ごまかしのない工学で実装します．
- **元論文と大枠を揃えた再現** — Disney Researchの二脚キャラクタロボット[1]と機構・制御の枠組みを揃えつつ，自分たちが調達できる部材で作り直します．
- **両脚BLDC × 5軸のQDD構成** — ギヤ比を低く抑えたダイレクトドライブ系で，外乱に強く応答の速い歩容を狙います．
- **全フルスクラッチ & 全OSS公開** — メカCAD・エレキ・ファーム・制御コードを再現可能な調達経路とともに段階的に公開します．
- **「青舶 / AOBA」の当て字** — 「舶」にフラッグシップ・船出・旅立ち・羅針盤の意を込め，「あおば」の音に芽吹きと新世代の力を重ねました．

## 主要スペック（v1 / 2026-03現在）

| 項目 | 内容 |
|---|---|
| 構成 | 両脚BLDC QDD × 5軸（計10軸） + 首部BLDC + TPU製首関節（多彩な感情表現） |
| アクチュエータ | RS02（RobStride製BLDCサーボ）．v0ではSteadyWin GIM6010-8を10個使用しました． |
| 計算機 | NVIDIA Jetson Orin Nano Super |
| 駆動系電源 | DC 36V（工具用バッテリ，Makita BL4025） |
| 制御系電源 | Moman Power 50 Touch D-TAP 16.7V → DC-DC昇圧24V |
| 安全装置 | Schneider Electric Harmony ZBRRA（産業用グレード無線非常停止）+ OMRON G9EA-1Bパワーリレー |
| フレーム・外装 | 3Dプリント製ABS-GF25 / PPS-CF（QIDI TECH）．大腿部では板材でBLDCを挟んでいます． |
| 3Dプリンタ | QIDI Q2 Combo（ヒートチャンバ付き） |
| 設計環境 | Autodesk Fusion（メカ） / ROS 2（制御系） |
| シミュレータ | Genesis + PPO（Isaac Lab系によるNVIDIA Omniverse連携は今後予定） |

## 技術的なポイント

- **QDDサーボ選定の試行錯誤**: v0はSteadyWin GIM6010-8 × 10で開発を始めましたが，データシート上「動作電圧24V」とあるのに付属ドライバ側には「定格60V」との記載があり，48V印加で出力軸側のエンコーダが燃えたように見える事象に遭遇しました．加えてロットごとにファームが違いゼロ点の挙動が変わる，設定ツールのダウンロードページが開けない，固定用ネジ穴が両面で揃っておらず一度ケースを緩めて再固定する必要がある，といった問題が連続したためv1でRobStride RS02へ切り替えました．
- **USB-CAN 200Hzの鬼門**: Jetson内蔵CAN（mttcan）は外付けトランシーバが必要ですが，絶縁型で適合する既製品が見つからずUSB-CANアダプタを使いました．USB経由でジッタが大きくなるため送信と受信を別スレッドに分割しており，制御ループに収められる限界周波数を今後検証する予定です．海外の先行事例（n=2）はいずれもmttcan採用で，USB-CANを使った事例はまだ多くありません．
- **強化学習の半自動化**: Genesis標準の犬型ロボサンプルが完成度が高すぎて難易度の感覚がズレていました．省人化のためClaude Codeで**シミュレータ上の定量分析 → 改善案考察 → レポート執筆 → 実装**までを自動化しました．人間は目視評価と作業開始の指示に専念する体制にし，試行錯誤のスループットを確保しています．

固定穴の位置を確認するため，GIM6010-8にねじを通した様子です．

![GIM6010-8の両側の固定穴にねじを通した状態](/b-sky-lab/images/portfolio/bsl-droid/10_qdd_issue.jpg)
![別の角度から見た固定ねじのずれ](/b-sky-lab/images/portfolio/bsl-droid/14_qdd_side.jpg)

- **とにかく安全第一のエレキ設計**: 駆動系（36V → RS02 × 10）と制御系（Jetson + ZBRRA）を電源分離し，制御系の電源が喪失したら駆動系パワーリレーが必ず開放されるフェイルセーフ構造にしました．「遠隔」非常停止の無線部分は自作せず，Harmony ZBRRAの産業グレード既製品を採用しました．
- **3Dプリント × 切削 + CFRPへの差し替え可能な設計**: 大腿はBLDCを板材でサンドする構造にし，他は「樹脂マシマシ」の前提でPPS-CF / PPA-CFで印刷しています．将来的に切削 + CFRPへの置き換えを視野に入れて分割線を引いてあります．
- **再現可能な調達経路**: OSS公開時に読者が同じ部品を手配できるよう，BLDCはTaobaoの優良セラー経由，その他は国内の大手通販サイトから調達しています．

![駆動系と制御系を分離する安全設計の全体ブロック（Harmony ZBRRA + OMRONパワーリレー）](/b-sky-lab/images/portfolio/bsl-droid/09_safety.webp)

## 開発の経緯

- 2025-07**スタックチャンお誕生日会2025 LT** — 「BDXドロイドをフルスクラッチ再現」としてプロジェクトを告知しました．
- 2025-09 **NT東京2025出展** — 初期の機体構成とCADを持ち込みました．
- 2025-10 **Maker Faire Tokyo 2025出展** — 腰 + 左脚試作 + 全体CADで初めて本格的に展示しました．
- 2026-03**ロボット夜話** — プロジェクト名「青舶 / AOBA」を正式公開しました．v0（GIM6010-8）からv1（RS02）へのアクチュエータ切替，Genesis上のPPO予備実験，USB-CAN 200Hz問題，強化学習の半自動化までを一気に共有しました．
- 2026-04時点 — v1の機構を設計中です．歩容獲得の予備実験を終え，ROS 2システムの全体構成を決めて一部のモジュールを実装しました．

**試作機v0と脚部のCADモデル**

![試作v0（GIM6010-8採用版）の機体](/b-sky-lab/images/portfolio/bsl-droid/02_v0_prototype.jpg)
![大腿部の板材と各関節の配置が分かる脚部のCADモデル](/b-sky-lab/images/portfolio/bsl-droid/03_leg_cad.webp)

**BLDCモータの位置制御試験**

![BLDCモータのMIT方式位置制御動作確認](/b-sky-lab/images/portfolio/bsl-droid/04_bldc_test.jpg)

**3Dプリント直後の部品と組み立てた脚部**

![QIDI Q2 ComboによるABS-GF25の印刷完了直後](/b-sky-lab/images/portfolio/bsl-droid/05_print.jpg)
![腰 + 左脚ユニット試作の組立状態](/b-sky-lab/images/portfolio/bsl-droid/06_waist_leg.jpg)

**Genesisでの歩行学習**

![GenesisによるPPO歩容獲得の予備実験](/b-sky-lab/images/portfolio/bsl-droid/07_genesis.jpg)

**ROS 2のシステム構成**

![ROS 2システム構成（一部モジュール実装済）](/b-sky-lab/images/portfolio/bsl-droid/08_ros2.webp)

## イベント出展履歴

- 2025-07-12**スタックチャンお誕生日会2025 LT** — 「BDXドロイド再現」としてプロジェクトを初めて公開しました．
- 2025-09-06〜07 **NT東京2025** — BSL-Droidを最新作として展示しました．
- 2025-10-04〜05 **Maker Faire Tokyo 2025** — BSL-Droidを初めて本格的に展示しました．併せて ｽﾈｰｸﾁｬﾝ・ﾀｲﾘﾝﾁｬﾝ・各種M5Stack用サーボIF基板の頒布も実施しました．
- 2026-03-14**ロボット夜話** — プロジェクト名「青舶 / AOBA」を正式公開し，v0→v1切替・Genesis / PPOの予備実験・USB-CAN 200Hz問題・強化学習の半自動化について講演しました．

## 参考

- G. Grandia et al., 「Design and Control of a Bipedal Robotic Character」Robotics: Science and Systems (RSS), 2024 — BSL-Droidの参考文献[1]です．
- [Genesis](https://genesis-embodied-ai.github.io/) — 歩容獲得のPPO予備実験に使用している物理シミュレータです．
