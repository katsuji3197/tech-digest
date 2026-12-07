---
title: Amazon、初のオープンウェイトモデル「Ergo」を公開――1.1兆パラメータの MoE、米国製オープンモデルでコーディング首位をうたう
date: 2026-12-01
order: 1
teaser: 総パラメータ1.1兆・アクティブ550億の MoE で、100万トークンの文脈に対応。重みは Hugging Face で商用利用でき、Bedrock では入力100万トークン1ドル・出力3ドル、毎秒400トークン超で動きます。最新のクローズドモデルにはまだ届きません。
cover: /images/2026-12-02-extra-amazon-ergo/ergo-hero.jpg
cover_caption: Amazon の発表ページのアイキャッチ画像（画像: [About Amazon](https://www.aboutamazon.com/amazon-ergo)）
---

Amazon は米国時間12月1日（日本時間2日未明）、ラスベガスで開催中の AWS re:Invent 2026 で、**自社初のオープンウェイト AI モデル「Amazon Ergo」** を発表しました。ソフトウェア開発と、長時間かかるエージェント的な作業に特化したモデルで、重みは **Hugging Face で公開**、商用製品への組み込みも認めています。同時に Amazon Bedrock でも提供を始めました（About Amazon、AWS）。

## 背景

Amazon はこれまで自社モデル Nova でクローズドモデルの先頭集団と正面から競う戦略をとってきましたが、GeekWire によると AWS の Matt Wood 氏は「Nova はもうフロンティアモデルではない」と認めています。Ergo は、AI モデルとチップのチームを Peter DeSantis 上級副社長の下にまとめた再編後、11か月前に始めた新しい開発ラインの最初のモデルです（GeekWire）。高性能なオープンモデルは Moonshot AI（Kimi）や DeepSeek など中国勢が先行しており、Wood 氏は「競争力のある米国製のオープンウェイトモデルが今は実質ない」と語っています（GeekWire）。

## 何が起きたか

- **規模と構成**: 総パラメータ **1.1兆**、1トークンあたりに使うのは **550億** の MoE（各層256エキスパートから8個＋共有1個）。文脈長は **100万トークン**、最大出力は12.8万トークン。入出力はテキストのみで、画像は読めません（Hugging Face モデルカード）。
- **性能**: DeepSWE 74.2%、FrontierSWE v2 31.5%、Terminal-Bench 4.0 46.2%。Amazon は「報告した7つのコーディング指標すべてで米国製オープンモデルの首位、全オープンモデルの中でも1位か2位」としています。ただし DeepSWE や Terminal-Bench 4.0 では Kimi K3.1 Pro が上で、社内の実務タスク評価（FMR-Bench AI SWE）でも Ergo の65.4に対し Opus 5.5 は85.3、GPT-6 Astra は80.8と、**最新のクローズドモデルには届いていません**（About Amazon）。
- **速さと料金**: Bedrock では自社チップ Trainium3 上で **毎秒400トークン超**。料金は100万トークンあたり **入力1ドル、キャッシュ入力0.03ドル、出力3ドル**（グローバルのクロスリージョン推論の場合）。DeSantis 氏は導入価格ではないと明言しました（About Amazon、GeekWire）。同時発表の推論システム **Trainium3SR** と組み合わせた「ターボモード」は毎秒2,200トークンで、限定プレビュー・料金は未定です。
- **使い方**: 重みは MXFP4（626GB）、MXFP8、BF16 の3種。SGLang と vLLM が初日から対応します。Bedrock のモデル ID は `amazon.ergo-1.0` で、Responses／Chat Completions（OpenAI 互換）、Converse、InvokeModel の各 API に対応。東京・大阪リージョンからはグローバルのクロスリージョン推論で使えます（AWS ドキュメント）。Claude Code（LiteLLM プロキシ経由）、Codex、Kiro、OpenCode と組み合わせられるとしています。
- **ライセンス**: 独自の「Amazon Ergo Open-Weights License」。無償で改変・再配布・商用利用ができますが、**推論 API などを第三者に提供する事業で年間売上が2,000万ドルを超える場合は Amazon との別契約が必要** です。自社サービスの機能として組み込むだけなら対象外です（Hugging Face のライセンス）。

## なぜ重要か

コーディングエージェントの裏側のモデルを「自分で持てる」選択肢が、米国の大手から出てきた意味は大きいです。社外に出せないコードを扱うチームでも、Bedrock のデータ非保持か自前ホストで、Claude Code や Codex のような使い慣れたハーネスのままモデルだけ差し替えられます。一方で、自前ホストには MXFP4 でも626GBの重みを載せる GPU が要り、現実的には Bedrock 経由が中心になりそうです。料金は最新のクローズドモデルよりかなり安いので、「難しい設計は Claude や GPT、量の多い実装やリファクタは Ergo」という使い分けの候補になります（編集部の視点）。

## 反応・論点

- GeekWire によると、基調講演でオープンウェイトの発表は最も大きな歓声を浴びた場面の一つでした。Wood 氏は、公開ベンチマークに合わせ込む「ベンチマキシング」を批判し、「すべての公開ベンチマークで1位である必要は感じていない」と述べています（GeekWire）。
- TechCrunch は、Ergo が Amazon のチップに最適化されているため、自前のインフラで同じように動かすのがどこまで容易かは「当初は少し不透明」と指摘。AWS の Ron Diamant 氏は、社内でも「Claude を使いたい場面と、時間とコストを優先して Ergo を使う場面がある」と語っています（TechCrunch）。
- X では「Ergo」が世界と日本のトレンドに約1.5万件で入り、関連投稿は日本時間2日未明から1時間あたり2,000件を超えました（X のトレンドと投稿数カウント）。

## 参考リンク

- [About Amazon: Introducing Amazon Ergo: A fast, cost-effective open-weights model](https://www.aboutamazon.com/amazon-ergo)
- [Hugging Face: Amazon-FMR/Ergo（モデルカード）](https://huggingface.co/Amazon-FMR/Ergo)
- [Hugging Face: Amazon Ergo Open-Weights License](https://huggingface.co/Amazon-FMR/Ergo/blob/main/LICENSE.md)
- [AWS ドキュメント: Amazon Ergo-1.0 - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html)
- [AWS What's New: Amazon Ergo open weight foundation model is now available on Amazon Bedrock](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/)
- [TechCrunch: Amazon releases its first open-weight model, Ergo, to protect enterprise 'exhaust'](https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/)
- [GeekWire: Amazon shifts AI strategy with new open-weights Ergo model and faster Trainium3SR system](https://www.geekwire.com/2026/amazon-shifts-ai-strategy-with-new-open-weights-ergo-model-and-faster-trainium3sr-system/)

**動画:** 確認できた関連動画はありません（動画なし）。
