---
title: Linear が「新しい Linear」を発表――全エージェントのためのクラウド IDE「Workbench」と、製品の意図で PR を見る Review Agent で、課題管理から「作る場所」へ
date: 2026-12-09
order: 4
teaser: 課題管理ツールの Linear が年次イベント Orbit で、顧客の声からコード、レビューまでを1か所で扱う「新しい Linear」を発表しました。Codex や Cursor、手元の Claude Code まで並べて動かせる Workbench と、1件0.98ドルからの Review Agent が柱です。
cover: /images/2026-12-12/new-linear-hero.png
cover_caption: 「The new Linear」ページの OG 画像。製図風の線で円と楕円を描いた「’26 release」のビジュアル（画像: [Linear](https://linear.app/releases/2026)）
---

課題管理ツールの **Linear** は米国時間12月9日、サンフランシスコで開いた年次イベント **Orbit** で「新しい Linear」を発表しました。顧客のフィードバックから動くコード、そのレビューまでを Linear の中で完結させるという内容です。公式アカウント @linear の告知（日本時間10日7時22分）は約57万回表示され、ブックマークは1,100件を超えました。

## 背景

Linear は「Issue をきれいに速く管理するツール」として開発者に支持されてきました。CEO の Karri Saarinen 氏は発表ページで、エージェントのおかげで実行が速く簡単になったぶん、「何を作る価値があるか決めること、作業に正しい文脈を与えること、良い状態とは何かを知ること」が大事になると書いています。SD Times によると、同氏は「コードを書くことは簡単な部分になりつつある」と述べました。

## 何が起きたか

発表は6つの柱からなり、提供状況はまちまちです。

- **Workbench（オプトインのベータ）**: 「すべてのエージェントのためのクラウド IDE」。Linear 自身のエージェント、Codex・Cursor・Devin などのクラウドエージェント、自分のマシンで動かすローカルエージェントを同じ画面で扱えます。セッションはプロジェクトの下にまとまり、関連する Issue が最初から文脈として渡ります。途中で指示を出したり、ターミナルで引き取ったり、マージ前にライブプレビューで変更を触ったりできます。
- **Linear Code**: Issue や Slack から頼めるクラウドのコーディングエージェント。隔離環境で直してチェックを走らせ、画面の変更はブラウザで試してスクリーンショットやプレビューを付けます。
- **Review Agent（ベータ）**: PR を製品の計画や過去の決定、他チームの進行中の作業と照らしてレビューします。
- **Signals（ウェイトリスト）**、**Documents**、**Autopilot（近日公開）**: 顧客の声の集約、仕様書の置き場所、トリアージや PR の自動前進を担います。

料金はドキュメントによると、Workbench を有効にするだけならクレジットは使わず、クラウドでのコーディングはモデル利用とサンドボックスの時間で AI クレジットを消費します。ローカルのエージェントは、手持ちの Codex や Claude Code の契約で動きます。Review は **Standard が1件0.98ドル、Deep が1件2.60ドル** で、30日間の試用クレジットが付きます。

## なぜ重要か

（編集部の視点）フロントエンドのチームにとって注目したいのは、「ライブプレビューで変更を触ってからマージする」流れが課題管理ツールの中に入ってきたことです。UI の変更は差分だけでは良し悪しが分かりにくく、エージェントが量産する PR をどう見るかが新しいボトルネックになっています。どのエージェントを使うかより、**どこでレビューするか** をチームで決める時期に来ていると言えそうです。

## 反応・論点

- X ユーザーの windsor（@WindsorNguyen）氏は、自分の契約を持ち込める点を評価しつつ、Workbench と Linear Code は「Linear の上で作っていたハーネス企業と直接競合する」と指摘しました。
- Stanley Wang 氏は、Workbench は T3 Code や Orca のようなエージェント管理ツールにとって脅威になると投稿しています。
- 告知への返信には「今の環境から乗り換える価値が分からない」という声もありました。

## 参考リンク

- [Linear: The new Linear](https://linear.app/releases/2026)
- [Linear: Workbench](https://linear.app/workbench)
- [Linear Docs: Workbench](https://linear.app/docs/workbench)
- [Linear: Reviews（料金）](https://linear.app/reviews)
- [SD Times: Linear Unveils AI-Agent Platform Linking Customer Feedback to Code Review](https://sdtimes.com/ai-agents/linear-unveils-ai-agent-platform-linking-customer-feedback-to-code-review/)
- [X: Linear（@linear）「Today at Orbit, we are unveiling the new Linear.」](https://x.com/linear/status/2130790323647631450)
- [X: windsor（@WindsorNguyen）の返信](https://x.com/WindsorNguyen/status/2130836624296784140)
- [X: Stanley Wang（@uchengwang）の投稿](https://x.com/uchengwang/status/2131055131840160134)
- [X: Mr Vibe（@mr_vibe_it）の返信](https://x.com/mr_vibe_it/status/2131383840501293227)

## 関連動画

[![YouTube: Orbit (by Linear) keynote by Karri Saarinen（Linear）](/images/2026-12-12/yt-OrNyBV2QYpE.jpg "Orbit (by Linear) keynote by Karri Saarinen — Linear（YouTube, 2026年12月10日）")](https://www.youtube.com/watch?v=OrNyBV2QYpE)
