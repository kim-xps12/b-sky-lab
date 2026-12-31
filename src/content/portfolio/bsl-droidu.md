---
title: "小型二脚ロボットBSL-DroidU"
titleEn: "BSL-DroidU Miniature Bipedal Robot"
description: "丸いレンズと四角い画面を両目にした小型二脚ロボットです．MuJoCoで前後進・左右の並進と旋回を学習し，AtomS3Rで両脚10関節の目標角を計算します．"
descriptionEn: "A small biped with a round lens and a rectangular display for eyes, trained in MuJoCo to walk and turn in six directions, with joint targets computed on an AtomS3R."
highlights:
  関節: "両脚10軸"
  歩行学習: "MuJoCo"
  制御基板: "AtomS3R"
  歩行検証: "シミュレーション"
category: robot
card:
  title: "小型二脚ロボットBSL-DroidU"
  description: "丸いレンズと四角い画面が目印です．MuJoCo上で前後左右への移動と左右の旋回を学習しました．"
thumbnail: /b-sky-lab/images/portfolio/bsl-droidu/cover.jpg
date: 2026-12-23
tags: [Bipedal, MuJoCo, AtomS3R, J288, CAD]
links:
  - label: "BSL-DroidU｜形とデザインの変遷"
    url: "https://bsl-droidu.fun-mars-4131.chatgpt.site/"
  - label: "BSL-DroidU｜歩行知能の開発・動作映像"
    url: "https://bsl-droidu-locomotion.fun-mars-4131.chatgpt.site/"
  - label: "関連作例｜二脚ロボットBSL-Droid[青舶/AOBA]"
    url: "/b-sky-lab/portfolio/bsl-droid.html"
order: 0
---

## 概要

BSL-DroidUは，Unitree J288とM5AtomS3Rで構成した小型二脚ロボットです．黒いバイザーの中に丸いレンズと四角い画面を並べ，レンズの周囲に青い縁を残すデザインにしました．BSL-Droid(青舶)の開発が何かと難航してきたので小型機での練習を目的に開発しています．

上の画像は外観を検討中のCADデザインです．

## 歩行シミュレーション

<iframe src="https://www.youtube.com/embed/xVF3wcpuF2o" title="BSL-DroidUの歩行シミュレーション｜自作二脚ロボットの歩容獲得" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%; max-width:560px; aspect-ratio:16/9; height:auto; border:0;"></iframe>

[YouTubeで見る](https://youtu.be/xVF3wcpuF2o)

## 推しポイント

- 横から見ると，顔を支える梁や電池の位置まで分かる開放的な構造です．
- MuJoCoとM5AtomS3Rを用いた軽量なsim2realパイプラインを構築しています．

## 恐竜から探査ロボットへ

当初はBSL Dinoという名前で，ティラノサウルスをモチーフにした二脚ロボットを考えていました．

![左は複数の関節を持つ長い尾を付けたv20，右は尾をなくして白い外装で胴体を覆ったv183](/b-sky-lab/images/portfolio/bsl-droidu/00_dino.jpg)

v20では，胴体の後ろに複数の関節を持つ長い尾を付けました．その後，尾をなくして胴体を短くし，正面に丸いレンズと四角い画面を並べました．v183では，胴体を覆う白い外装に六角形の穴を並べて軽量化しました．

![左は側面まで白い外装で覆ったv183，右は顔を支える柱と梁が見えるv210](/b-sky-lab/images/portfolio/bsl-droidu/01_frame.jpg)

v184で側面と後部のカバーを外すと，顔を支える柱と梁が見えるようになり，探査ロボットらしい姿になりました．v210では，バイザーを囲む白枠の中央を1.75 mm上げて，両目の上を水平につなぎました．

## 技術的なポイント

![MuJoCoで前進するv220と，移動距離や左右の足の高さを示す計測画面](/b-sky-lab/images/portfolio/bsl-droidu/02_walk.jpg)

- **足の運び方**　開発中のバージョンでは足を床すれすれに運ぶ区間が長く残っていました．膝を曲げる深さとタイミング，股関節と足首の角度を一緒に調整し，つま先が下がりすぎないようにしました．
- **歩行の探索**　GPUで延べ155,784試行を実行しました．各世代で，足を上げても速度を保ち，足滑りや関節の急な反転が少ない候補を残し，その周辺で次の候補を試しました．選んだ補正を，関節に指令を出す2つのニューラルネットワークの重みに組み込みました．

![前進時の足運びを左の調整前と右の調整後で比較した映像．下段の波形は足裏と床の距離を示しています．](/b-sky-lab/images/portfolio/bsl-droidu/03_stride.jpg)

- **歩行の評価**　平地で始動脚，通信記録の開始位置，電源の内部抵抗を変え，6方向それぞれを6条件で比較しました．全36通りで足が高く上がり，接地中の滑りも減りました．足上げ高の増加率が最も大きかった左旋回では，6条件の平均が2.71 mmから5.50 mmに増えました．一方，右旋回では頭の動きの急な変化が前のバージョンより7.6%増えました．
- **実機での制御周期**　AtomS3Rと脱力状態のJ288サーボ2台を使い，1周期に20往復して10軸分の通信回数を再現しました．基準軌道を補正する方式で30分間測定したところ，処理時間は平均5.691 ms，最大6.136 msで，全90,000周期が20 ms以内に収まりました．

## 実機歩行に向けて

次に確認するのは，サーボ10台を同時に駆動したときの電圧降下，関節センサーの応答，機体に固定した慣性計測装置（IMU）の軸の向きと振動の影響です．
