---
title: Google がサイバー防御特化 AI「Gemini Titanium」を発表――Chromium で未知の脆弱性140件、48時間で100件超のゼロデイ。利用は審査済みパートナー限定
date: 2026-12-16
order: 1
teaser: Google DeepMind が、脆弱性の発見、悪用の検証、パッチ作成、マルウェア解析などに特化したモデル「Gemini Titanium」を発表しました。SEC-bench Pro で92.2%を記録し、Chrome チームは Chromium で未知の脆弱性140件を見つけたとしています。使えるのは新設の「Fairwind Beacon」で審査を通ったパートナーだけです。
cover: /images/2026-12-17-extra-gemini-titanium-ai-hulud/gemini-titanium-hero.jpg
cover_caption: Google の発表ブログ「Advancing frontier cyber defense with Gemini Titanium」のアイキャッチ画像（画像: [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/)）
---

Google は米国時間16日（日本時間17日午前1時ごろ）、サイバー防御に特化したモデル **「Gemini Titanium」** を発表しました。Sundar Pichai CEO も X で紹介しました。一般公開はせず、審査を通った組織だけが API で使えます。

## 背景

Google は、攻撃者がエージェントで攻撃を自動化し始め「従来の防御では足りない」と説明しています。OpenAI は11月に、承認済みの顧客に限って **GPT-6 Cyber** を提供し始めました（本サイトの[11月6日の号外](/posts/2026-11-06-extra-gpt6-cyber/gpt6-cyber/)）。Google もこの「相手を選んで配る」流れに加わりました。

## 何が起きたか

- **7つの能力**: 脆弱性の発見、悪用（エクスプロイト）、ペネトレーションテスト、パッチ作成、マルウェアのリバースエンジニアリング、セキュリティ運用の支援、AI のレッドチーミング。最後の3つは Gemini で初めて学習させた能力です。
- **ベンチマーク（Google 発表）**: SEC-bench Pro で **92.2%**（pass@1）。Chrome の JavaScript エンジンの既知のバグを悪用できるかを測る ExploitBench PLUS で **63.5%**。リバースエンジニアリングの SRE-Bench で **99.2%**。同じテストで GPT-6.2 Astra は40.4%、Gemini 4 Neon は7.7%でした（SiliconANGLE）。
- **社内・パートナーでの成果**: Chrome のセキュリティチームは、Chromium で同クラスの他モデルの5倍の検証済み脆弱性を見つけ、うち **140件** は未知のものでした。外部の研究者5組に **48時間** 使ってもらったところ、**100件超のゼロデイ** が報告され、責任ある開示の手続き中です。Wiz のペンテストツール「Red Agent」では、従来のエージェントが370時間以上かけても重大な発見がなかった対象を15分で突破しました。
- **提供方法**: 新設の **Fairwind Beacon** の審査を通った重要インフラ事業者、同盟国の政府、認可を受けたレッドチームや研究者に API で提供します。CrowdStrike や Palo Alto Networks など9社が試験済みです。料金は100万トークンあたり **入力6ドル、出力30ドル** です。

## なぜ重要か

Wiz の事例は、JavaScript ファイルに埋もれた未知のルートが足がかりでした。フロントエンドの公開コードも、以前より速く深く調べられる前提で考えたほうがよさそうです（編集部の視点）。Chainguard の Dan Lorenc CEO が言うとおり、まず起きるのは「直すべきバグが一気に増える」ことです。依存関係の更新とパッチ適用の体制を整えておく価値は上がっています（編集部の視点）。

## 反応・論点

CNBC によると、Google DeepMind で Gemini のセキュリティを率いる Raluca Ada Popa 氏は「重要インフラを守るには、汎用モデルが安全に提供できる範囲を超えた専門的な能力が要る」と述べ、主流の Gemini として出す予定はないとしました。SiliconANGLE は、主な比較表に GPT-6 Cyber が入っていない点を指摘しています。X では Pichai 氏の投稿が約109万回表示され、「Gemini Titanium」を含む投稿は16日（UTC）だけで約6,680件ありました。

## 参考リンク

- [Google: Advancing frontier cyber defense with Gemini Titanium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/)
- [CNBC: Google launches its most powerful cyber AI model as rival labs weigh hacking risks](https://www.cnbc.com/2026/12/16/google-gemini-titanium-cybersecurity-ai-wiz.html)
- [SiliconANGLE: Google launches Gemini Titanium cybersecurity model and two new Gemini Live voice models](https://siliconangle.com/2026/12/16/google-launches-gemini-titanium-cybersecurity-model-and-two-new-gemini-live-voice-models/)
- [9to5Google: Gemini Titanium is Google's new frontier cybersecurity model](https://9to5google.com/2026/12/16/gemini-titanium/)
- [TechCrunch: Google launches Titanium, its first dedicated frontier cyber model](https://techcrunch.com/2026/12/16/google-launches-titanium-its-first-dedicated-frontier-cyber-model/)
- [X: Sundar Pichai（@sundarpichai）の発表投稿](https://x.com/sundarpichai/status/2133230996388827377)
- [X: Google（@Google）の発表投稿](https://x.com/Google/status/2133231118652473750)

## 関連動画

**動画:** 確認できた関連動画はありません（動画なし）。
