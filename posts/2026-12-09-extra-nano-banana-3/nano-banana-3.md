---
title: Google が画像 AI「Nano Banana 3」を発表――レイヤー分割と編集できる SVG 出力で「一枚絵」から「作業ファイル」へ
date: 2026-12-08
order: 1
teaser: 物体を選んでそこだけ直す、背景・物体・文字のレイヤーに分ける、文字を編集できる SVG で書き出す。Google の新しい画像モデルは「編集のしやすさ」に振り切りました。API は1枚 0.0336ドル（1K）からです。
cover: /images/2026-12-09-extra-nano-banana-3/nano-banana-3-hero.jpg
cover_caption: Nano Banana 3 の発表ブログのヘッダー画像（画像: [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)）
---
Google は12月8日（米国時間、日本時間9日未明）、画像の生成・編集モデル「**Nano Banana 3**」を発表しました。画像の中の物体を1つだけ選んで直す、1枚の画像を背景・物体・文字のレイヤーに分ける、文字を編集できる SVG で書き出すことができます。Gemini アプリ、Google 検索、Google Flow、Gemini API などで順次使えるようになりました。

## 背景

マイナビニュースによると、Nano Banana は2025年8月の初代、2026年2月の「Nano Banana 2」に続く第3世代です。API には上位版の「Nano Banana Pro」（`gemini-3-pro-image`）や「Nano Banana 2.1」もあります。Google は今回、細かい編集、透過背景、キャラクターの一貫性など、この1年で要望の多かった点に取り組んだとしています。

## 何が起きたか

- **物体ごとの編集**：タップ、手書きの印、文章で物体を指すと、ほかの部分を変えずにそこだけ直せます。
- **レイヤー分割**：平らな画像を背景・物体・文字に分け、隠れていた部分も補います。
- **色と文字**：16進数のカラーコードで色を、フォント名で文字のスタイルを指定できます。
- **透過背景**：ステッカーやアイコンを透過背景で作れます。
- **SVG 出力**：API と Flow では、文字を編集できるレイヤー付き SVG を出せます。
- **解像度**：生成は 1K か 2K で、4K・8K まで拡大できます。
- 連携は Adobe、Figma Weave、Comfy、Unreal Engine から始まります。Gemini アプリには、自分のスタイルを保存して使い回せる「カスタムスタイル」も入りました。

![透過背景で作ったステッカーの例](/images/2026-12-09-extra-nano-banana-3/nano-banana-3-stickers.jpg "透過背景で生成したステッカーやバッジの例（画像: [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)）")

## なぜ重要か

（編集部の視点）これまでは生成画像の文字を少し直すだけでも、作り直すか手作業が必要でした。文字が SVG の要素として残り、素材が透過 PNG のレイヤーで返ってくるなら、バナーの見出し差し替えや多言語化をコードや Figma の中で済ませられます。ただし Google Cloud のガイドによると、SVG にはラスター画像が base64 で埋め込まれます。純粋なベクター素材の代わりになるかは試して確かめたいところです。

## 使い方と料金

モデル ID は `gemini-nano-banana-3` です。Gemini API のドキュメントにある最小例は次のとおりです。

```python
from google import genai
import base64

client = genai.Client()
interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input="Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme",
)
with open("generated_image.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))
```

SVG は `v1beta` で `generation_config={"image_config": {"task": "svg_layering"}}` を指定します。1回のやり取りに限られ、タイムアウトは300秒以上が推奨です。

料金は有料枠のみで、1枚あたり **1K が 0.0336ドル、2K が 0.0504ドル、4K が 0.113ドル、8K が 0.3402ドル**です。Nano Banana Pro（1K/2K で 0.134ドル）より安く、Nano Banana 2.1 と同じ単価です。

## 反応・論点

- X では「Nano Banana 3」を含む投稿が日本時間9日2時台に3,680件へ急増し、8時20分までに約1.6万件ありました（X API の集計）。
- @izumi_kazuya さんは GPT-image-2.6 との比較で、GPT は見栄えが良いが「AIっぽい」、Nano Banana 3 は「ただの写真」に見えるという趣旨を投稿しました。
- @semi_gadget さんは、画質はやや上としつつ、レイヤー分解は1度も成功せず生成に最長5分かかったとして「主力はGPT」と結論づけました。@6f8797 さんは、イラストが線が細くのっぺりして「前までの良さが全部死んでる」と投稿しています。

## 参考リンク

- [Google: Nano Banana 3 brings precise creative control to your images](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)
- [Google: Introducing Nano Banana 3 and a fresh new image experience in Gemini](https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/)
- [Google: Bringing Nano Banana 3 to Google Flow](https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/)
- [Google AI Studio: Nano Banana image generation - Gemini API](https://aistudio.google.com/docs/image-generation)
- [Google AI Studio: Gemini Developer API pricing](https://aistudio.google.com/docs/pricing)
- [Google Cloud: Gemini Nano Banana 3](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3)
- [マイナビニュース: Google、画像AI「Nano Banana 3」発表　レイヤー分割に対応、Notebookにコミック機能](https://news.mynavi.jp/article/20261209-5517276/)
- [窓の杜: Google、「Nano Banana 3」を発表 ～画像をレイヤーへ分割、被写体ごとに編集できる最新鋭画像モデル](https://forest.watch.impress.co.jp/docs/news/2163037.html)
- [X: @izumi_kazuya の投稿](https://x.com/izumi_kazuya/status/2130370895483187497)
- [X: @semi_gadget の投稿](https://x.com/semi_gadget/status/2130370514883678493)
- [X: @6f8797 の投稿](https://x.com/6f8797/status/2130414660402946346)

## 関連動画

[![YouTube: Nano Banana 3: Built for creative work（Google DeepMind）](/images/2026-12-09-extra-nano-banana-3/yt-Np09kWcQXzU.jpg "Nano Banana 3: Built for creative work — Google DeepMind（YouTube, 2026年12月8日公開）")](https://www.youtube.com/watch?v=Np09kWcQXzU)
