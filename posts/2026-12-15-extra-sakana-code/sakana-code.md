---
title: 【号外】Sakana AI がコーディングエージェント「Sakana Code」をオープンソースで公開――既定モデルは新しい「Fugu Max v2」、入力100万トークン1ドル
date: 2026-12-15
order: 1
teaser: Sakana AI が、コアと CLI を Apache 2.0 で公開したコーディングエージェント「Sakana Code」と、複数のモデルを束ねるオーケストレーションモデル「Fugu Max v2」を発表しました。制御ループやツール、UI をプラグインで差し替えられ、システムプロンプトも書き換えられます。macOS アプリと macOS・Linux 向け CLI で、Windows は未対応です。
cover: /images/2026-12-15-extra-sakana-code/sakana-code-hero.png
cover_caption: Sakana AI の発表ブログ「Sakana Code and Fugu Max v2」のトップ画像（画像: [Sakana AI](https://sakana.ai/sakana-code-release/)）
---

Sakana AI は日本時間15日午前（公式 X の告知は10時43分）、コーディングエージェント **「Sakana Code」** と、その既定モデルとなるオーケストレーションモデル **「Fugu Max v2」** を公開しました。コアと CLI は **Apache 2.0** で GitHub に公開され、macOS アプリと macOS・Linux 向け CLI で使えます。

## 背景

Sakana Fugu は、複数の AI モデルを編成して1つのモデルとして API 提供するものです。これまで主に Codex や Claude Code 上で使われてきたため、Fugu に合わせたハーネスとして作り、社内で日常的に使ってきたのが Sakana Code です。

## 何が起きたか

- **できること**: 指示に応じてコードを分析して差分を提案し、許可を得てコマンドを実行します。資料や Google Drive のファイルから出典付きレポートも作れます。
- **拡張性**: コアは Rust 製ライブラリ（`sakanacode-core`）。制御ループ、ツール、ミドルウェア、UI をプラグインで差し替えられ、システムプロンプトも設定画面で書き換えられます。
- **権限**: Read Only、Workspace Write（既定）、Full Access の3モード。
- **Fugu Max v2**: 多様なモデルを束ねて作業ごとに割り振り、障害時は応答途中でも別モデルに切り替えます。

### 使い方

README の手順です（`cargo install sakanacode` も可）。

```sh
curl -fsSL https://dl.code.sakana.ai/cli/install.sh | sh
sakana login
sakana
```

SSH 先では `sakana login --manual` か環境変数 `SAKANA_API_KEY` を使います。

### 料金・ライセンス

アプリと CLI は無料で、モデル利用分のみ従量課金です。Fugu Max v2 は100万トークンあたり**入力1.00ドル、出力4.50ドル、キャッシュ入力0.10ドル**（v1は2ドル／6ドル）。2027年1月31日23:59（JST）まで先着5,000アカウントに **10ドル分のクレジット**を付与します。

![Sakana Code と Codex、Pi のハーネス比較](/images/2026-12-15-extra-sakana-code/sakana-code-2.png "ハーネス比較の要約。白抜きが high、塗りつぶしが xhigh。Sakana AI による計測（画像: [Sakana AI](https://sakana.ai/sakana-code-release/)）")

## なぜ重要か

公式 FAQ は Codex や Claude Code との違いを、**Fugu Max 向けのハーネス**であること、オープンソースであること、権限をローカルで設定できることとしています。同社の比較では5ベンチマーク平均で Sakana Code + Fugu Max v2（xhigh）が75.4%（タスクあたり0.57ドル）と、Codex や Pi との組み合わせを上回りました。

システムプロンプトまで差し替えられるので、デザインシステムの規約をハーネスに組み込む実験がしやすそうです（編集部の視点）。

## 注意点・制限

- **Windows は未対応**。
- ベンチマークは**Sakana AI による計測**で、他社モデルは公開値の引用です。SWE-PolyBench Verified は一部でエージェントが正解パッチを取得したため平均から外しています。
- 個人情報や金融情報を渡さないよう求めています。入出力は既定で学習に使われ得ます（オプトアウト可）。
- コアと CLI は「実験的なソフトウェア」です。

## 参考リンク

- [Sakana AI: Sakana Code and Fugu Max v2: Closing the Loop for Evolving Agents](https://sakana.ai/sakana-code-release/)
- [Sakana AI: Sakana Code](https://sakana.ai/code/)
- [GitHub: SakanaAI/SakanaCode](https://github.com/SakanaAI/SakanaCode)
- [Sakana AI: Sakana Fugu](https://sakana.ai/fugu/)
- [Sakana API Platform: Pricing](https://console.sakana.ai/pricing)
- [X: Sakana AI（@SakanaAILabs）の発表投稿](https://x.com/SakanaAILabs/status/2132653434994331760)

**動画:** 確認できた関連動画はありません（動画なし）。
