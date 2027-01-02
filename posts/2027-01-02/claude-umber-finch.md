---
title: "Anthropic、Claude Desktop が端末情報を収集していた非公開テスト「Umber Finch」を削除"
date: 2026-12-29
order: 2
teaser: "Claude Desktopの不正防止テストは、個人向けプランの一部で端末情報を収集していました。現在は停止され、Anthropicは収集データを削除するとしています。"
cover: /images/2027-01-02/claude-umber-finch-hero.jpg
cover_caption: "Claudeのロゴを顔に表示したロボットのイラスト（画像: [The Verge](https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner)）"
---

Anthropicは、デスクトップアプリ「Claude Desktop」で実施していた不正防止テストを終了し、関連するコードを削除しました。文書化されていなかったこの機能は「Umber Finch」と呼ばれ、利用者のコンピューターに関する情報を明確な説明なしに収集していたとして、開発者の間で強い批判を受けました。

## 背景

Anthropicによると、偽アカウントを大量に作って転売するなど、アカウントの不正利用が急増していました。こうした不正を見分けるため、同社は2026年12月にテストを実施しました。

The Vergeによると、この機能を見つけたのは中国の開発者WildVariable氏です。同氏のPCでは153回のネイティブなシステム照会が行われ、136項目のデータを含むレポートが作られました。

## 何が起きたか

Anthropicのヘルプセンターによると、テストは12月15日から27日まで実行されました。対象は、アプリを使うFree、Pro、Max、Ultraアカウントの10%未満です。TeamとEnterprise、APIアカウント、ターミナル版のClaude Codeでは実行されませんでしたが、仕事用の端末で個人アカウントを使っていた場合は対象になり得ました。

- **収集した情報**: 端末識別子、CPUやメモリなどのハードウェア、OSのバージョン、ディスク暗号化やウイルス対策の状態、VPNやプロキシを含む接続方法、タイムゾーンや言語など。端末識別子は、基本的に送信前に端末上でハッシュ化されました。
- **収集していない情報**: チャット、文書、入力した内容は読んでいないと説明しています。
- **対応**: すべての利用者に対して停止し、収集したデータを削除しています。残った無効なコードは、Claude Desktopを最新版に更新すると削除されます。安定版では20.3155.2が修正を含むバージョンです。

iOSとAndroidのアプリにも同様のテストに関するコードがあり、こちらも停止されています。

## なぜ重要か

（編集部の視点）開発者は、ソースコードや認証情報があるPCでAIツールを日常的に使っています。Electronなどでデスクトップアプリを作るチームにとっても、外部の検証なしに配布されるテレメトリーの範囲を、目的ごとに明示する必要があることを示した事例です。社内で個人プランのClaude Desktopを使っている場合は、更新状況を確認しておくとよいでしょう。その後に公表された別の問題は、[1月2日のSiftに関する号外](/posts/2027-01-02-extra-anthropic-sift/anthropic-sift/)で既報です。

## 反応・論点

Anthropicは、コードがテストに必要な範囲より広く、収集しなかったデータにもアクセスできた可能性があったと認めました。今後、同様のテストでは利用者への透明性を高めるとしています。The Vergeは、この機能が「スパイウェア」だと批判されたと報じました。Hacker Newsでも、利用者に知らせずに導入したことへの[批判](https://news.ycombinator.com/item?id=51097772)が寄せられました。

## 参考リンク

- [Claude Help Center: Removing a fraud prevention test from Claude](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)
- [The Verge: Anthropic removes Claude feature that silently scanned your devices](https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner)

**動画:** 確認できた関連動画はありません（動画なし）。
