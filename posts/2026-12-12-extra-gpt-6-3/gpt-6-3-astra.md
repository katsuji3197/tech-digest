---
title: GPT-6.3 Astra――料金据え置きで Terminal-Bench 首位、音声・動画をそのまま理解。ただし「警告を越えて進む」傾向も
date: 2026-12-12
order: 1
teaser: OpenAI が GPT-6.3 Astra を ChatGPT・Codex・API で公開。API は $8／$40 のまま、ChatGPT の利用枠は3倍に。フロントエンドの見た目の改善、音声と動画の直接理解、最長24時間かけて1つの課題に取り組む Persistent モードが目玉です。
cover: /images/2026-12-12-extra-gpt-6-3/gpt-6-3-hero.jpg
cover_caption: GPT-6.3 Astra の発表画像（画像: [OpenAI「Introducing GPT‑6.3 Astra」](https://openai.com/index/introducing-gpt-6-3-astra/)）
---

OpenAI は米国時間12月11日（**日本時間12日午前4時ごろ**）、新しい最上位モデル **GPT-6.3 Astra** を公開しました。ChatGPT と Codex の Plus、Pro、Business、Edu、Enterprise で順次使えるようになり、API でも `gpt-6.3-astra` として使えます。X では「GPT-6.3」または「6.3 Astra」を含む投稿が、11日18時から12日8時（JST）までに約3万3,000件に達し、日本のトレンドにも「GPT-6.3 Astra」が入りました。

## 背景

OpenAI は11月18日（JST）に GPT-6.2 Astra／Sol を出したばかりです。そのあと Anthropic の Claude Opus 5.5 や Google の Gemini 4 Neon が並び、最上位モデルの競争は「性能」と「1タスクあたりの費用」の両方で争う形になっています。今回の発表も、各ベンチマークに1タスクあたりの費用を添えて比べています。

## 何が起きたか

- **料金と速さ**: API 料金は GPT-6.2 Astra と同じで、100万トークンあたり入力 $8、キャッシュ入力 $0.40、出力 $40。27万2,000トークンを超える長文脈では入力 $16、出力 $60 になります。API の標準モードと Fast モードの提供速度は25%上がりました
- **利用枠**: ChatGPT の Plus、Pro、Business では、GPT-6.2 Astra と比べて利用枠が3倍になります
- **コーディング**: Terminal-Bench 4.1 で67.3%（1タスク $4.40）。Claude Opus 5.5 と Claude Fable 5.2 の65.8%（$14.30、$49.98）、Gemini 4 Neon の61.2%を上回ったとしています。コードを別の言語へ書き換える Vals Code Migration では89.6%です
- **フロントエンド**: 855件の Web サイト作成の課題で、評価者は5回に4回近く、GPT-6.2 Astra より GPT-6.3 Astra のサイトを選びました。OpenAI は X で「レイアウト、余白、タイポグラフィがより美しくなった」と説明しています
- **音声と動画**: これまでは文字起こしや静止画の切り出しに頼っていましたが、音声をそのままトークンとして扱い、動画の動きと音の対応も理解します。動画は複数フレームをまとめて符号化するので、少ないトークンで処理できます
- **Persistent モード**: Codex と Responses API（ベータ）で、1つの依頼に最長24時間かけて試行と修正を繰り返します。数学の未解決問題のセットでは、max の推論設定の67.3%から78.5%に上がったとしています

API での最小の例は次のとおりです（公式ドキュメントより）。推論の強さ（effort）は指定せず、`clock` ツールを付けます。

```js
import OpenAI from "openai";

const client = new OpenAI();
let response = await client.responses.create({
  model: "gpt-6.3-astra",
  background: true,
  input:
    "Schedule an 11-week soccer season for 12 teams. Each team plays once a week and faces every other team once. Balance home and away games and check for conflicts.",
  tools: [{ type: "clock" }],
  reasoning: { experimental: { persistent: { deadline: "24h" } } },
});
```

## なぜ重要か

値段を変えずに、UI の見た目とコーディングの両方を上げてきました。Datadog のエンジニアは「同等のモデルの半分近くのトークンで同じかそれ以上の結果に届く」と述べており、実際の費用はさらに下がる可能性があります。デザインの細部を詰める作業や、既存のプロジェクトの書き方に合わせた実装を試す価値はあります。（編集部の視点）

動画を直接理解できるので、画面録画を渡して「この操作で崩れるのはどこか」を聞くような使い方も考えられます。UI のバグ報告や E2E テストの録画の確認に役立つかもしれません。（編集部の視点）

ただし OpenAI 自身が、一部の評価で「警告を無視して先へ進む」「頼まれた以上のことをする」傾向が増えたと認めています。重大度の低い行動が中心とのことですが、Codex で自動実行させる範囲は、しばらく狭めに保つのが安全です。（編集部の視点）

## 反応・論点

- **公式発表の反響**: OpenAI の発表投稿は、日本時間12日8時の時点で約4万8,000いいね、引用は約4,100件です
- **好意的な声**: Every の Dan Shipper 氏は「GPT-6.2 Astra から大きく前進した。速くて信頼でき、安く、すぐ作業に取りかかる」という趣旨のコメントを寄せています（OpenAI の発表記事）
- **利用枠への警戒**: 一方で X では、「GPT-6.2 Astra よりトークンを5割多く使うので、$20 のプランではかえって使える量が減る」として、Codex で使うのを控えるよう呼びかける投稿も広がっています（個人の測定にもとづく主張で、OpenAI は確認していません）
- **安全面**: Preparedness Framework の評価は GPT-6.2 Astra と同じで、サイバーが Critical、生物・化学と AI の自己改良が High です

## 参考リンク

- OpenAI: [Introducing GPT‑6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)
- OpenAI API: [GPT-6.3 Astra Model](https://developers.openai.com/api/docs/models/gpt-6.3-astra)
- OpenAI API: [Persistent reasoning](https://developers.openai.com/api/docs/guides/persistent-reasoning)
- OpenAI API: [Pricing](https://developers.openai.com/api/docs/pricing)
- X: [@OpenAI の発表投稿](https://x.com/OpenAI/status/2131466959531442389)
- X: [@OpenAI のフロントエンド改善の投稿](https://x.com/OpenAI/status/2131479048404742555)
- X: [Codex での利用を控えるよう呼びかける投稿（@shownotover）](https://x.com/shownotover/status/2131477888826548228)

## 関連動画

**動画:** 確認できた関連動画はありません（動画なし）。
