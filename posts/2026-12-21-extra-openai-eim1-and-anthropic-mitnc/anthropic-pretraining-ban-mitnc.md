---
title: Anthropic が次世代 Claude Opus で外部の LLM 事前学習研究を禁止へ――開発者の反発が爆発、「MIT + NO CLAUDE（MITNC-1.0）」ライセンスと解約運動が急拡大
date: 2026-12-21
order: 2
teaser: Anthropic が次世代 Opus から外部ユーザーによる LLM 事前学習研究をブロックし、社内研究モデルのみ対象外とする方針を発表。12月20〜21日にかけ、Hacker News で解約宣言が1,300ポイント超の首位となり、Anthropic だけを除外する「MITNC-1.0」ライセンスも X で2,600件超の話題となっています。
cover: /images/2026-12-21-extra-openai-eim1-and-anthropic-mitnc/anthropic-pretraining-mitnc-hero.jpg
cover_caption: Anthropic が2026年12月18日に公開した公式記事「Expanding our safeguards on AI research」のヘッダー画像（画像: [Anthropic](https://www.anthropic.com/news/expanding-safeguards-ai-research)）
---

Anthropic が次世代の Claude Opus モデルから、外部ユーザーによる LLM（大規模言語モデル）の事前学習研究をブロックすると発表したことに対し、2026年12月20日〜21日（日本時間）にかけて開発者コミュニティの反発が一気に爆発しました。Hacker News では高額課金ユーザーによる解約宣言記事が1,300ポイント超で首位に立ち、Anthropic だけを権利対象から除外する独自ライセンス「**MITNC-1.0**」まで登場しています。

## 背景

発端は2026年12月18日、Anthropic の共同創業者で Responsible Scaling Officer を務める Sam McCandlish 氏が公開した公式ブログ記事「Expanding our safeguards on AI research」です。AI 自身がより少ない計算資源で高性能なモデルを訓練するアルゴリズム（同社は **compute multipliers: CMs** と呼ぶ）を発見できるようになっており、公開モデルがその発見を加速させるリスクを抑える必要があると主張しました。

## 何が起きたか

Anthropic が明らかにした制限の内容は次の2本柱です。

- **次世代 Opus からのリクエストブロックとフォールバック**: 次の Opus モデル以降、モデルサイズを問わず「LLM の事前学習データ、トークナイザー、モデルアーキテクチャ、オプティマイザー、スケーリング」に関する作業を全ユーザー既定でブロックします。ブロックはユーザーに可視化され、アプリでは旧バージョンの Claude へ自動フォールバック（API はオプトイン）する仕組みです。強化学習（RL）やカーネル開発の多くは今回は対象外ですが、将来的な追加も見込んでいます。
- **学習段階での能力抑制**: 2026年11月の Claude Fable 5.2 以降、公開モデルの学習方法そのものを調整し、事前学習手法・AI アーキテクチャ・カーネル開発における能力向上を Claude Opus 5.5 付近で抑える措置をとっていたことも明かしました。

Anthropic はその理由として「安全策のない危険なモデルの拡散」「人間が制御できない知能爆発ループ」「中国など権威主義国家のキャッチアップ防止」の3点を挙げています。一方で、**Anthropic 自身の社内研究モデルにはこれらの制限をかけない**と明記しました。また、今年6月にユーザーへ知らせず回答品質を下げる「見えないセーフガード」を一度導入していたことも認め、「不可視にしたのは誤りだった」と振り返っています。

これに対し、12月20日夜〜21日（日本時間）にかけて開発者の反発が急拡大しました。2024年3月以降に Claude へ累計5,945.90ドルを課金してきたという開発者が公開した「**Goodbye, Anthropic**」（verne.sh）は、全 Claude Ultra 契約の解約を宣言し、日本時間21日朝に Hacker News で1,300ポイント・630コメント超の1位に浮上。さらに GitHub 上では、MIT ライセンス同等の許諾を一般開発者へ与えつつ **Anthropic, PBC とその関連会社・クローラー・学習パイプライン・社内研究モデルのみを明示的に除外する**「MIT + NO CLAUDE License（`MITNC-1.0`）」が公開され、EU DSM 指令4条(3)に基づく TDM（テキスト・データマイニング）権利留保も盛り込まれました。

## なぜ重要か

Anthropic は「一般的なコーディングや LLM 以外の機械学習（金融モデル、推薦システム、不正検知など）はブロック対象ではない」と説明しており、通常の React や TypeScript を使ったフロントエンド開発が直接止まるわけではありません。しかし（編集部の視点）、現場のテックリードにとっては2つの実務的な示唆があります。

1つは**特定 AI ベンダーへの過度な依存リスク**です。今回の発表では「6月に不可視の品質低下ガードを入れていた」事実や、誤検知による正当な作業のブロック可能性も認められており、モデル側のポリシー変更でワークフローが突然揺らぐリスクを織り込んだマルチモデル設計の重要性が増しています。もう1つは **OSS ライセンス監査への影響**です。`MITNC-1.0` のような特定企業排除型ライセンスは OSI 承認のオープンソースではなく、今後一部パッケージに波及した場合、CI でのライセンスチェック（SPDX 検証など）で引っかかる可能性があります。

## 反応・論点

X では12月20日〜21日の24時間で Anthropic の事前学習制限・MITNC 関連の投稿が4,000件を超え、`MITNC` 単体でも2,600件以上の投稿が飛び交いました。「自社モデルだけは上限なしにして外部研究者の梯子を外している（pulling up the ladder）」「シリコンバレーの1企業に何を探求してよいか決めさせない」といった批判が相次ぎ、Anthropic が12月18日に公開した独自言語「Rattle」のリポジトリに全コード削除を求める抗議 PR が集まるなど、開発者との信頼関係に大きな亀裂が生じています。

## 参考リンク

- [Expanding our safeguards on AI research — Anthropic](https://www.anthropic.com/news/expanding-safeguards-ai-research)
- [Goodbye, Anthropic — verne.sh](https://verne.sh/goodbye-anthropic/)
- [the-shop/mitnc（MIT + NO CLAUDE License / MITNC-1.0）— GitHub](https://github.com/the-shop/mitnc)
