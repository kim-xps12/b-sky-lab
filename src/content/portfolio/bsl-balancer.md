---
title: "対向二輪型倒立振子 BSL-Balancer [ﾀｲﾘﾝﾁｬﾝ]"
titleEn: "Two-Wheeled Inverted Pendulum BSL-Balancer"
description: "「安全×手軽×かわいい」を掲げ，制御工学を実機で学べる教材として作った対向二輪型倒立振子．M5Stack Core2 と DYNAMIXEL XL330，単4乾電池3本で動き，メカ・エレキ・制御一式を MIT ライセンスの Open Source Robot として公開．"
descriptionEn: "A two-wheeled inverted pendulum themed on \"Safe × Easy × Cute\", designed as hands-on teaching material for control engineering. Driven by M5Stack Core2, DYNAMIXEL XL330 and three AAA batteries, with full mechanics / electronics / firmware released under the MIT license as an Open Source Robot."
highlights:
  制御基板: "M5Stack Core2"
  サーボ: "DYNAMIXEL XL330"
  姿勢センサー: "MPU6886"
  電源: "単4乾電池 3 本"
category: robot
card:
  title: "倒立振子 BSL-Balancer"
  description: "単4電池3本で走る二輪ロボットです．実機でバランス制御を学べます．"
  image: /b-sky-lab/images/hero/bsl-balancer.jpg
thumbnail: /b-sky-lab/images/portfolio/bsl-balancer/cover.jpg
date: 2022-12-31
tags: [Robot, Inverted Pendulum, PID, DYNAMIXEL, M5Stack, OSR]
links:
  - label: "GitHub"
    url: "https://github.com/kim-xps12/bsl-balancer"
  - label: "Qiita 記事「対向二輪の倒立振子型ｽﾀｯｸﾁｬﾝ[ﾀｲﾘﾝﾁｬﾝ]を作った話」"
    url: "https://qiita.com/B-SKY-Lab/items/dd0fac56acc10b8f6887"
  - label: "関連作例（DYNAMIXEL IF 基板）"
    url: "/b-sky-lab/portfolio/dynamixel-servo-if-board.html"
order: 2
---

## 概要

BSL-Balancer（愛称 ﾀｲﾘﾝﾁｬﾝ）は，ししかわ氏（[@meganetaaan](https://github.com/meganetaaan)）のすーぱーかわいいオープンソースロボット [ｽﾀｯｸﾁｬﾝ](https://github.com/meganetaaan/stack-chan) の派生開発として制作した倒立振子です．
M5Stack Core2 と DYNAMIXEL XL330，単4乾電池x3本で動く対向二輪型の倒立振子に仕上げました．「制御が専門であるにもかかわらず自分で倒立振子を作ったことがなかった」という反省をきっかけに，**「制御工学を実機で手軽に学べる教材」** を目指してメカ・エレキ・制御・ソフトをフルスクラッチで開発しました．大輪の花を象ったｽﾀｯｸﾁｬﾝ風の顔（大輪の花 face）が特徴で，成果物一式を MIT ライセンスで公開し，Open Source Robot (OSR) を実践しています．開発の動機・コンセプト・制御方式・OSS 公開の意図は，ACCESS Advent Calendar 2024 寄稿の Qiita 記事「[対向二輪の倒立振子型ｽﾀｯｸﾁｬﾝ[ﾀｲﾘﾝﾁｬﾝ]を作った話](https://qiita.com/B-SKY-Lab/items/dd0fac56acc10b8f6887)」にもまとめているので，本ページと併せて参照いただくと理解が深まります．

![BSL-Balancer 機体全景](/b-sky-lab/images/portfolio/bsl-balancer/01_overview.jpg)

## 推しポイント

- **安全・安心な乾電池駆動** — LiPo 等を使わず単 4 乾電池 3 本で動き，教材として扱いやすい
- **M5Stack 画面でゲインを調整できる** — 普段は大輪の花 face，ボタン一つで PID ゲイン調整パネルに早変わり
- **フルスクラッチのメカ＋自作 IF 基板** — Fusion 360 でメカを，KiCad で DYNAMIXEL 通信基板を設計
- **MIT ライセンスで全部公開** — CAD・回路図・ファームウェアまとめて Open Source Robot として配布
- **コミュニティで「お迎え」が続く** — SNS で #ﾀｲﾘﾝﾁｬﾝ のお迎え報告や派生改造が相次いでいる

## コンセプト

- **安全 × 手軽 × かわいい** — この 3 点を常に設計の判断軸にする
- **制御だけに専念できる構成** — M5Stack と DYNAMIXEL という高品質で安定供給されている部品で組み，ハードウェア側の細かい調整は極力不要にする
- **M5Stack をフル活用したデザイン** — 普段はスタックチャン顔で親しみやすく，同時に制御パラメータの調整パネルとしても機能させる
- **Open Source Robot (OSR)** — メカも制御も OSS として公開し，集合知によるブラッシュアップとコミュニティへの貢献を目指す

## 主要スペック

| 項目 | 内容 |
|---|---|
| MPU | M5Stack Core2 |
| IMU | MPU6886（M5Stack Core2 内蔵） |
| アクチュエータ | DYNAMIXEL XL330-M077-T（対向二輪） |
| 電源 | DC 4.5V / 単 4 乾電池 3 本 |
| フレーム | 3D プリント製 / eSUN PLA+ |
| IF 基板 | DYNAMIXEL TTL UART Board v1.0（自作，別作例として[頒布中](/b-sky-lab/portfolio/dynamixel-servo-if-board.html)） |
| 制御 | PID 制御 + カルマンフィルタによる姿勢角推定 |
| RTOS | FreeRTOS（ESP-IDF）+ マルチコア分離 |
| メカ設計 | Autodesk Fusion 360 |
| エレキ設計 | KiCad |
| ライセンス | MIT（メカ CAD・回路図・ファームウェアすべて） |

## 技術的なポイント

- **Fusion 360 でメカをフルスクラッチ**: M5Stack / DYNAMIXEL / ホイール等の 3D モデルが公開されている既製品を除き，フレーム・電池ケース・ホイールハブ等をすべてフルスクラッチ．3D プリント前提で PLA+ で出力
- **KiCad で IF 基板を自作**: DYNAMIXEL の半二重 UART を M5Stack の GROVE 1 本で扱えるよう，指令送信とフィードバック（FB）受信を両立させた IF 基板を設計．MAX3485 をベースに独自回路で実装し，指令値と FB 値を 1 本のシリアルラインでやり取りする
- **M5Stack 画面を調整パネルに流用**: 通常はスタックチャン顔を表示し，ボタン操作でゲイン調整画面に切り替えることで，Ref / Kp / Ki / Kd を画面上でその場で調整できる．教材として「ゲインを触って挙動がどう変わるか」を即座に体感できる

![Fusion 360 によるメカ分解 CAD](/b-sky-lab/images/portfolio/bsl-balancer/02_mech_cad.webp)

![KiCad による IF 基板の回路図](/b-sky-lab/images/portfolio/bsl-balancer/03_pcb_schematic.webp)

- **PID 制御 + カルマンフィルタ**: 出力 y を「倒立振子胴体の現在角度」，目標値 r を「胴体を直立に保つ角度」として PID 制御を構成．角度推定は M5Stack Core2 内蔵 MPU6886 の加速度・ジャイロの計測値をカルマンフィルタで融合している
- **RTOS × マルチコアで制御周期を担保**: FreeRTOS の `vTaskDelayUntil` で一定周期の制御ループを実現し，画面描画タスク（uiLoopTask）と制御計算タスク（controlLoopTask）を `xTaskCreatePinnedToCore` で別コアに割り当て．GUI が制御周期を乱さない構造とした
- **DYNAMIXEL XL330 の選定理由**: UART ベースの独自プロトコルで角度・角速度指令，電流制限やトルク制御にも対応．約 4,000 円/個と比較的安価で小型軽量．一方で，トルクが低めである点とタッピングねじ締結前提の筐体構造はトレードオフとして許容した

![M5Stack 画面上のゲイン調整パネル](/b-sky-lab/images/portfolio/bsl-balancer/04_ui_gain_panel.jpg)

![FreeRTOS による制御ループのコード](/b-sky-lab/images/portfolio/bsl-balancer/05_rtos_code.webp)

## 開発の経緯

- **動機**: 制御が専門であるにもかかわらず倒立振子を作ったことがない，という反省からスタート．「制御工学を実機で手軽に学べる教材が欲しい」と言語化し，安全・安心な乾電池駆動という条件をまず固めた
- **部品選定**: 家にあった M5Stack Core2 と DYNAMIXEL XL330 を軸に，単 4 乾電池 3 本の電源構成で組めるサイズ感を優先
- **試作と検証**: Fusion 360 でメカをフルスクラッチ，KiCad で DYNAMIXEL TTL IF 基板を起こし，FreeRTOS × マルチコア構成で制御周期が担保できることを確認
- **オープンソース化**: メカ CAD・回路図・ファームウェア一式を MIT ライセンスで GitHub に公開．整備にあたっては 3D プリンタ依存の寸法差，組立手順書，部品リストの整備に想定以上の手間がかかったが，README とリポジトリ構造を段階的に改善して対応中

## イベント出展履歴

- **2024-07-14 スタックチャンお誕生日会 2024**（LT） — 開発記録と OSS 公開方針を発表（本ページの構成も同 LT スライドをベースにしている）
- **2024-09-07 NT 東京 2024** — 展示＆動作実演
- **2024-09-15 Maker Faire Tokyo 2024** — BSL-Snake と並列で展示
- **2024-12-23 ACCESS Advent Calendar 2024**（寄稿） — 「対向二輪の倒立振子型ｽﾀｯｸﾁｬﾝ[ﾀｲﾘﾝﾁｬﾝ]を作った話」を Qiita に公開．開発コンセプト・制御方式・OSS 公開の意図をまとめ，本ページの補足記事として位置づけ
- **2025-09-06 NT 東京 2025** — 展示＆動作実演と，ﾀｲﾘﾝﾁｬﾝ部品セットの頒布
- **2025-10-04 Maker Faire Tokyo 2025** — 展示＆動作実演に加え，ﾀｲﾘﾝﾁｬﾝ部品セットの頒布を実施

MIT ライセンスで公開後，コミュニティの皆さんから **「OSS としてお迎えしていただいた」** 報告を多数いただいています．下記はその一部の事例です．

<blockquote class="twitter-tweet" data-lang="ja" data-dnt="true">
  <a href="https://twitter.com/devemin/status/1779862737671327867">@devemin さんによる BSL-Balancer お迎え報告</a>
</blockquote>

<blockquote class="twitter-tweet" data-lang="ja" data-dnt="true">
  <a href="https://twitter.com/Ninagawa123/status/1781934115660689668">@Ninagawa123 さんによる BSL-Balancer お迎え報告</a>
</blockquote>

<blockquote class="twitter-tweet" data-lang="ja" data-dnt="true">
  <a href="https://twitter.com/necobut/status/1954914009469309121">@necobut さんによる BSL-Balancer お迎え報告</a>
</blockquote>

## 参考

- [こんとろラボ「PID制御とは？仕組みと動作イメージを分かりやすく解説！」](https://controlabo.com/pid-control-introduction/) — PID の基礎解説として参照
- [FreeRTOS `vTaskDelayUntil()` 公式ドキュメント](https://www.freertos.org/Documentation/02-Kernel/04-API-references/02-Task-control/02-vTaskDelayUntil) — 一定周期ループの実装根拠
- [Stack-Chan（@meganetaaan）](https://github.com/meganetaaan/stack-chan) — すーぱーかわいいオープンソースロボット[ｽﾀｯｸﾁｬﾝ]のリポジトリ
