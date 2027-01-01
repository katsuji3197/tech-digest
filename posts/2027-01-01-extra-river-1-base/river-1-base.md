---
title: River AI、2.66兆パラメータのオープンウェイトモデル「River-1-Base」を公開――4人のチームが約60日で開発
date: 2026-12-31
order: 1
teaser: xAI共同創業者Igor Babuschkin氏のRiver AIが、2.66兆パラメータの基盤モデルRiver-1-Baseを公開しました。重みはHugging Faceから無料で入手でき、商用利用も認められています。
cover: /images/2027-01-01-extra-river-1-base/river-1-base-hero.jpg
cover_caption: "事前学習の計算量と評価データの損失を、River-1-Baseと他モデルで比較したグラフ（画像: [River AI](https://river.ai/river-1-base)）"
---

River AIは2027年1月1日3時10分（JST、米国時間12月31日）、重みを公開する基盤モデル「River-1-Base」を[Xで発表](https://x.com/river_ai_inc/status/2138699333369495631)しました。総パラメータ数は2.66兆で、4人のチームが約60日でゼロから開発したとしています。

## 背景

River AIは、xAIの共同創業者Igor Babuschkin氏が率いる米国のスタートアップです。組織が日常的に使うAIモデルを自社で所有し、改良できるようにすることを掲げています。前モデルのRiver-0-Baseに続くリリースです。

## 何が起きたか

River-1-BaseはMixture-of-Experts（MoE）型で、1トークンの処理に使うのは528億パラメータです。コンテキスト長は100万トークンで、15.42兆トークンを使って事前学習されました。

- **構造**: 62層すべてがMoEです。各層は1,536個のエキスパートから16個を選び、2個の共有エキスパートも使います。
- **学習効率**: NVIDIA GB300を2,304基使用しました。同社によると、計算性能の利用率を示すMFUは57.3%、学習が有効に進んだ割合を示すgoodputは97.7%でした。
- **費用**: 約138万GPU時間を使い、1時間5.45ドルという例示の価格で換算すると約750万ドルとしています。

![River-1-Baseの62層の構成と、注意機構、MoE、条件付きメモリを示した図](/images/2027-01-01-extra-river-1-base/river-1-base-2.png "River-1-Baseのアーキテクチャ図（画像: [River AI](https://river.ai/river-1-base)）")

River AI自身の評価では、ソフトウェア修正タスク232件のSWE-bench Verified Funcで59.91%を記録し、DeepSeek-V4 Pro Baseの44.40%を上回りました。一方、知識を問うSimpleQAやTriviaQAでは同モデルを下回り、英語以外のウェブ知識も弱点として挙げています。

重みは[Hugging Face](https://huggingface.co/riverai-org/River-1-Base)から申請なしで無料ダウンロードできます。大きさは5.32TBです。ライセンスは独自の「River Open Model License」で、あらゆる規模の組織に商用利用、改変、再配布を認めています。このモデルを使って作ったAIモデルを外部に公開・配布する場合は、名前に「River」を含める必要があります。公開当初のライセンスは、1月1日7時41分（JST）にHugging Face上で更新されました。

River APIを使った追加学習も提供され、希望者は同社への問い合わせが必要です。River Cloudはトークン数に応じた従量課金ですが、具体的な単価は発表に記載されていません。

## なぜ重要か

このモデルは、文章やコードの続きを生成するベースモデルで、指示に従う調整や対話用の調整はされていません。Babuschkin氏によると、後段の学習と強化学習を仕上げている段階です。圧縮してもGPUメモリを約1.88TB必要とするため、一般的なフロントエンド開発者がそのままWebアプリに組み込む用途には向きません。自社データで特化したモデルを所有したい組織にとっては、選択肢が増えたことになります（編集部の視点）。

## 反応・論点

PerplexityのCEO、Aravind Srinivas氏は、技術的な成果を称賛し、近く追加学習を始めてPerplexity Computerに導入すると[投稿しました](https://x.com/AravSrinivas/status/2138703493225722043)。一方、更新前のライセンスに対しては、matthew_d_white氏が企業やオープンソース開発者による採用を妨げる不要な負担だと[批判しました](https://x.com/matthew_d_white/status/2138741051926143111)。Babuschkin氏は別の利用者への返信で、[ライセンスを見直している](https://x.com/ibab/status/2138763192495190037)と答えています。

## 参考リンク

- [River AI: Introducing River-1-Base](https://river.ai/river-1-base)
- [Hugging Face: riverai-org/River-1-Base](https://huggingface.co/riverai-org/River-1-Base)
- [Hugging Face: River Open Model License Agreement](https://huggingface.co/riverai-org/River-1-Base/blob/main/LICENSE)
- [X: Igor Babuschkin 氏による公開の発表](https://x.com/ibab/status/2138700042487873969)

**動画:** 確認できた関連動画はありません（動画なし）。
