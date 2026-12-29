---
title: Gemini 4 Hydrogen・Carbon のコードが流出と Google が公表――Alphabet は重要なサイバーインシデントとして SEC に開示、ユーザーデータへの不正アクセスは確認されず
date: 2026-12-29
order: 1
teaser: Google は12月29日、攻撃者が12月24〜25日にテスト用のクラウド環境へ侵入し、Gemini 4 Hydrogen と Gemini 4 Carbon のコードのコピーを取得したと公表しました。親会社の Alphabet は重要なサイバーセキュリティインシデントとして米 SEC に開示しており、製品と業務は通常どおりと説明しています。
cover: /images/2026-12-30-extra-google-gemini-code-theft/gemini-4-code-theft-hero.jpg
cover_caption: "Google が今回のインシデントを公表したブログの画像（画像: [Google](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)）"
---

Google は米国時間12月29日、攻撃者が **Gemini 4 Hydrogen** と **Gemini 4 Carbon** のコードのコピーを盗み出したと公式ブログで公表しました。親会社の Alphabet も同日、米国証券取引委員会（SEC）に重要なサイバーセキュリティインシデントとして開示しています。

## 背景

Google によると、両モデルは広く提供されている AI モデルです。Carbon は深い推論に向けたモデルで、11月12日発表の Hydrogen は、日常的なコーディング向けの高速なモデルです。Google は以前から、自社や他の AI 企業で、モデルのコードへのアクセスや蒸留、持ち出しを試みる動きがあったとしています。

## 何が起きたか

- **12月24〜25日**: Gemini のモデルを置いた独立したクラウドのテスト環境に攻撃者が侵入し、「従業員の認証情報に関わる脆弱性」を悪用して、両モデルのコードのコピーを取得しました。脆弱性の詳細や持ち出されたコードの範囲は公表されていません。
- **封じ込め**: Google のセキュリティチームが攻撃者のアクセスを遮断しました。
- **12月29日**: Heather Adkins 氏（セキュリティエンジニアリング担当 VP）と Chris Betz 氏（Google Cloud CISO）がブログで公表。Alphabet は Form 8-K の **Item 1.05**（重要なサイバーセキュリティインシデント）として SEC に開示しました。開示に損害額は記載されていません。

Google は、モデルの改ざん、内部関係者の関与、顧客・ユーザー・学習データへの不正アクセスを示す兆候はないとしています。未発表の次世代モデルを含む他のモデルにアクセスされた兆候もなく、製品と業務は通常どおりとのことです。

Decrypt が伝える FT の報道によると、FBI が捜査しています。FBI 自体は FT に対し、捜査の有無を肯定も否定もしていません。

## なぜ重要か

Semgrep の CEO、Isaac Evans 氏はロイターに、主要な AI 企業からコードが盗まれたことが公になった初めての事例だと述べました。また、本編集部が SEC の提出記録を確認したところ、Alphabet による Item 1.05 の開示も今回が初めてです。

Google の発表は Gemini API に個別には言及していません。（編集部の視点）データへの不正アクセスや改ざんの兆候はなく、現時点で API 利用者によるキー交換などを急ぐ根拠は見当たりません。一方、今回はテスト環境が狙われました。自社でも、テスト環境に最小権限と短命な認証情報を適用し、ブラウザ向けコードにキーを含めないようにしたいところです。

## 反応・論点

焦点は、モデルが学習した数値データである「重み」も盗まれたのかどうかです。Google の発表は重みに触れていません。

- SentinelOne の Juan Andres Guerrero-Saade 氏はロイターに、盗まれたのが推論の仕組みや周辺システムならそれほど心配ではないが、重みなら懸念の度合いがまったく違う、という趣旨を述べました。
- Tolmo の Matt Suiche 氏はロイターに、初の公表であっても最後にはならないだろうと述べました。
- X では、DarkFibre 氏が Gemini 4 Carbon のトレントを示すとされるスクリーンショットが拡散していると[投稿](https://x.com/Darkfibr3/status/2138001979599355966)しました。重みの流出は**未確認**です。

## 参考リンク

- [Google: Unauthorized exfiltration from a testing environment](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)
- [U.S. SEC: Alphabet Inc. Form 8-K（2026年12月29日提出）](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm)
- [Google: Introducing Gemini 4 Hydrogen for Agentic Workflows](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/)
- [Reuters: Google says hacker stole code of two Gemini AI models in data breach](https://www.reuters.com/technology/google-says-attacker-stole-code-two-gemini-ai-models-testing-environment-breach-2026-12-29/)
- [Investing.com: Google says hacker stole code of two Gemini AI models in data breach By Reuters](https://www.investing.com/news/stock-market-news/google-says-attacker-stole-code-of-two-gemini-ai-models-in-testing-environment-breach-5106129)
- [Decrypt: FBI Investigates Hack That Stole Code From Google’s Most Powerful AI Model](https://decrypt.co/385781/fbi-investigates-hack-stole-code-google-most-powerful-ai-model)
- [The Wall Street Journal: Google Says Hackers Stole Code From Two Gemini Models](https://www.wsj.com/tech/ai/google-says-hackers-stole-code-from-two-gemini-models-f75b860e)
- [CBS News: Hacker stole code from 2 of Google's Gemini AI models](https://www.cbsnews.com/news/alphabet-gemini-code-stolen-cloud-breach/)
- [CNET Japan: Googleに不正アクセス、AI「Gemini 4」2モデルのコードが流出](https://japan.cnet.com/article/35257137/)

## 関連動画

[![YouTube: Hackers steal code for two Gemini AI models in cyberattack on Google（CNBC Television）](/images/2026-12-30-extra-google-gemini-code-theft/yt-U251-N_GdOI.jpg "Hackers steal code for two Gemini AI models in cyberattack on Google — CNBC Television（YouTube、2026年12月30日 JST）")](https://www.youtube.com/watch?v=U251-N_GdOI)
