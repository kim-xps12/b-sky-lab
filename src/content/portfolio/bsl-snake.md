---
title: "ヘビ型ロボットBSL-Snake[ｽﾈｰｸﾁｬﾝ]"
titleEn: "Snake Robot BSL-Snake"
description: "ヨー7軸・ピッチ6軸を交互接続したフルスクラッチの受動輪型ヘビ型ロボットです．StandaloneとMicro-ROSの2系統で蛇行・捻転・Sinus-Liftingを実演し，ｽﾀｯｸﾁｬﾝ基板派生の自作基板でLCDに顔も表示します．"
descriptionEn: "A fully scratch-built passive-wheel snake robot with seven yaw and six pitch joints interleaved, performing serpenoid-curve locomotion, sinus-lifting and rolling either standalone on M5Stack Core2 or via Micro-ROS bridged to ROS 2 on a host PC. Carries an LCD face on a Stack-Chan derived custom servo board."
highlights:
  関節: "ヨー7軸・ピッチ6軸"
  サーボ: "Feetech STS3215"
  制御基板: "M5Stack Core2"
  電源: "DC 7.5 V"
category: robot
card:
  title: "ヘビ型ロボットBSL-Snake"
  description: "13軸の関節を交互につなぎ，体をくねらせたり，ひねったりして進みます．"
  image: /b-sky-lab/images/hero/bsl-snake.jpg
thumbnail: /b-sky-lab/images/portfolio/bsl-snake/cover.jpg
date: 2023-07-16
tags: [Robot, Snake Robot, Feetech, M5Stack, Micro-ROS, Stack-Chan]
links:
  - label: "GitHub (bsl-snake-public)"
    url: "https://github.com/kim-xps12/bsl-snake-public"
  - label: "BRIDGE TERMINAL講演ブログ"
    url: "/b-sky-lab/daily/2023/07/16/sanke-robot-lecture-brideterminal.html"
  - label: "Feetechサーボ用IF基板（関連作例）"
    url: "/b-sky-lab/portfolio/feetech-servo-if-board.html"
  - label: "BSL-Balancer（関連作例）"
    url: "/b-sky-lab/portfolio/bsl-balancer.html"
order: 1
---

## 概要

BSL-Snake（愛称 ｽﾈｰｸﾁｬﾝ）は，ヨー7軸・ピッチ6軸を交互に接続した三次元動作可能な受動輪型のヘビ型ロボットです．大学院でもヘビ型ロボットを研究していましたが，卒業を機に**公開情報のみで一から作り直す**ことをコンセプトに，メカ・エレキ・制御を全てフルスクラッチで開発しています．関節角度の計算とFeetechサーボへの指令をM5Stack Core2単体で完結させるStandalone動作と，PC側ROS 2ノードで計算してWi-FiでM5Stackに流すMicro-ROS連携の2系統を切り替えられます．

開発の途中でししかわ氏（[@meganetaaan](https://twitter.com/meganetaaan)）のStack-Chan基板（[m5-pantilt](https://github.com/meganetaaan/stack-chan/tree/dev/v1.0/schematics/m5-pantilt)）のKiCadデータを改造したシリアルサーボ制御基板を起こし，副産物としてM5Stack Core2のLCDに「舌ペロface」を載せたことで「ヘビ型ｽﾀｯｸﾁｬﾝ」のコンセプトに落ち着きました．

![BSL-Snake全景と各部名称（M5Stack Core2／ヨー7軸／ピッチ6軸／受動輪／DC給電／LCD「舌ペロface」）](/b-sky-lab/images/portfolio/bsl-snake/cover.jpg)

## 推しポイント

- ヨー7軸・ピッチ6軸の交互配置で**三次元的な蛇行・捻転・Sinus-Lifting**を実現します．
- メカ・エレキ・制御を**全部一から自作しました**．古巣ラボのコードや論文化されていないノウハウは流用していません．
- M5Stack Core2単体（Standalone）とMicro-ROS連携の**2系統アーキテクチャ**を用途で切り替えられます．
- ｽﾀｯｸﾁｬﾝ基板のKiCadデータを改造した自作基板でLCD「舌ペロface」を搭載し，研究系の運動学とkawaiiを融合しました．
- BRIDGE TERMINAL講演・Maker Faire Tokyo 2023/2024・スタックチャンお誕生日会LTなど**対外発信の場で繰り返し実演しました**．

## コンセプト

- **三次元的にぐりぐり動かしたい** — ヨーとピッチを交互配置し，Serpenoid Curveに基づく蛇行とSinus-Liftingを1台で実演します．
- **原則フルスクラッチ** — 古巣ラボのコードは流用せず，論文化されている基礎知識のみを足場にします．外注もせず家で作り切ります．
- **ご家庭で作る** — 6畳1K賃貸では金属加工機の置き場も騒音対策も難しいため，3Dプリンタを並べてメカを量産します．
- **kawaiiロボット** — Stack-Chan基板派生のLCD顔を載せ，工学的な制御と親しみやすい見た目を両立します．

## 主要スペック

| 項目 | 内容 |
|---|---|
| 関節構成 | ヨー7軸 + ピッチ6軸（交互接続） |
| アクチュエータ | Feetech STS3215（シリアルサーボ） |
| 計算機 | M5Stack Core2（Standalone or Micro-ROS Agent） / ThinkPad X390（PC側ROS 2ノード） |
| 通信・制御 | M5Stack Core2単体動作（Standalone）／ROS 2 Humble + Micro-ROS（Wi-Fi 2.4GHz経由） |
| 自作基板 | Stack-Chan基板（m5-pantilt）のKiCadデータを改造したシリアルサーボ制御基板 |
| 電源 | DC 7.5V（DCジャック給電 or makita BL0715バッテリ駆動） |
| フレーム・外装 | 3Dプリント／IEMAI PETG-CF（高負荷部）／Polymaker Polyterra PLA（低負荷部） |
| 設計環境 | Fusion 360（メカ）／pcbe・KiCad（エレキ） |

## 技術的なポイント

ヘビ型ロボットが車輪を能動駆動せずに前進できる根拠は，ヘビの体表が持つ**摩擦の異方性**（体軸方向には滑りやすく，体軸と直交する方向には滑りにくい）にあります．イメージとしてはスケートの滑走を全身で行う動きで，滑らない箇所（赤）で踏ん張り，滑る箇所（緑）で体を支えるサイクルを繰り返すことで，全体が前進します．以下の歩容や制御は全てこの摩擦異方性を前提に組み立てています．

![摩擦の異方性とスケートの滑走イメージ（自作概念図．赤＝踏ん張る，緑＝滑る）](/b-sky-lab/images/portfolio/bsl-snake/09_skate_anisotropy.webp)

- **Serpenoid Curve**: 生き物のヘビの滑走形状を定式化した曲線で，体軸に沿って曲率が正弦波状に変化します．各ヨー関節の角度を位相差付きの正弦波で揺らし，体表の摩擦異方性で前進します．
- **Sinus-Lifting**: Serpenoid Curveに加えてピッチ関節も正弦波で揺らし，体の一部を浮かせて推進力を生む接地点に体重を集中させます．
- **シフト制御・捻転制御**: 形状フィッティングの開始位置を体軸上で移動させる「シフト制御」と，初期ねじれ角度を徐々に変化させる「捻転制御」を組み合わせ，円弧軌道や転がり動作を実現します．
- **StandaloneとMicro-ROSの2系統アーキテクチャ**: 関節角度の計算とFeetechサーボへの角度指令をM5Stack Core2単体で完結させるStandalone動作と，PC側ROS 2ノードで計算してWi-Fi経由でM5Stackに送信するMicro-ROS連携の2系統を用途で切り替えられます．通信品質をQoSで制御できるROS 2を採用したのは，PC連携時にダンス等のリアルタイム性を確保するためです．

![Fusion 360によるサーボ連結CAD（90度ずつ回した交互配置）](/b-sky-lab/images/portfolio/bsl-snake/03_assy_cad.webp)

![サーボ連結アングル単体（4辺で覆って折り曲げ負荷を部材で受ける）](/b-sky-lab/images/portfolio/bsl-snake/04_servo_bracket_cad.webp)

- **ｽﾀｯｸﾁｬﾝ基板派生のシリアルサーボ制御基板**: Stack-Chan基板（[m5-pantilt](https://github.com/meganetaaan/stack-chan/tree/dev/v1.0/schematics/m5-pantilt)）のKiCadデータを改造してRS485ドライバを統合した独自基板を立ち上げました．M5Stack Core2の背面にコンパクトに収まり，副産物としてLCDに「舌ペロface」を表示してｽﾀｯｸﾁｬﾝ派生の末席入りしました．
- **半二重RS485変換基板の手ハンダ試作**: ｽﾀｯｸﾁｬﾝ基板派生版に至る前段として，Feetech純正の変換基板が大きすぎる課題を解消するためpcbeで配線を引き，M5 Proto Module上に手ハンダで実装した試作版を製作しました．その後，独立したプロジェクトとして[Feetechサーボ用IF基板](/b-sky-lab/portfolio/feetech-servo-if-board.html)に発展しました．

![Feetech純正変換基板（左）からM5Stack背面実装の自作RS485ドライバ（右）への置換](/b-sky-lab/images/portfolio/bsl-snake/10_board_replacement.webp)

- **受動輪のベアリング保持と片手着脱**: 受動輪の車軸はピッチ関節の軸と同軸に配置し，フランジ付ベアリングF684ZZでホイールを両側から挟み込みます．M5Stackマウントは段差を半周分削ってスライド着脱可能とし，はめ込み式で起こりがちな取り外しにくさを回避しています．
- **家庭用3Dプリンタでの異方性対策**: 皿ザグリを避け，積層を剥がす方向に負荷をかけない配置・厚みを確保しました．また，サーボホーンを嵌め込む部材は4辺全てで折り曲げ負荷を受ける形状にし，組立を片手で完結できるよう設計しています．

![受動輪・ベアリング・タイヤ固定の分解CAD](/b-sky-lab/images/portfolio/bsl-snake/05_wheel_assy_cad.webp)

![M5Stack Core2マウントアングルのCAD](/b-sky-lab/images/portfolio/bsl-snake/06_m5_mount_cad.webp)

![pcbe設計＋手ハンダ実装の半二重RS485ドライバ試作版](/b-sky-lab/images/portfolio/bsl-snake/07_rs485_proto.jpg)

![Stack-Chan基板のKiCadデータを改造したシリアルサーボ制御基板](/b-sky-lab/images/portfolio/bsl-snake/08_custom_board.jpg)

## 歩容デモ

**Serpenoid Curveによる前進**

<iframe src="https://www.youtube.com/embed/lStYy0fqUJs" title="Serpenoid Curveによる前進" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%; max-width:560px; aspect-ratio:16/9; height:auto;"></iframe>

**Sinus-Liftingによる前進**

<iframe src="https://www.youtube.com/embed/k90jVDhdFig" title="Sinus-Liftingによる前進" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%; max-width:560px; aspect-ratio:16/9; height:auto;"></iframe>

**捻転による移動（ローリング）**

<iframe src="https://www.youtube.com/embed/f8cS8n9Re34" title="捻転による移動" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%; max-width:560px; aspect-ratio:16/9; height:auto;"></iframe>

## 開発の経緯

- 2021〜2022: 大学院でヘビ型ロボットを研究していました．基礎の受動輪型は研究テーマで扱わなかったため心残りがありました．
- 2022末: 卒業を機に「秋月で買えるシリアルサーボSTS3215で公開情報のみで一から作り直す」ことを思いつきました．
- 2023上半期: ヨー3軸の試作0号機v0 → ヨー5軸のv1 → ピッチ追加の試作1号機v0と段階的に更新し，三次元動作に耐える車輪固定とベアリング保持を確立しました．これら試作機を経て**ﾌﾙｽｸﾗｯﾁ2号機**として現行BSL-Snake／ｽﾈｰｸﾁｬﾝを立ち上げました．

![試作0号機v0 / v1 / 試作1号機v0の比較](/b-sky-lab/images/portfolio/bsl-snake/02_prototypes.jpg)

- 2023-04: 半二重RS485ドライバをM5 Proto Module上に手ハンダ実装した試作版を製作しました（[関連ブログ](/b-sky-lab/technology/2023/05/31/feetech_serial_board.html)）．
- 2023-05: SONY大崎BRIDGE TERMINALにて「生き物に追い付け追い越せ！ ご家庭で挑戦するヘビ型ロボット」と題し1時間講演しました（[ブログ](/b-sky-lab/daily/2023/07/16/sanke-robot-lecture-brideterminal.html)）．
- 2023半ば: ｽﾀｯｸﾁｬﾝ基板（m5-pantilt）のKiCadデータを改造したシリアルサーボ制御基板を試作しました．LCD「舌ペロface」を載せて「ヘビ型ｽﾀｯｸﾁｬﾝ」へ進化しました．
- 2023-07: Maker Faire Tokyo 2023への出展が決まりました（[ブログ](/b-sky-lab/daily/2023/07/16/MFT2023-Passed.html)）．スタックチャンお誕生日会2023のLTで初めて披露しました．
- 2023-10: Maker Faire Tokyo 2023に出展しました．`#オトナブルー`の首振りダンスを実演しました．
- 2024: スタックチャンお誕生日会2024 LTで続報を発表，Maker Faire Tokyo 2024では[BSL-Balancer](/b-sky-lab/portfolio/bsl-balancer.html)と並列展示しました．

## イベント出展履歴

- 2023-05-10 **BRIDGE TERMINAL講演**（SONY大崎）— 「生き物に追い付け追い越せ！ ご家庭で挑戦するヘビ型ロボット」
- 2023-05-10 **ROS Robot Party!** — 立て看板を出展しました．
- 2023-07-29**スタックチャンお誕生日会2023 LT** — Stack-Chan派生のLCD顔を初めて披露しました．
- 2023-09-30 **klipper勉強会LT** — Maker Faire Tokyo 2023の告知をしました．
- 2023-10-14〜15 **Maker Faire Tokyo 2023**
- 2023-11-04〜05 **NT東京2023**
- 2024-07-14**スタックチャンお誕生日会2024 LT**
- 2024 **Maker Faire Tokyo 2024** — [BSL-Balancer](/b-sky-lab/portfolio/bsl-balancer.html)と並列展示しました．

## 参考

- 遠藤玄・外川圭司・広瀬茂男「索状能動体に関する研究 — システムの自立化と対地適応推進」
- 森淳・山田浩也・広瀬茂男 [「三次元索状能動体ACM-R3の設計開発とその基本操舵制御」日本ロボット学会誌23(7), 2005](https://www.jstage.jst.go.jp/article/jrsj1983/23/7/23_7_886/_article/-char/ja/)
- 森淳『3次元索状能動体の機構と推進制御の研究』（博士論文）— Serpenoid Curve / Sinus-Lifting / シフト制御・捻転制御の定式化を参照しました．
- ししかわ氏（[@meganetaaan](https://twitter.com/meganetaaan)）のStack-Chan基板[m5-pantilt](https://github.com/meganetaaan/stack-chan/tree/dev/v1.0/schematics/m5-pantilt) — シリアルサーボ制御基板の出発点です．
- [BRIDGE TERMINAL講演フル版（YouTubeアーカイブ）](https://www.youtube.com/watch?v=6VCq5kFy-LE)
- [MFT2023申し込み用5分ダイジェスト（YouTube動画）](https://www.youtube.com/watch?v=nSGJDxLPG_U)
