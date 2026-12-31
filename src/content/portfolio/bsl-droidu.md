---
title: "小型二脚ロボット BSL-DroidU"
titleEn: "BSL-DroidU Miniature Bipedal Robot"
description: "丸いレンズと四角い画面を両目にした小型二脚ロボット．MuJoCo で前後進・左右の並進と旋回を学習し，AtomS3R で両脚10関節の目標角を計算します．"
descriptionEn: "A small biped with a round lens and a rectangular display for eyes, trained in MuJoCo to walk and turn in six directions, with joint targets computed on an AtomS3R."
highlights:
  関節: "両脚 10 軸"
  歩行学習: "MuJoCo"
  制御基板: "AtomS3R"
  歩行検証: "シミュレーション"
category: robot
card:
  title: "小型二脚ロボット BSL-DroidU"
  description: "丸いレンズと四角い画面が目印です．MuJoCo 上で前後左右への移動と左右の旋回を学習しました．"
thumbnail: /b-sky-lab/images/portfolio/bsl-droidu/cover.jpg
date: 2026-12-23
tags: [Bipedal, MuJoCo, AtomS3R, J288, CAD]
links:
  - label: "BSL-DroidU｜形とデザインの変遷"
    url: "https://bsl-droidu.fun-mars-4131.chatgpt.site/"
  - label: "BSL-DroidU｜歩行知能の開発・動作映像"
    url: "https://bsl-droidu-locomotion.fun-mars-4131.chatgpt.site/"
  - label: "関連作例｜二脚ロボット BSL-Droid [青舶/AOBA]"
    url: "/b-sky-lab/portfolio/bsl-droid.html"
order: 0
---

## 概要

BSL-DroidU は，胴体の正面に顔を置いた小型二脚ロボットです．黒いバイザーの中に丸いレンズと四角い画面を並べ，レンズの周囲に青い縁を残しました．胴体が揺れると顔も一緒に動くため，歩き方を決めるときには，進む速さに加えて顔が左右にどれだけ揺れるかも調べています．

上の画像は外観を検討した v210 の CAD モデルです．歩行の評価には v220 のシミュレーションモデルを使いました．**実機での歩行は未検証です．**

## 推しポイント

- 横から見ると，顔を支える梁や電池の位置まで分かる開放的な構造です．
- MuJoCo 上で，前進・後退・左右への並進・左右への旋回を続けて切り替えられます．
- 歩行の比較映像では，足裏が床から離れる様子と，その高さを示す波形を同時に追えます．

## 恐竜から探査ロボットへ

当初の名前は BSL Dino でした．長い尾でティラノサウルスらしさを出した初期案から，胴体の正面に顔を置く構成を残し，探査ロボットを思わせる形に変えていきました．

![左は白い外装で胴体を覆った v183，右は柱と梁を露出させた v184 の CAD モデル](/b-sky-lab/images/portfolio/bsl-droidu/01_frame.jpg)

左の v183 では，白い外装に六角形の穴を並べて軽量化しました．右の v184 では側面と後部のカバーを外し，顔を支える部品にバイザーの受けをまとめました．その後も顔の輪郭を調整し，v210 では白枠の中央を 1.75 mm 上げて，両目の上を水平につなぎました．

## 技術的なポイント

![MuJoCo で前進する v220 と，移動距離や左右の足の高さを示す計測画面](/b-sky-lab/images/portfolio/bsl-droidu/02_walk.jpg)

- **足の運び方**　前の版では，足を床すれすれに運ぶ区間が長く残っていました．膝を曲げる深さとタイミング，股関節と足首の角度を一緒に調整し，つま先が下がりすぎないようにしました．
- **歩行の探索**　GPU で延べ 155,784 試行を実行しました．各世代で，足を上げても速度を保ち，足滑りや関節の急な反転が少ない候補を残し，その周辺で次の候補を試しました．選んだ補正を，関節に指令を出す2つのニューラルネットワークの重みに組み込みました．

![前進時の足運びを左の調整前と右の調整後で比較した映像．下段の波形は足裏と床の距離](/b-sky-lab/images/portfolio/bsl-droidu/03_stride.jpg)

- **歩行の評価**　平地で始動脚，通信記録の開始位置，電源の内部抵抗を変え，6方向それぞれを6条件で比較しました．全36通りで足が高く上がり，接地中の滑りも減りました．足上げ高の増加率が最も大きかった左旋回では，6条件の平均が 2.71 mm から 5.50 mm に増えました．一方，右旋回では頭の動きの急な変化が前の版より 7.6% 増えました．
- **実機での制御周期**　AtomS3R と脱力状態の J288 サーボ2台を使い，1周期に20往復して10軸分の通信回数を再現しました．基準軌道を補正する方式で30分間測定したところ，処理時間は平均 5.691 ms，最大 6.136 ms で，全90,000周期が 20 ms 以内に収まりました．

## 実機歩行に向けて

次に確認するのは，サーボ10台を同時に駆動したときの電圧降下，関節センサーの応答，機体に固定した慣性計測装置（IMU）の軸の向きと振動の影響です．
