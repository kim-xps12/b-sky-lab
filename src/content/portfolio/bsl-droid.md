---
title: "二脚ロボット BSL-Droid [青舶/AOBA]"
titleEn: "Bipedal Robot BSL-Droid / AOBA"
description: "Disney Research の二脚キャラクタロボットを参考に，メカ・エレキ・制御をゼロから構築する完全オープンソースの二脚ロボット．両脚 BLDC QDD × 5 軸の高出力構成で「かわいさ」と本格的な運動性能を両立させる挑戦．"
descriptionEn: "An all-open-source bipedal robot inspired by Disney Research's bipedal character, built from scratch in mechanics, electronics, and control. Targets both kawaii presence and serious mobility with BLDC × 5 axes per leg in a QDD configuration."
highlights:
  関節: "両脚 10 軸"
  モーター: "RobStride RS02"
  計算機: "Jetson Orin Nano Super"
  駆動系電源: "DC 36 V"
category: robot
card:
  title: "二脚ロボット BSL-Droid"
  description: "片脚に5個のモーターを搭載した「青舶」です．機構から歩行制御まで自作しています．"
thumbnail: /b-sky-lab/images/portfolio/bsl-droid/cover.jpg
cover:
  src: /b-sky-lab/images/portfolio/bsl-droid/11_pose.jpg
  alt: "フローリングの上で台に支えられ，片足を上げた BSL-Droid"
date: 2025-10-04
tags: [Robot, Bipedal, BLDC, QDD, Jetson, Reinforcement Learning]
links:
  - label: "GitHub"
    url: "https://github.com/kim-xps12"
  - label: "強化学習の試行錯誤ドキュメント (bsl_droid_control)"
    url: "https://github.com/kim-xps12/bsl_droid_control/tree/main/doc/experiments"
  - label: "AI による開発半自動化の解説ドラフト"
    url: "https://github.com/kim-xps12/bsl_droid_control/blob/main/doc/article/art003_introduce_dev_with_ai/art003_introduce_dev_with_ai.md"
order: 3
---

## 概要

BSL-Droid（プロジェクト名 **青舶 / AOBA = All Open source Bipedal Automata**）は，Disney Research の二脚キャラクタロボット[1]を参考に，メカ・エレキ・制御すべてをフルスクラッチで構築する完全オープンソースの二脚ロボットです．片脚あたり BLDC QDD モータ × 5 軸，両脚で計 10 軸の高出力構成を核に据え，「かわいいロボットを最大限の技術力で作る」という一点を目的に掲げています．現物をこの目で見るためだけにディズニーランドへ 2 度通い，入手可能な部材で外観と構成を作り直しています．ハードウェアからソフトウェアまで一式を公開対象とするプロジェクトです．

![展示中の BSL-Droid を正面から見た様子](/b-sky-lab/images/portfolio/bsl-droid/12_front.jpg)
![頭部を取り外した BSL-Droid の胴体上部と配線](/b-sky-lab/images/portfolio/bsl-droid/13_chassis.jpg)

![BSL-Droid の全体 CAD モデル](/b-sky-lab/images/portfolio/bsl-droid/01_overview.webp)

## 歩行動画

<blockquote class="twitter-tweet" data-lang="ja" data-dnt="true">
  <a href="https://x.com/eternalfriend17/status/2040556624377729487">BSL-Droid の歩行テスト（@eternalfriend17）を X で見る</a>
</blockquote>

<blockquote class="twitter-tweet" data-lang="ja" data-dnt="true">
  <a href="https://x.com/beet_lex/status/2041113826360541468">秋葉原ロボットほこ天での歩行動画（@beet_lex）を X で見る</a>
</blockquote>

<blockquote class="twitter-tweet" data-lang="ja" data-dnt="true">
  <a href="https://x.com/skylark_mmm/status/2040677281862156305">秋葉原ロボットほこ天での歩行動画（@skylark_mmm）を X で見る</a>
</blockquote>

## 推しポイント

- **Disney Research の二脚キャラを個人がフルスクラッチ再現** — 現地取材を 2 度行い，CAD から制御までまるごと作り直す
- **両脚 BLDC QDD × 10 軸という「本気の運動性能」** — 低減速比のダイレクトドライブで応答の速い歩容を狙う
- **メカ・エレキ・ファーム・制御の全てを公開予定** — 再現可能な調達経路とともに段階的に OSS 化
- **「青舶 / AOBA」という命名まで作品の一部** — 船出・羅針盤の「舶」と芽吹きの「あお」を当て字で重ねた
- **強化学習の試行錯誤を Claude Code で半自動化** — 人間は目視評価と作業開始指示だけに専念する分業を採用

## コンセプト

- **かわいいロボットを本気の技術で作る** — 愛嬌のある外観と動きを，ごまかしのない工学で実装する
- **元論文と大枠を揃えた再現** — Disney Research の二脚キャラクタロボット[1]と機構・制御の枠組みを揃えつつ，自分たちが調達できる部材で作り直す
- **両脚 BLDC × 5 軸の QDD 構成** — ギヤ比を低く抑えたダイレクトドライブ系で，外乱に強く応答の速い歩容を狙う
- **全フルスクラッチ & 全 OSS 公開** — メカ CAD・エレキ・ファーム・制御コードを再現可能な調達経路とともに段階的に公開する
- **「青舶 / AOBA」の当て字** — 「舶」にフラッグシップ・船出・旅立ち・羅針盤の意を込め，「あおば」の音に芽吹きと新世代の力を重ねた

## 主要スペック（v1 / 2026-03 現在）

| 項目 | 内容 |
|---|---|
| 構成 | 両脚 BLDC QDD × 5 軸（計 10 軸） + 首部 BLDC + TPU 製首関節（多彩な感情表現） |
| アクチュエータ | RS02（RobStride 製 BLDC サーボ）．v0 は SteadyWin GIM6010-8 × 10 |
| 計算機 | NVIDIA Jetson Orin Nano Super |
| 駆動系電源 | DC 36V（工具用バッテリ，Makita BL4025） |
| 制御系電源 | Moman Power 50 Touch D-TAP 16.7V → DC-DC 昇圧 24V |
| 安全装置 | Schneider Electric Harmony ZBRRA（産業用グレード無線非常停止）+ OMRON G9EA-1B パワーリレー |
| フレーム・外装 | 3D プリント製 ABS-GF25 / PPS-CF（QIDI TECH）．大腿は板材で BLDC をサンド |
| 3D プリンタ | QIDI Q2 Combo（ヒートチャンバ付き） |
| 設計環境 | Autodesk Fusion（メカ） / ROS 2（制御系） |
| シミュレータ | Genesis + PPO（Isaac Lab 系による NVIDIA Omniverse 連携は今後予定） |

## 技術的なポイント

- **QDD サーボ選定の試行錯誤**: v0 は SteadyWin GIM6010-8 × 10 で走り出したが，データシート上「動作電圧 24V」とあるのに付属ドライバ側には「定格 60V」との記載があり，48V 印加で出力軸側のエンコーダが燃えたように見える事象に遭遇した．加えてロットごとにファームが違いゼロ点の挙動が変わる，設定ツールのダウンロードページが開けない，固定用ネジ穴が両面で揃っておらず一度ケースを緩めて再固定する必要がある，といった問題が連続したため v1 で RobStride RS02 へ切り替えた
- **USB-CAN 200Hz の鬼門**: Jetson 内蔵 CAN（mttcan）は外付けトランシーバが必須だが，絶縁型で適合する既製品が見つからず USB-CAN アダプタで妥協．USB 経由でジッタが大きくなるため送信と受信を別スレッドに分割しており，制御ループに収められる限界周波数を今後検証する予定．海外の先行事例（n=2）はいずれも mttcan 採用で，USB-CAN 系での解はまだ少ない
- **強化学習の半自動化**: Genesis 標準の犬型ロボサンプルが完成度が高すぎて「動く基準」がズレがちだったため，Claude Code で**シミュレータ上の定量分析 → 改善案考察 → レポート執筆 → 実装**までを自動化．人間は目視評価と作業開始の指示に専念する体制にし，試行錯誤のスループットを確保している

固定穴の位置を確認するため，GIM6010-8 にねじを通した様子です．

![GIM6010-8 の両側の固定穴にねじを通した状態](/b-sky-lab/images/portfolio/bsl-droid/10_qdd_issue.jpg)
![別の角度から見た固定ねじのずれ](/b-sky-lab/images/portfolio/bsl-droid/14_qdd_side.jpg)

- **とにかく安全第一のエレキ設計**: 駆動系（36V → RS02 × 10）と制御系（Jetson + ZBRRA）を電源分離し，制御系の電源が喪失したら駆動系パワーリレーが必ず開放されるフェイルセーフ構造にした．「遠隔」非常停止の無線部分は自作せず，Harmony ZBRRA の産業グレード既製品を採用した
- **3D プリント × 切削 + CFRP への差し替え可能な設計**: 大腿は BLDC を板材でサンドする構造にし，他は「樹脂マシマシ」の前提で PPS-CF / PPA-CF で印刷している．将来的に切削 + CFRP への置き換えを視野に入れて分割線を引いてある
- **再現可能な調達経路**: OSS 公開時に読者が同じ部品を手配できるよう，BLDC は Taobao の優良セラー経由，その他は国内大手通販で統一．安全部品はグレードを落とさない

![駆動系と制御系を分離する安全設計の全体ブロック（Harmony ZBRRA + OMRON パワーリレー）](/b-sky-lab/images/portfolio/bsl-droid/09_safety.webp)

## 開発の経緯

- 2025-07 **スタックチャンお誕生日会 2025 LT** — 「BDX ドロイドをフルスクラッチ再現」としてプロジェクトを告知
- 2025-09 **NT 東京 2025 出展** — 初期の機体構成と CAD を持ち込み
- 2025-10 **Maker Faire Tokyo 2025 出展** — 腰 + 左脚試作 + 全体 CAD で初本格展示
- 2026-03 **ロボット夜話** — プロジェクト名「青舶 / AOBA」を正式公開．v0（GIM6010-8）から v1（RS02）へのアクチュエータ切替，Genesis 上の PPO 予備実験，USB-CAN 200Hz 問題，強化学習の半自動化までを一気に共有
- 2026-04 時点 — v1 メカ設計中．歩容獲得の予備実験完了．ROS 2 システム全体構成 + 一部モジュール実装まで到達

**試作機 v0 と脚部の CAD モデル**

![試作 v0（GIM6010-8 採用版）の機体](/b-sky-lab/images/portfolio/bsl-droid/02_v0_prototype.jpg)
![大腿部の板材と各関節の配置が分かる脚部の CAD モデル](/b-sky-lab/images/portfolio/bsl-droid/03_leg_cad.webp)

**BLDC モータの位置制御試験**

![BLDC モータの MIT 方式位置制御動作確認](/b-sky-lab/images/portfolio/bsl-droid/04_bldc_test.jpg)

**3D プリント直後の部品と組み立てた脚部**

![QIDI Q2 Combo による ABS-GF25 の印刷完了直後](/b-sky-lab/images/portfolio/bsl-droid/05_print.jpg)
![腰 + 左脚ユニット試作の組立状態](/b-sky-lab/images/portfolio/bsl-droid/06_waist_leg.jpg)

**Genesis での歩行学習**

![Genesis による PPO 歩容獲得の予備実験](/b-sky-lab/images/portfolio/bsl-droid/07_genesis.jpg)

**ROS 2 のシステム構成**

![ROS 2 システム構成（一部モジュール実装済）](/b-sky-lab/images/portfolio/bsl-droid/08_ros2.webp)

## イベント出展履歴

- 2025-07-12 **スタックチャンお誕生日会 2025 LT** — 「BDX ドロイド再現」としてプロジェクト初公開
- 2025-09-06〜07 **NT 東京 2025** — BSL-Droid を最新作として展示
- 2025-10-04〜05 **Maker Faire Tokyo 2025** — BSL-Droid を初本格展示．併せて ｽﾈｰｸﾁｬﾝ・ﾀｲﾘﾝﾁｬﾝ・各種 M5Stack 用サーボ IF 基板の頒布も実施
- 2026-03-14 **ロボット夜話** — プロジェクト名「青舶 / AOBA」を正式公開し，v0→v1 切替・Genesis / PPO の予備実験・USB-CAN 200Hz 問題・強化学習の半自動化を講演

## 参考

- G. Grandia et al., 「Design and Control of a Bipedal Robotic Character」 Robotics: Science and Systems (RSS), 2024 — BSL-Droid の参考元論文[1]
- [Genesis](https://genesis-embodied-ai.github.io/) — 歩容獲得の PPO 予備実験に使用している物理シミュレータ
