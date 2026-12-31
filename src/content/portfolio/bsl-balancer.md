---
title: "対向二輪型倒立振子BSL-Balancer[ﾀｲﾘﾝﾁｬﾝ]"
titleEn: "Two-Wheeled Inverted Pendulum BSL-Balancer"
description: "「安全×手軽×かわいい」を掲げ，制御工学を実機で学べる教材として作った対向二輪型倒立振子です．M5Stack Core2とDYNAMIXEL XL330，単4乾電池3本で動き，メカ・エレキ・制御一式をMITライセンスのOpen Source Robotとして公開しています．"
descriptionEn: "A two-wheeled inverted pendulum themed on \"Safe × Easy × Cute\", designed as hands-on teaching material for control engineering. Driven by M5Stack Core2, DYNAMIXEL XL330 and three AAA batteries, with full mechanics / electronics / firmware released under the MIT license as an Open Source Robot."
highlights:
  制御基板: "M5Stack Core2"
  サーボ: "DYNAMIXEL XL330"
  姿勢センサー: "MPU6886"
  電源: "単4乾電池3本"
category: robot
card:
  title: "倒立振子BSL-Balancer"
  description: "単4電池3本で走る二輪ロボットです．実機でバランス制御を学べます．"
  image: /b-sky-lab/images/hero/bsl-balancer.jpg
thumbnail: /b-sky-lab/images/portfolio/bsl-balancer/cover.jpg
date: 2022-12-31
tags: [Robot, Inverted Pendulum, PID, DYNAMIXEL, M5Stack, OSR]
links:
  - label: "GitHub"
    url: "https://github.com/kim-xps12/bsl-balancer"
  - label: "Qiita記事「対向二輪の倒立振子型ｽﾀｯｸﾁｬﾝ[ﾀｲﾘﾝﾁｬﾝ]を作った話」"
    url: "https://qiita.com/B-SKY-Lab/items/dd0fac56acc10b8f6887"
  - label: "関連作例（DYNAMIXEL IF基板）"
    url: "/b-sky-lab/portfolio/dynamixel-servo-if-board.html"
order: 2
---

## 概要

BSL-Balancer（愛称 ﾀｲﾘﾝﾁｬﾝ）は，ししかわ氏（[@meganetaaan](https://github.com/meganetaaan)）のすーぱーかわいいオープンソースロボット [ｽﾀｯｸﾁｬﾝ](https://github.com/meganetaaan/stack-chan)の派生開発として制作した倒立振子です．
M5Stack Core2とDYNAMIXEL XL330，単4乾電池x3本で動く対向二輪型の倒立振子に仕上げました．
「制御工学が専門なのに自分で倒立振子を作ったことがなかった」のをきっかけに，**「制御工学を実機で手軽に学べる教材」** を目指してメカ・エレキ・制御・ソフトをフルスクラッチで開発しました．
すーぱーかわいいｽﾀｯｸﾁｬﾝ顔に大輪の花を象った髪飾り(?)をつけたデザインが特徴で，成果物一式をMITライセンスで公開し，Open Source Robot (OSR)を実践しています．開発の動機・コンセプト・制御方式・OSS公開の意図は，ACCESS Advent Calendar 2024寄稿のQiita記事「[対向二輪の倒立振子型ｽﾀｯｸﾁｬﾝ[ﾀｲﾘﾝﾁｬﾝ]を作った話](https://qiita.com/B-SKY-Lab/items/dd0fac56acc10b8f6887)」にもまとめているので，宜しければ併せてご覧ください！

![BSL-Balancer機体全景](/b-sky-lab/images/portfolio/bsl-balancer/01_overview.jpg)

## 推しポイント

- **安全・安心な乾電池駆動** — LiPo等を使わず単4乾電池x3本で動き，教材として扱いやすい設計です．
- **M5Stack画面でゲインを調整できる** — 普段はかわいい顔，ボタン操作でPIDゲイン調整パネルを呼び出せます．
- **フルスクラッチのメカ＋自作IF基板** — Fusion360でメカを，KiCadでDYNAMIXELIF基板を設計しました．
- **MITライセンスで全部公開** — CAD・回路図・ファームウェアまとめてOpen Source Robotとして公開中です．
- **コミュニティで「お迎え」が続く** — Twitterで`#ﾀｲﾘﾝﾁｬﾝ`のお迎え報告や派生改造を投稿していただきました．

## コンセプト

- **安全 × 手軽 × かわいい** — この3点を常に設計の判断軸にしました．
- **制御だけに専念できる構成** — M5StackとDYNAMIXELという高品質で安定供給されている部品で組み，ハードウェア側の細かい調整は極力不要にします．
- **M5Stackをフル活用したデザイン** — 普段はスタックチャン顔で親しみやすく，同時に制御パラメータの調整パネルとしても機能させます．
- **Open Source Robot (OSR)** — メカも制御もOSSとして公開し，集合知によるブラッシュアップとコミュニティへの貢献を目指します．

## 主要スペック

| 項目 | 内容 |
|---|---|
| MPU | M5Stack Core2 |
| IMU | MPU6886（M5Stack Core2内蔵） |
| アクチュエータ | DYNAMIXEL XL330-M077-T（対向二輪） |
| 電源 | DC 4.5V / 単4乾電池3本 |
| フレーム | 3Dプリント製 / eSUN PLA+ |
| IF基板 | DYNAMIXEL TTL UART Board v1.0（自作，別作例として[頒布中](/b-sky-lab/portfolio/dynamixel-servo-if-board.html)） |
| 制御 | PID制御 + カルマンフィルタによる姿勢角推定 |
| RTOS | FreeRTOS（ESP-IDF）+ マルチコア分離 |
| メカ設計 | Autodesk Fusion 360 |
| エレキ設計 | KiCad |
| ライセンス | MIT（メカCAD・回路図・ファームウェアすべて） |

## 技術的なポイント

- **Fusion 360でメカをフルスクラッチ**: M5Stack / DYNAMIXEL / ホイール等の3Dモデルが公開されている既製品を除き，フレーム・電池ケース・ホイールハブ等をすべて自分で設計しました．PLA+を使い，3Dプリンタで出力しました．
- **KiCadでIF基板を自作**: DYNAMIXELの半二重UARTをM5StackのGROVE 1本で扱えるよう，指令送信とフィードバック（FB）受信を両立させたIF基板を設計しました．MAX3485をベースに独自回路で実装し，指令値とFB値を1本のシリアルラインでやり取りします．
- **M5Stack画面を調整パネルに流用**: 通常はスタックチャン顔を表示し，ボタン操作でゲイン調整画面に切り替えることで，Ref / Kp / Ki / Kdを画面上でその場で調整できます．教材として「ゲインを触って挙動がどう変わるか」を即座に体感できます．

![Fusion 360によるメカ分解CAD](/b-sky-lab/images/portfolio/bsl-balancer/02_mech_cad.webp)

![KiCadによるIF基板の回路図](/b-sky-lab/images/portfolio/bsl-balancer/03_pcb_schematic.webp)

- **PID制御 + カルマンフィルタ**: 出力yを「倒立振子胴体の現在角度」，目標値rを「胴体を直立に保つ角度」としてPID制御を構成しました．角度推定はM5Stack Core2内蔵MPU6886の加速度・ジャイロの計測値をカルマンフィルタで融合しています．
- **RTOS × マルチコアで制御周期を担保**: FreeRTOSの`vTaskDelayUntil`で一定周期の制御ループを実現し，画面描画タスク（uiLoopTask）と制御計算タスク（controlLoopTask）を`xTaskCreatePinnedToCore`で別コアに割り当てました．GUIが制御周期を乱さない構造としました．
- **DYNAMIXEL XL330の選定理由**: UARTベースの独自プロトコルで角度・角速度指令，電流制限やトルク制御にも対応しています．約4,000円/個と比較的安価で，小型かつ軽量です．一方で，トルクが低めである点とタッピングねじ締結前提の筐体構造はトレードオフとして許容しました．

![M5Stack画面上のゲイン調整パネル](/b-sky-lab/images/portfolio/bsl-balancer/04_ui_gain_panel.jpg)

![FreeRTOSによる制御ループのコード](/b-sky-lab/images/portfolio/bsl-balancer/05_rtos_code.webp)

## 開発の経緯

- **動機**: 制御が専門なのに倒立振子を作ったことがない，という気づきから始めました．「制御工学を実機で手軽に学べる教材が欲しい」をコンセプトに据えて，安全・安心な乾電池駆動という条件をまず固めました．
- **部品選定**: 家にあったM5Stack Core2とDYNAMIXEL XL330を軸に，単4乾電池3本の電源構成で組めるサイズ感を優先しました．
- **試作と検証**: Fusion 360でメカをフルスクラッチ，KiCadでDYNAMIXEL TTL IF基板を起こし，FreeRTOS × マルチコア構成で制御周期が担保できることを確認しました．
- **オープンソース化**: メカCAD・回路図・ファームウェア一式をMITライセンスでGitHubに公開しました．整備にあたっては3Dプリンタ依存の寸法差，組立手順書，部品リストの整備に想定以上の手間がかかりましたが，READMEとリポジトリ構造を段階的に改善して対応しています．

## イベント出展履歴

- **2024-07-14スタックチャンお誕生日会2024**（LT） — 開発記録とOSS公開方針を発表しました．本ページもそのときのスライドを基に構成しています．
- **2024-09-07 NT東京2024** — 機体を展示し，動作を実演しました．
- **2024-09-15 Maker Faire Tokyo 2024** — BSL-Snakeと並列で展示しました．
- **2024-12-23 ACCESS Advent Calendar 2024**（寄稿） — 「対向二輪の倒立振子型ｽﾀｯｸﾁｬﾝ[ﾀｲﾘﾝﾁｬﾝ]を作った話」をQiitaに公開しました．開発コンセプト・制御方式・OSS公開の意図をまとめ，本ページの補足記事としています．
- **2025-09-06 NT東京2025** — 展示＆動作実演に加え，ﾀｲﾘﾝﾁｬﾝの部品セットを頒布しました．
- **2025-10-04 Maker Faire Tokyo 2025** — 展示＆動作実演に加え，ﾀｲﾘﾝﾁｬﾝ部品セットの頒布を実施しました．

MITライセンスで公開後，コミュニティの皆さんから **「OSSとしてお迎えしていただいた」** 報告を多数いただいています．下記はその一部の事例です．

<blockquote class="twitter-tweet" data-lang="ja" data-dnt="true">
  <a href="https://twitter.com/devemin/status/1779862737671327867">@deveminさんによるBSL-Balancerお迎え報告</a>
</blockquote>

<blockquote class="twitter-tweet" data-lang="ja" data-dnt="true">
  <a href="https://twitter.com/Ninagawa123/status/1781934115660689668">@Ninagawa123さんによるBSL-Balancerお迎え報告</a>
</blockquote>

<blockquote class="twitter-tweet" data-lang="ja" data-dnt="true">
  <a href="https://twitter.com/necobut/status/1954914009469309121">@necobutさんによるBSL-Balancerお迎え報告</a>
</blockquote>

## 参考

- [こんとろラボ「PID制御とは？仕組みと動作イメージを分かりやすく解説！」](https://controlabo.com/pid-control-introduction/) — PIDの基礎解説として参照しました．
- [FreeRTOS `vTaskDelayUntil()` 公式ドキュメント](https://www.freertos.org/Documentation/02-Kernel/04-API-references/02-Task-control/02-vTaskDelayUntil) — 一定周期ループを実装する際に参考にしました．
- [Stack-Chan（@meganetaaan）](https://github.com/meganetaaan/stack-chan) — すーぱーかわいいオープンソースロボット[ｽﾀｯｸﾁｬﾝ]のリポジトリです．
