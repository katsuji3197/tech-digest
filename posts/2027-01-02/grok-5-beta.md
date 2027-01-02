---
title: "SpaceXSI「Grok 5」が申請制ベータで登場――1.8兆パラメータ、コーディングのコストも大幅に抑える"
date: 2026-12-31
order: 1
teaser: "コーディングやエンジニアリング向けのGrok 5がベータ版として公開されました。総合評価と費用を、競合モデルとの比較から整理します。（1月1日の号外で既報）"
cover: /images/2027-01-02/grok-5-beta-hero.png
cover_caption: "黒地に「GROK 5」と青い点の曲線をあしらった公式画像（画像: [SpaceX Super Intelligence](https://spacexsi.com/news/grok-5)）"
---

SpaceX Super Intelligence（SpaceXSI）は2026年12月31日（米国時間）、新しいAIモデル「Grok 5」のベータ版を発表しました。対象はコーディング、エンジニアリング、知識労働で、フィードバックを提供できる利用者が申請して参加します。このニュースは[1月1日の号外で既報](/posts/2027-01-01-extra-grok-5-beta/grok-5-beta/)です。

## 背景

Grok 5は、SpaceXSIが新しく作ったC++の学習基盤を使う最初のモデルです。前世代のGrok 4.7は、人工知能の評価機関Artificial Analysisの総合指標「Intelligence Index」で34でした。今回の発表では、性能とともに推論コストの低さが強調されています。

## 何が起きたか

公式発表によると、Grok 5は1.8兆パラメータのループ型Transformerで、100兆トークンを使って学習しました。NVIDIAのGPU 22万基を使い、学習期間は11日間でした。

- **総合評価**: Intelligence Index v5.1.1は60です。Claude Opus 5.6の65、GPT-6.3 Astraの61を下回り、Gemini 4 Neonの59を上回りました。
- **コーディング**: CodeBench 4.1は67.5%で、Claude Opus 5.6の63.9%を上回り、GPT-6.3 Astraの67.7%とほぼ並びました。1タスクあたりの費用はGrok 5が4.27ドル、Claude Opus 5.6が15.62ドルです。Terminal-Bench 4.1では67.7%で、Claude Opus 5.6の73.7%に及びませんでした。
- **料金**: APIの通常価格は100万トークンあたり入力2ドル、出力6ドル、キャッシュ済み入力0.2ドルです。ベータ期間中は半額で、利用上限も大幅に引き上げられています。
同社によると、新しい推論エンジンはGrok 4.7と比べてGPUあたり5倍のトークンを処理できます。

![ガラス温室の中に植物と噴水がある3D映像](/images/2027-01-02/grok-5-beta-2.jpg "Grok 5が外部ライブラリなしで3Dエンジンから作り、ブラウザ上で動かした温室のデモ（画像: [SpaceX Super Intelligence](https://spacexsi.com/news/grok-5)）")

デモでは、外部ライブラリを使わずに3Dエンジンを一から書き、ブラウザ上で動く温室を作成しました。82秒のスマートフォン動画からオフィスを3Dで再現するデモもあります。

## なぜ重要か

（編集部の視点）フロントエンドの開発チームにとっては、ブラウザで動く3D表現やUIの試作に使えるかが注目点です。性能は評価項目によって順位が異なるため、自社のコードで品質を確かめ、ベータ終了後の通常価格で費用を見積もってから採用を判断するのがよいでしょう。なお、100万トークンの長文コンテキストは、ベータ終了後に通常価格の3倍で提供されます。

## 反応・論点

Artificial Analysisは、Grok 5を価格と性能の両面から高く評価しつつ、1タスクあたりの処理は平均より遅く、出力はやや冗長だと分析しています。Artificial Analysisの掲載内容では、コンテキストウィンドウは50万トークンです。

## 参考リンク

- [SpaceX Super Intelligence: Introducing Grok 5](https://spacexsi.com/news/grok-5)
- [Artificial Analysis: Grok 5](https://artificialanalysis.ai/models/grok-5)
- [Tech Digest: 【号外】SpaceXSI、Grok 5を申請制ベータで公開](/posts/2027-01-01-extra-grok-5-beta/)

**動画:** 確認できた関連動画はありません（動画なし）。
