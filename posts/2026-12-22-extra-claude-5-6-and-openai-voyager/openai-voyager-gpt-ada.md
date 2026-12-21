---
title: OpenAI が限定パートナー向け「OpenAI Voyager」と未公開モデル「GPT-Ada」を発表――RISC-V CPU 設計や2日での JS エンジン構築を実証
date: 2026-12-22
order: 2
teaser: OpenAI が企業・研究機関向けに開発中フロンティアモデルを提供する「Voyager」を開始。初の搭載モデル GPT-Ada は 64bit RISC-V コア設計や GPU カーネル最適化、独自 JS エンジン構築などの成果を示した。
cover: /images/2026-12-22-extra-claude-5-6-and-openai-voyager/openai-voyager-hero.jpg
cover_caption: OpenAI Voyager の公式キービジュアル（画像: [OpenAI](https://openai.com/index/voyager/)）
---

OpenAI は米国時間2026年12月21日（日本時間12月22日未明）、選定した企業や研究機関に開発中の次世代フロンティアモデルを提供する新プログラム「**OpenAI Voyager**」を発表した。最初のモデルとして「**GPT-Ada**」を投入し、AMD、Shopify、Epic Games、Higgsfield、Diode Computers などが初期パートナーとして名を連ねている。

## 背景

フロンティア AI ラボ各社は、既存ベンチマークが飽和しつつあるなかで、現実世界の最難関プロジェクトに次世代モデルを投入する段階に入っている。OpenAI は同日、サイバーセキュリティ特化モデル「GPT-6.2 Cyber」も発表しており、汎用モデルの一斉公開だけでなく、用途やパートナーを絞った段階的展開（iterative deployment）を鮮明にした。

## 何が起きたか

- **OpenAI Voyager の仕組み:** 長年の難題や独自データを持つ企業・研究機関を対象に、一般公開前のモデルへのアクセスや OpenAI 研究者との共同実験を提供する。GPT-Ada は Codex、OpenAI API、パートナー経由で利用でき、企業向けはトークン課金（具体単価は非公開）、その他の利用者は個別交渉となる。
- **64bit RISC-V CPU コアを仕様から設計:** 仕様書のみを与えて高性能 64bit アウトオブオーダー RISC-V（RV64GC）CPU コアのマイクロアーキテクチャ設計と RTL 実装を行わせた検証では、最大推論エフォートで **90%** の設計が面積・性能・正当性の3基準すべてを満たし、シミュレーション上で Linux 起動とメモリテストを通過した。通過した設計の推定スループットはリファレンス比平均 **5.0倍**（GPT-6.3 Astra は 2.1倍、GPT-6.2 Astra は 1.6倍）。SemiAnalysis のチップ設計ベンチマーク GDPx でも **37.1** を記録し、Claude Fable 5.2（15.6）の2倍超となった。
- **GPU カーネル最適化と推論コスト削減:** GPT-Ada のエージェント群は Codex 上の GPT-6.3 Astra のスループットを同等のレイテンシで **30%超** 向上させた。また、Moonshot AI の Kimi K3.1-Pro に対する最適化実験（SemiAnalysis 検証）では、同一トラフィックを処理する1億ドル規模のハードウェア費用を最小 **2,800万ドル** まで圧縮し得る結果を示した。
- **エンジニア1人が2日で独自 JavaScript エンジンを構築:** OpenAI 社内の事例として、Codex チームのエンジニア1人が GPT-Ada を使い、セキュリティとインフラ要件に合わせた独自 JavaScript エンジンを **2日間** で構築したことが明かされた。OpenAI 製品ではモデルがツール呼び出しに JS を書く「Programmatic Tool Calling（Code Mode）」が標準だが、既存エンジンでは待機中プログラムの任意時点での保存・復元ができず、V8 の脆弱性対応も課題だったため、最小限の指示でエージェント群を統率しゼロから実装したという。

## なぜ重要か

（編集部の視点）一般開発者が今すぐ API キーで試せるわけではないものの、Web・フロントエンド領域のエンジニアにとっても「2日で本番準備段階の独自 JS エンジンを1人＋エージェント群で作り上げた」という実績は見逃せない。これまでの AI コーディングが既存フレームワーク上の機能実装やリファクタリング中心だったのに対し、制約と目標を与えて低レイヤーのランタイムやインフラ基盤そのものを設計・実装させる段階に入りつつあることを示している。また、Shopify や Epic Games といったソフトウェア企業が初期パートナーに入っており、開発現場のワークフロー変革がどこまで広がるかも注目点だ。

## 反応・論点

OpenAI の研究者 Noam Brown 氏は SNS で、大学院時代に研究していたポーカーボット構築を GPT-Ada に課したところ、自身が行き詰まりと考えていた方針から洗練された解法を導いたと報告し、「現在のモデルの AI 研究能力は、今年初めに LLM が未解決のエルデシュ問題を解き始めた頃の数学能力に近い」と評した。一方 TechCrunch は、ラボとの協業には将来の競合リスクや知的財産権（IP）の扱いが不透明な点が残ると指摘しており、Anthropic が事前学習研究を制限する方向へ動く中で、各社のフロンティアモデル開放戦略の対比も議論を呼んでいる。

## 参考リンク

- [OpenAI: Introducing OpenAI Voyager](https://openai.com/index/voyager/)
- [TechCrunch: OpenAI wants partners for GPT-Ada, a powerful unreleased AI model](https://techcrunch.com/2026/12/21/openai-wants-partners-for-gpt-ada-a-powerful-unreleased-ai-model/)
- [OpenAI: Introducing GPT-6.2 Cyber and cyber-critical models in Daybreak](https://openai.com/index/introducing-gpt-6-2-cyber/)

**動画:** 確認できた関連動画はありません（動画なし）。
