---
title: OpenAI がサイバー特化モデル「GPT-6.2 Cyber」を発表――ソース不要でバイナリ解析からパッチ作成まで自律実行、ExploitBench Plus で82.7%
date: 2026-12-22
order: 2
teaser: OpenAI が最上位のサイバーセキュリティ特化モデル「GPT-6.2 Cyber」を発表。ExploitBench Plus で82.7%を達成し Gemini Titanium（63.5%）を上回ったほか、ソースコード不要でバイナリやファームウェアを直接解析・修正できる。
cover: /images/2026-12-22-extra-skills-sh-and-gpt-6-2-cyber/gpt-6-2-cyber-hero.png
cover_caption: "OpenAI が発表したサイバーセキュリティ特化モデル「GPT-6.2 Cyber」の公式ビジュアル（画像: OpenAI）"
---

OpenAI は2026年12月21日（米国時間、日本時間22日）、サイバーセキュリティ研究に特化した最新モデル「GPT-6.2 Cyber」を発表した。脆弱性の発見から修正パッチの作成、さらに自らのパッチの堅牢性を試すレッドチーミングまでを一貫して自律実行できるのが特徴で、同社は「これまでで最強のサイバー向けモデル」と位置付けている。

## 背景

2026年12月は、フロンティア AI による脆弱性発見・防御の競争が一気に激化している。OpenAI は11月に「GPT-6 Cyber」を公開しており、Google も12月17日にサイバー防御特化 AI「Gemini Titanium」を発表して Chromium の未知の脆弱性140件を報告したばかりだった。攻撃側・防御側の双方で AI の自動化が進むなか、OpenAI は審査済み防衛機関・企業向けプログラム「Daybreak」を軸に、モデルの性能引き上げと提供対象の段階的拡大を進めている。

## 何が起きたか

OpenAI の公式発表によると、GPT-6.2 Cyber は Chrome レンダラーの既知脆弱性から任意コード実行（ACE）を成立させられるかを測るベンチマーク「ExploitBench Plus」で **82.7%** を記録した。Google の Gemini Titanium（63.5%）や Mythos 5.2（36.5%）を大きく上回り、さらに Gemini Titanium と比べて出力トークン消費量を **5倍超** 抑えたという。

技術面で目立つのは「scan what you ship（出荷物をそのままスキャンする）」と表現されるバイナリ解析能力だ。ソースコードが無いコンパイル済みソフトウェアやファームウェアから脆弱性を特定し、バイナリへ直接パッチを当て、実機またはモデル自身が構築したエミュレータ上で修正を検証する一連の作業を、最小限の人間の指示だけでこなしたとしている。

数週間の社内テストでは、共同創業者 Greg Brockman が GPT-6.2 Cyber を使って主要 OS やハードウェアセキュリティ機器の連鎖的な脆弱性、最新ソフトウェアで動くルーターやスマートフォンのリモート悪用可能な脆弱性を発見し、ルーターのファームウェアはモデルが直接パッチを作成した。ほかにも、ゲスト Wi-Fi から企業向け無線アクセスポイントの root 権限を奪う脆弱性や、企業向けファイアウォールで認証なしにリモートから root コマンドを実行できる脆弱性なども見つけ、各メンテナーと修正を進めているという。

提供形態は引き続き限定公開で、選抜された「Daybreak Red」顧客向けに Amazon Bedrock 経由を含めて提供を開始した。あわせて、すべての Daybreak Red 顧客に対して汎用モデル「GPT-6.3 Astra」のセキュリティ業務向け拒否緩和版を開放し、「Daybreak Blue」でも「GPT-6 Astra」「GPT-6.1 Sol」のテスト対象を広げている。

## なぜ重要か

注目すべきは、評価軸の筆頭にブラウザ（Chrome レンダラー）での任意コード実行が置かれ、さらにソースコード非公開の製品や周辺機器まで自律解析の対象になった点だ（編集部の視点）。フロントエンドや Web プラットフォームを扱う開発チームにとっても、依存ライブラリやランタイム、ブラウザのゼロデイ発見とパッチ配布のサイクルがさらに短くなることを前提に、自動更新や CI/CD の緊急デプロイ体制を整える重要度が増している。

一方で、これほど強力なエクスプロイト生成能力を持つモデルが一般公開されず審査制プログラムに閉じられる流れは、Google の Gemini Titanium と共通している。今後は防御側も「どの審査制 AI 防御エコシステムやベンダーと組むか」が実務上の論点になりそうだ。

## 反応・論点

OpenAI の発表記事には複数の先行パートナーのコメントが掲載されている。セキュリティ企業 Calif の CEO Thai Duong は「他モデルが数日かけて諦めた複雑なエクスプロイト開発を大幅に短い時間で解く」と評価し、Method Security の CEO Sam Jones も大規模アプリケーションの脆弱性調査やアーキテクチャ刷新で明確な一段の飛躍があったと述べた。NETGEAR の製品・セキュリティ責任者 Chandan Nandakumaraiah は、コンシューマーおよびエンタープライズ製品のファームウェア解析へ導入を進める方針を示している。なお OpenAI は提供拡大にあたり、承認済みユーザーであっても高リスクな操作を遮断する監視・アカウント保護を強化したと説明している。

## 参考リンク

- OpenAI: [Introducing GPT-6.2 Cyber and cyber-critical models in Daybreak](https://openai.com/index/introducing-gpt-6-2-cyber/)
- Dealroom News: [OpenAI's GPT-6.2 Cyber hits 82.7% exploit rate, tops Gemini and Claude](https://dealroom.co/news/184019-openai-s-gpt-6-2-cyber-hits-82-7-exploit-rate-tops-gemini-and-claude/)
- GIGAZINE: [OpenAI has announced 'GPT-6.2 Cyber,' an AI for combating cyberattacks that can perform attacks on compiled binaries with undisclosed source code to identify vulnerabilities.](https://gigazine.net/gsc_news/en/20261222-openai-gpt-6-2-cyber/)

## 関連動画

**動画:** 確認できた関連動画はありません（動画なし）。
