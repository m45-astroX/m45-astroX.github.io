---
title: C8の光軸調整
date: 2026-06-09
---

C8 の光軸調整に苦労したので、忘れないように記録しておく。

Celestron C8 はシュミットカセグレン式望遠鏡、通称シュミカセ。シュミット補正版、凹面鏡と凸面鏡で構成される光学系。主鏡に球面鏡を採用できるため、比較的安価に製造できる。僕はまんまとメルカリでポチってしまった。

まずは光軸調整。ネットで調べてみると、シュミカセの光軸調整にレーザーコリメータを使用している方がいた。接眼部からレーザー光を発し、副鏡から跳ね返ってくる光が接眼レンズへ戻ってくるまでの光路を観察し、光軸のズレがないか調べるというもので、簡単に実践できる。問題は、主鏡は正しく設置されているものと信じること。主鏡がずれていたら星像が歪んでしまうのはこの手法の問題点。レーザーコリメータは最初の追い込みの際に使うことにした。ちなみに、レーザーコリメータで光軸調整する前はこんな感じ。

<img src="../images/tweet/collimator_1.webp" alt="画像" style="width:50%; height:auto; display:block; margin:0 auto;">
<p><br></p>

副鏡からの光がまっすぐ跳ね返ってくると、こんな感じ。

<img src="../images/tweet/collimator_2.webp" alt="画像" style="width:50%; height:auto; display:block; margin:0 auto;">
<p><br></p>

僕が次に試したのは Duncan Mask。望遠鏡を点光源に向け、Mask を付けた状態でピントリングをわざとズラし、星像を見ることで主鏡と副鏡の位置関係を判断するというもの。星が見えているときに光軸調整なんかやってられないので、曇りの日に 1 km 先の航空障害灯で Duncan Mask を試してみることにした。作り方は他の方の記事を参考にしてください。僕は手元にあったプラスチックダンボールで作りました。

<img src="../images/tweet/duncan_2.webp" alt="画像" style="width:50%; height:auto; display:block; margin:0 auto;">
<p><br></p>

これを望遠鏡に付けてみると、以下のような像が得られました。

<img src="../images/tweet/point-source_1.webp" alt="画像" style="width:50%; height:auto; display:block; margin:0 auto;">
<p><br></p>

<img src="../images/tweet/axis_adjust_1.webp" alt="画像" style="width:50%; height:auto; display:block; margin:0 auto;">
<p><br></p>

レーザーコリメータで光軸を合わせたはずが、結構ずれていました。やはり主鏡が正しい位置に取り付けられていないということになります。この 3 つの像が均等になるように調整すると以下のようになりました。

<img src="../images/tweet/point-source_2.webp" alt="画像" style="width:50%; height:auto; display:block; margin:0 auto;">
<p><br></p>

<img src="../images/tweet/axis_adjust_2.webp" alt="画像" style="width:50%; height:auto; display:block; margin:0 auto;">
<p><br></p>

これで、理論上は最も星像が整っている状態になりました。ただ、シュミカセ特有の収差はどう頑張っても補正できないので、コマコレクターを買うしかないです。
