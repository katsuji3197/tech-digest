---
title: Thinking Machines Lab、リアルタイム対話 AI「Inkling Interaction」を限定公開――会話しながら並列で検索・構築・MCP 制御
date: 2026-12-17
order: 6
teaser: ミラ・ムラティ氏率いる Thinking Machines Lab が、音声・映像・画面共有を常時見守りつつ裏でエージェント作業を並列実行する新モデルを米国向けプレイグラウンドで公開しました。
cover: /images/2026-12-19/inkling-hero.jpg
cover_caption: Inkling Interaction の公式発表イメージ（画像：Thinking Machines Lab）
---

元 OpenAI CTO のミラ・ムラティ氏が率いる **Thinking Machines Lab（TML）** は2026年12月17日、音声・映像・画面共有を通じて人間とリアルタイムに協働する AI モデル **「Inkling Interaction」** の限定プレビューを公開しました。米国ユーザー向けの無料 Web プレイグラウンドで試用できるほか、開発者向け **Interaction API のウェイトリスト**も開放されています。

[![YouTube: Inkling Interaction | Thinking Machines（Thinking Machines Lab）](/images/2026-12-19/yt-fB_W1gU6L-4.jpg "Inkling Interaction | Thinking Machines — Thinking Machines Lab（YouTube, 2026年12月17日）")](https://www.youtube.com/watch?v=fB_W1gU6L-4)

## 背景

従来の音声・マルチモーダル AI の多くは、ユーザーの発話が終わってから推論し、返答を返す「ターン制」や、外部のオーケストレーション層で音声認識・LLM・ツール実行を繋ぐ構成が中心でした。TML は2026年5月に「インタラクションそのものを外部の足場（scaffolding）ではなくモデル内部に組み込む」という研究プレビューを発表しており、今回の公開はその約7カ月越しの一般体験版となります。

## 何が起きたか

公式発表によると、Inkling Interaction の中核は次の2つの設計にあります。

1. **インタラクション自体の知能（いつ話し、いつ黙るか）**：モデルが常時オンでユーザーの視界・発話・操作を追い続け、文脈に応じて先回りして助言したり、間違いを指摘したり、逆に邪魔せず黙って見守ったりします。デモでは、Brilliant の学習チューター「Koji」が生徒の計算ミスを見て的確なタイミングで介入する例や、医療支援の Abridge が診察前はブリーフィングしつつ診察中は静かにメモを取り、呼ばれた時だけ応答する例が示されました。
2. **並列出力（Parallel Output）**：会話のメインストリームを止めずに、検索やコード生成、UI 構築などのエージェントタスクを別ストリームへフォーク（分岐）し、完了した結果をメインの会話へ合流させます。プレイグラウンドのデモでは、ユーザーが声に出してアイデアを話す横で、モデルが会話しながら同時にグラフ・3D モデル・Web ページを構築する様子が公開されています。

さらに、**MCP（Model Context Protocol）経由でリアルタイムにツールを能動呼び出し**できる点も特徴で、2人の人物の動きに合わせて小型ロボットを即座に制御するデモも披露されました。現在、Interaction API は一部のデザインパートナーに開放されており、今後広く提供する予定としています。

## なぜ重要か

フロントエンドやプロダクト開発の視点では、チャット欄にプロンプトを打って数秒〜数十秒待つ「非同期のチャット UI」から、**画面共有と音声を常時繋ぎながら裏で UI やコードが並列に組み上がる「常時接続・マルチストリーム UI」**への変化が現実味を帯びてきました（編集部の視点）。MCP をリアルタイム制御のインターフェースとして組み込んでいる点も、既存の Web アプリやツール群を音声・映像ネイティブな体験へ拡張する設計パターンとして注目されます。

## 反応と論点

TechCrunch は「春に約束した小さな公約を約7カ月越しで果たした」と報じ、X でも「会話しながら裏で Web ページや 3D モデルを同時生成する並列出力が新しい」「Google の Gemini Live 系や OpenAI のリアルタイム機能と真っ向から競うモデル」と注目を集めました。一方で、現時点のプレイグラウンドは米国限定であり、API の一般公開時期や料金体系、常時オンで画面・音声を扱う際のプライバシー・遅延耐性が実用フェーズの論点になりそうです。

## 参考リンク

- [Introducing Inkling Interaction — Thinking Machines Lab](https://thinkingmachines.ai/news/inkling-interaction/)
- [Inkling Interaction 公式デモ動画（YouTube）](https://www.youtube.com/watch?v=fB_W1gU6L-4)
- [Thinking Machines launches its real-time AI model in limited preview — TechCrunch](https://techcrunch.com/2026/12/17/thinking-machines-launches-its-real-time-ai-model-in-limited-preview-about-seven-months-after-first-showing-it/)
