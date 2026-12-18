---
title: Google が「Gemini Helium」を一般公開――世代番号を廃止し、出力トークン40%超削減で Hydrogen を置き換え
date: 2026-12-19
order: 1
teaser: Gemini 4 Hydrogen の登場からわずか1カ月で後継「Gemini Helium」が公開。入力100万トークン1.50ドルの価格据え置きで出力トークンを40%超削減し、WebDev や並列サブエージェント実行を大幅に強化した。
cover: /images/2026-12-19-extra-helium-rattle-glimmer/gemini-helium-hero.png
cover_caption: Google が公開した「Gemini Helium」の公式ビジュアル（画像: [Google Blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)）
---

Google は2026年12月18日（米国時間、日本時間19日未明）、高速・高効率ワークロード向けの新モデル **Gemini Helium** を一般公開しました。わずか1カ月前に出したばかりの「Gemini 4 Hydrogen」を順次置き換える軽量モデルで、価格は据え置きながら出力トークンを **40%超削減** し、コーディングやマルチステップのエージェント実行を大幅に引き上げています。あわせて Google は Gemini の世代番号表記を廃止する方針も明らかにしました。

## 背景

2026年後半の開発現場では、単発のコード補完よりも「並列サブエージェントで調査・実装・テストを回す」使い方が主流になりつつあります。上位のフロンティアモデルだけで高頻度のツール呼び出しを回すと遅延と API 課金が膨らむため、軽量モデルには「推論トークンを浪費せず、指示外の編集を勝手にしない規律」が強く求められていました。Google は約1カ月前に Gemini 4 Hydrogen を投入したばかりですが、開発者からのフィードバックを受けて早くも次世代の Helium へ切り替えます。

## 何が起きたか

Google DeepMind SVP 兼 Chief AI Architect の Koray Kavukcuoglu 氏が発表した公式ブログと Ars Technica の報道によると、主な仕様と改善点は次の通りです。

- **価格と提供範囲**: 入力 **1.50ドル／100万トークン**、出力 **7.50ドル／100万トークン**（コンテキスト長100万トークン）で Hydrogen から据え置き。Gemini API、Google AI Studio、Google Antigravity、Google Workspace（Gemini for business）、Gemini アプリ、Google 検索の AI Mode（AI Pro / Ultra 向け）で即日提供開始。
- **トークン効率と速度**: デフォルトの思考設定で Hydrogen の最高スコアに並びつつ、出力トークンを **40%超削減**。Google 社内のライブコーディング試験では、medium 思考で推定コストを **20〜30%削減** し、xhigh 思考ではコーディングのターン完了が **最大2倍高速化** したとしています。
- **ベンチマーク**: Artificial Analysis Intelligence Index v5.1（xhigh）で **55**（Hydrogen は50）、Zapier AutomationBench v1.5 で **52.0%**（同44%）、HLE-Diamond（xhigh）で **64.7%**（+6ポイント）。Web 開発を測る Arena の **Code Arena: WebDev** では **1,755**（Hydrogen 1,699 から +56ポイント）でトップ10中最速とされています。
- **コード編集の規律**: 社内評価で Hydrogen と比べ、頼まれていない変更を半減超、ファイルの重複読み込みを **54%削減**、開発者によるキャンセルや差し戻しを **40%削減**。セキュリティ面でも TrustyWebBench v1.8 で **7.5%**（Hydrogen は 1.5%）に向上しました。
- **思考レベルと命名**: 開発者要望に応え、最小遅延向けの **minimal** を含む5段階（minimal / low / medium / high / xhigh）をサポート。また「世代番号を追わずに用途で選びやすくする」として、バージョン番号を外しました。

## なぜ重要か

フロントエンド寄りのテックリード目線では、**「Code Arena: WebDev で+56ポイント」と「頼まれていない周辺書き換えの半減・差し戻し40%減」**が特に刺さります（編集部の視点）。UI の反復修正やコンポーネント単位の改修では、軽量モデルが余計なリファクタやファイル再読み込みを繰り返して遅くなるのが実務上のボトルネックになりがちです。100万入力1.50ドルで並列サブエージェントに調査や小規模 PR を任せやすくなり、上位モデル（Gemini Neon など）を設計・統括に回す役割分担がより現実的になります。

## 反応・論点

公開直後から X では世界中で5,000件を超える投稿が集まり、日本でも「Helium」が2万件規模でトレンド入りしました。一方、Ars Technica は「v4 に到達したばかりの数カ月後に番号表記を廃止する判断」に注目しつつ、1カ月で Hydrogen を置き換える投入ペースの速さを指摘しています。モデル識別子の更新が頻繁になるため、アプリ側では API のモデル名を設定で差し替えやすくしておく運用が欠かせません（編集部の視点）。

## 参考リンク

- [Introducing Gemini Helium（Google 公式ブログ）](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)
- [Gemini Helium is available today, replacing the month-old Gemini 4 Hydrogen（Ars Technica）](https://arstechnica.com/ai/2026/12/google-drops-ai-version-numbers-announces-gemini-helium-as-new-lightweight-option/)
- [Introducing Gemini Helium in Google Workspace（Google Workspace Updates）](https://workspaceupdates.googleblog.com/2026/12/introducing-gemini-helium-in-google-workspace.html)
