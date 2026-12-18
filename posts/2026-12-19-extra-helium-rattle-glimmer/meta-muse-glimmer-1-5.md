---
title: Meta がローカル実行向けオープンモデル「Muse Glimmer 1.5」を公開――32GB の Mac で動く 30B、Terminal-Bench で Claude Haiku 5.5 超え
date: 2026-12-19
order: 3
teaser: Meta が Apache 2.0 で公開した 30B 密モデル「Muse Glimmer 1.5」が X で世界的トレンドに。M4/M5 Mac や単一 RTX 4090 でオフライン動作し、DeepSWE v1.1 は 74.1、Terminal-Bench 4.1 は 34.9 と Haiku クラスに迫る。
cover: /images/2026-12-19-extra-helium-rattle-glimmer/muse-glimmer-hero.jpg
cover_caption: Meta Research が公開した「Muse Glimmer 1.5」の公式ビジュアル（画像: [Meta Research](https://research.meta.ai/blog/muse-glimmer-1-5)）
---

Meta は2026年12月18日（UTC 21:46、日本時間19日 06:46）、ローカル環境でのコーディングとエージェント実行に特化した 300億パラメータ（30B）のオープンウェイトモデル **Muse Glimmer 1.5** を公開しました。ライセンスは商用利用しやすい **Apache 2.0** で、32GB メモリ搭載の Apple M4 / M5 Mac や単一のコンシューマー向け GPU（RTX 4090 / 5090 など）でオフライン動作します。公開直後から X のグローバルトレンドに入り、ローカル LLM 派の開発者を中心に急速に注目を集めています。

## 背景

クラウド API の軽量モデルが安くなったとはいえ、社外秘リポジトリの解析や機内・オフライン環境での開発、あるいはサブエージェントの大量実行では「手元の Mac や1枚の GPU で実用的に動くモデル」への需要が根強くあります。4カ月前に出た前作 Muse Glimmer 1.0 はアーキテクチャこそ軽量だったものの、コーディング系ベンチマークでは厳しい結果にとどまっていました。

## 何が起きたか

Meta Research の公式ブログおよび The New Stack の報道によると、Muse Glimmer 1.5 は 1.0 と同じ 30B 密（dense）マルチモーダルアーキテクチャを維持しつつ、画像・動画入力に対応したままコーディングとエージェント性能を劇的に底上げしています。

- **ベンチマークの大幅な跳躍（xhigh 設定）**:
  - **DeepSWE v1.1**: **74.1**（1.0 の 4.4 から急伸、Qwen4-35B-A3B の 63.0 を上回る）
  - **Terminal-Bench 4.1-AA**: **34.9**（1.0 は 0.5。The New Stack によれば Claude Haiku 5.5 の 33.3 や GPT-6 Luna の 12.6 を上回る）
  - **FrontierCode-AA 2.0**: **26.2**（1.0 は 1.3、GPT-6 Luna は 25.2）
  - **AutomationBench-AA**: **65.0**（1.0 は 6.8）、**OSWorld v2.1**: **32.1**（1.0 は 1.9）
  - **Artificial Analysis Intelligence Index v5.0.2**: xhigh で **34**（40B 未満クラスで首位級）
- **ローカル推論速度と投機的デコーディング**: Apple **M5 Max** で約 **50トークン/秒**、Nvidia **RTX 5090** で約 **250トークン/秒**（128,000トークン入力時でも160〜180トークン/秒）を想定。高速化のため、投機的デコーディング用の小型ドラフトモデル **DFlash-2**（約1.8〜1.9GB）も同時公開されました。
- **ランタイム対応**: 専用のオープンソース推論パッケージ **`muse-inference`** を GitHub で公開したほか、**llama.cpp**、**ExecuTorch**、**vLLM**、**SGLang**、**TorchTitan** に対応します。

## 導入方法とライセンス

ウェイトは **Apache 2.0** で、Meta 開発者ポータルおよび Hugging Face から取得できます。GGUF 版（INT4 量子化モデル 15.7 GB、ビジョンプロジェクタ 1.7 GB、DFlash-2 ドラフトモデル 1.9 GB）は Hugging Face CLI（`pip install -U huggingface_hub`）で次のようにダウンロードできます。

```sh
hf download meta-models/Muse-Glimmer-1.5-30B-GGUF --local-dir ./muse-glimmer-1.5-gguf
```

このほか BF16 版（`meta-models/Muse-Glimmer-1.5-30B`、59.6 GB）や NVFP4 版（`meta-models/Muse-Glimmer-1.5-30B-NVFP4`）も用意されています。`muse-inference` を使う場合は環境に合ったエクスポートが自動取得されます。

## なぜ重要か

「32GB の Mac でオフライン動作する Apache 2.0 モデルが、Terminal-Bench で Claude Haiku 5.5 と張り合う」という到達点は、ローカル開発の選択肢を一段引き上げます（編集部の視点）。画像や動画もネイティブに扱えるため、フロントエンド開発で UI スクリーンショットや操作録画をローカルに閉じたまま解析させたり、API 課金を気にせず手元の検証ループを回したりする用途で試す価値が高いリリースです。なお、GGUF 一式だけでも約 19 GB のディスク容量を要し、32GB RAM 環境では他アプリとのメモリ競合に注意が必要です。

## 参考リンク

- [Muse Glimmer 1.5: Pushing the Frontier of Local Agentic Models（Meta Research 公式ブログ）](https://research.meta.ai/blog/muse-glimmer-1-5)
- [Get the model — Muse Glimmer 1.5（Meta Model API ドキュメント）](https://dev.meta.ai/docs/muse-glimmer/get-the-model)
- [Meta’s Muse Glimmer 1.5 lets you run a Haiku-level coding model locally on your Mac（The New Stack）](https://thenewstack.io/meta-muse-glimmer-1-5-local/)
