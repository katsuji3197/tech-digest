---
title: SpaceXSI、Grok 5を申請制ベータで公開――1.8兆パラメータ、AI評価指数はGrok 4.7から25ポイント上昇
date: 2026-12-31
order: 1
teaser: SpaceX Super Intelligenceが、コーディングやエンジニアリング向けのGrok 5を申請制のベータ版として公開しました。Artificial Analysisの総合評価は60で、ベータ期間中のAPI料金は半額です。
cover: /images/2027-01-01-extra-grok-5-beta/grok-5-beta-hero.png
cover_caption: "黒地に「GROK 5」と青い点の曲線をあしらった公式画像（画像: [SpaceX Super Intelligence](https://spacexsi.com/news/grok-5)）"
---

SpaceX Super Intelligence（SpaceXSI）は2027年1月1日5時43分（JST、米国時間12月31日）、新しいAIモデル「Grok 5」のベータ版を[Xで発表](https://x.com/SpaceXSI/status/2138737888007487986)しました。コーディング、エンジニアリング、知識労働を想定したモデルで、フィードバックを共有できる利用者を対象にベータ参加を申請制で受け付けています。

## 背景

SpaceXは2026年2月にxAIを買収し、そのAI部門は10月にSpaceXSIとなりました。前世代のGrok 4.7は、Artificial Analysisの総合評価でAnthropicやOpenAIの上位モデルに差をつけられていました。Grok 5は、SpaceXSIが新しく構築したC++の学習基盤を使う最初のモデルです。

## 何が起きたか

Grok 5は1.8兆パラメータのループ型Transformerで、100兆トークンで学習しました。同じ層のまとまりを繰り返し通して、パラメータ数を増やさずに処理を深くする構造です。同社によると、NVIDIAのGPU 220,000基で11日間学習させました。Elon Musk氏は、学習は[12月12日に始まった](https://x.com/elonmusk/status/2138774005779755413)と投稿しています。

- **性能**: Artificial AnalysisのIntelligence Indexは60で、Grok 4.7の34から25ポイント上昇しました。Claude Opus 5.6（65）とGPT-6.3 Astra（61）が上回っています。AA-Omniscienceのハルシネーション率は6%でした。
- **自社評価**: Teslaの組み込み開発を模したTeslaBenchは85.3%、SpaceXの誘導・航法・制御の評価は94.8%（High）でした。一方、Terminal-Bench 4.1ではGrok 5が67.7%、Claude Opus 5.6が73.7%です。
- **料金**: APIの通常価格は100万トークンあたり入力2ドル、出力6ドル、キャッシュ済み入力0.2ドルです。**ベータ期間中は半額**になります。100万トークンの長文コンテキストは、ベータ終了後に通常価格の3倍で提供されます。

![夕暮れ時の橋と、その奥に並ぶマンハッタンの高層ビル](/images/2027-01-01-extra-grok-5-beta/grok-5-beta-2.jpg "Grok 5で作られた3Dデモ「The Manhattan Project」（画像: [SpaceX Super Intelligence](https://the-manhattan-project-grok.com/)）")

デモでは、写真やLiDAR、都市データから45,000棟を超えるマンハッタンの建物を3Dで再現しました。1回のセッションで29,000のエージェントを動かし、450万行のコードを生成したといいます。Musk氏は、3.6兆パラメータの次のモデルも学習の35%まで進んでいると[述べています](https://x.com/elonmusk/status/2138747821062861268)。

## なぜ重要か

公式デモには、外部ライブラリを使わずに3Dエンジンを一から書き、ブラウザで動かした温室も含まれます。フロントエンドチームにとっては、複雑なUIやWeb上の3D表現の試作にどこまで使えるかが関心事でしょう。総合評価では他社モデルが依然として上位なので、採用前に自社のコードベースで品質とコストを比べるのが妥当です（編集部の視点）。

## 反応・論点

配信者のxQc氏は、Grok 5をOpus 5.6やGPT-6.3 Astraと比べた[感想](https://x.com/xQc/status/2138917382944858143)で、計算資源や仮想マシンの利用が速く充実している点を評価しました。一方で、ゲーム制作では必要以上の機能を付け足すことがあると指摘しています。また、月額200ドルのUltraプランに加入してもGrok 5を使えず、返金になったという[利用者の投稿](https://x.com/GRTOUniverse/status/2138849172925141081)もありました。

## 参考リンク

- [SpaceX Super Intelligence: Introducing Grok 5](https://spacexsi.com/news/grok-5)
- [Artificial Analysis: Grok 5](https://artificialanalysis.ai/models/grok-5)
- [X: Artificial Analysis による Grok 5 の評価](https://x.com/ArtificialAnlys/status/2138740972381184323)
- [SiliconANGLE: SpaceXSI opens Grok 5 beta, claiming top results on SpaceX and Tesla engineering tests](https://siliconangle.com/2026/12/31/spacexsi-opens-grok-5-beta-claiming-top-results-on-spacex-and-tesla-engineering-tests/)

**動画:** 確認できた関連動画はありません（動画なし）。
