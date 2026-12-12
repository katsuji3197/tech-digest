---
title: X で話題の「Freehand」――Microsoft Research の“何も決めない”エージェントハーネス、bash 1本と約200語のプロンプトで Codex や Claude Code を上回る
date: 2026-12-06
order: 2
teaser: AI エージェントに渡す道具は bash だけ、プロンプトは約200語、記憶の整理もモデル任せ。Microsoft Research が MIT ライセンスで公開した Freehand が、各社純正のハーネスより高得点・低コストだったという論文とともに、開発者のあいだで「Bitter Lesson がハーネスにも来た」と話題になりました。
cover: /images/2026-12-12/freehand-hero.png
cover_caption: Freehand のプロジェクトページの OG 画像。「From Crutch to Cage（松葉杖から檻へ）」と論文の著者名が並ぶ（画像: [Microsoft Research / Freehand](https://microsoft.github.io/FreeHand/)）
---

Microsoft Research アジアと西安交通大学・浙江大学・復旦大学の研究者が、AI エージェントの「ハーネス」**Freehand** を GitHub（microsoft/FreeHand）で公開しました。論文は12月1日付で arXiv に出ており、最初のリリース v0.1.0 は日本時間12月3日です。X では Freehand に触れた投稿が12月5日からの1週間で約2,700件、最も多かった7日は約950件でした（X の投稿数集計、UTC の日付）。

## Freehand とは

ハーネスとは、モデルの外側でコマンドを実行させたり、プロンプトや記憶を管理したりするソフトのことです。Codex や Claude Code は、細かいルールを書いたシステムプロンプト、20以上の決まった道具、一定の量で自動的に要約する仕組みなどを持っています。Freehand はこれを逆にし、「モデルにシェルと自分の記憶と計器を渡し、あとは全部任せる」という1つのルールで作られています。

![主流のハーネスと Freehand の構成の比較図](/images/2026-12-12/freehand-2.png "左が主流のハーネス（詳細な指示、20以上の道具、自動要約）、右が Freehand（約200語の説明、bash 1本、モデル自身による履歴の整理）（画像: [microsoft/FreeHand](https://github.com/microsoft/FreeHand)）")

## 何ができるか

- **約200語の説明だけ**: ルールやワークフローは書かず、実行環境の説明だけを渡します。最初にモデルが見るのは約0.35Kトークンと道具1つです。
- **道具は `bash` 1本**: タイムアウトもモデルが決め、必要なスクリプトはモデルが自分で書きます。
- **記憶をモデルが整理**: 自動要約は既定でオフで、モデルが会話履歴を自分で削ります。毎ターン、コンテキスト量・トークン・費用・経過時間の「計器」が見えます。
- **人間側の画面**: ターミナル、ブラウザ（`freehand web`）、ベータのデスクトップアプリがあり、ACP でエディタからも使えます。

## なぜ話題か

論文では、5つのベンチマークと3つのモデル系列の計11の設定すべてで、各社純正のハーネス（Codex、Claude Code、Gemini CLI）を上回りました。平均で5.1ポイント高く、費用は45％低いとしています。たとえば Terminal-Bench 4 の Claude Opus 5.5 では、Freehand が61.9％・1タスク3.38ドル、Claude Code が54.9％・4.91ドルでした。同じ週に Anthropic も、古いモデル向けに足した検証や制約が新しいモデルではコストを増やすだけだという記事「Unhobbling agent harnesses」を公開し、両方を並べた @cyrusasg 氏の投稿は約14万回表示されました。

## 使い方

README にある手順です。macOS と Linux（Windows は WSL2）で動き、PyPI からも入れられます（Python 3.10以上）。

```bash
pip install freehand-ai
# or: uv tool install freehand-ai
```

```bash
freehand login            # Continue with ChatGPT (Plus or Pro); or an API key: freehand login openai | anthropic
cd your/project
freehand                  # interactive session in this directory
freehand -p "fix the failing test"   # headless: activity on stderr, the final summary on stdout
```

OpenAI と Anthropic のほか、Amazon Bedrock、Azure、Vertex AI、OpenAI 互換 API にもつなげます。

## 料金・ライセンス

Freehand 自体は **MIT ライセンス** で無料です。モデルの利用料は、ChatGPT の契約か各社の API キー側で払います。

## 注意点・制限

- まだ **アルファ** で、**サンドボックスも承認プロンプトもありません**。コマンドは自分の権限でそのまま実行されるため、信頼できないコードではコンテナか VM を使うよう公式が求めています。
- 弱いモデルでは結果が逆転します。Terminal-Bench 4 では GPT-6 Sol、Claude Sonnet 5.5、DeepSeek V4.1 Flash のいずれも、純正ハーネスのほうが高得点でした。
- 数値は著者による報告で、独立した再現ではありません。

## 類似との違い

比較対象には軽量なハーネスの Pi も含まれ、README によると Freehand は Pi、OpenCode、DeepSeek Harness、bash だけの mini-swe-agent も上回りました。（編集部の視点）Claude Code や Codex が「安全に任せられる完成品」だとすると、Freehand は「強いモデルにどこまで任せられるか」を測る実験台に近い存在です。チームで使うなら、権限の境界は外側で必ず作る前提になります。

## 参考リンク

- [GitHub: microsoft/FreeHand](https://github.com/microsoft/FreeHand)
- [Microsoft Research: Freehand: The Bitter Lesson Comes to Agent Harnesses（プロジェクトページ）](https://microsoft.github.io/FreeHand/)
- [arXiv: Freehand: The Bitter Lesson Comes to Agent Harnesses](https://arxiv.org/abs/2612.02442)
- [PyPI: freehand-ai](https://pypi.org/project/freehand-ai/)
- [Claude: Unhobbling agent harnesses](https://claude.dev/blog/unhobbling-agent-harnesses)
- [X: Cyrus（@cyrusasg）「harness engineering is converging to the bitter lesson」](https://x.com/cyrusasg/status/2130429874271895705)

## 関連動画

[![YouTube: Microsoft's Freehand: A Bash-Only Agent Beats Codex and Claude Code（TalkTensors: AI Podcast Covering ML Papers）](/images/2026-12-12/yt-xwEYrv1fjgc.jpg "Microsoft's Freehand: A Bash-Only Agent Beats Codex and Claude Code — TalkTensors: AI Podcast Covering ML Papers（YouTube, 2026年12月4日 米国時間）")](https://www.youtube.com/watch?v=xwEYrv1fjgc)
