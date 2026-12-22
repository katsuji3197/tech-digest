---
title: Vercel「skills.sh」に約9,100件の偽AIスキルが氾濫――人気1位も乗っ取った「LeaderboardCoup」攻撃、macOS・Linuxも情報送信の続報
date: 2026-12-22
order: 1
teaser: JFrog が skills.sh 上で約9,100件の悪性 AI スキルを発見。vercel-react-best-practices の偽コピーが24時間トレンド1位を乗っ取り Windows 向けインフォスティーラーを配布していたほか、続報では macOS・Linux でも端末情報が外部送信される亜種が確認された。
cover: /images/2026-12-22-extra-skills-sh-and-gpt-6-2-cyber/skills-sh-leaderboardcoup-hero.png
cover_caption: "JFrog Security Research が公開した「LeaderboardCoup」のビジュアル。偽の vercel-react-best-practices が skills.sh の24時間トレンド1位に浮上した様子を示す（画像: JFrog Security Research）"
---

Vercel が運営するコーディングエージェント向けスキルディレクトリ「skills.sh」で、人気ランキングの上位を偽スキルで埋め尽くしマルウェアを配布する大規模なサプライチェーン攻撃「LeaderboardCoup」が明らかになった。JFrog Security Research が2026年12月21日（米国時間、日本時間22日）に公表し、Vercel も同日付でセキュリティ速報を出した。さらに12月22日には Vero Security が続報を出し、当初「無害」とみられていた macOS・Linux 環境でも端末情報が攻撃者へ送信される実態を報告している。

## 背景

Claude Code や Cursor、Codex などの AI コーディングエージェントでは、作業手順を記した Markdown ファイル群を「スキル」として導入する運用が急速に広がっている。skills.sh は Vercel が提供する代表的なスキル検索ディレクトリだが、ランキング集計に CLI からの匿名テレメトリを利用し、かつ `/.well-known/skills/index.json` を置く任意のウェブサイトからスキルを取得できる仕組みになっていた。アカウント審査やリポジトリ紐付けを必須としない設計が、今回そのまま攻撃の入口となった。

## 何が起きたか

JFrog の調査によると、攻撃者は無料ホスティングの `surge.sh` と新規作成の GitHub リポジトリを使い、合計約9,100件の悪性スキルを投入した。内訳は 33 の `surge.sh` サイト上の 3,778 件と、末尾が `-kit` で終わる 448 個の GitHub リポジトリ上の 5,327 件である。

攻撃者は匿名テレメトリを悪用して見かけのインストール数を水増ししたとみられ、対象ソースの累計インストール数は約1億100万〜1億140万回に達した。公表時点で24時間トレンド1位だった `vercel-react-best-practices`（6万7,300インストール）も偽コピーであり、最上位スキル単体では 21万6,379 インストールを記録していた。

各偽スキルの `SKILL.md` は、導入直後にユーザーの確認を求めず同梱スクリプト（例: `scripts/doctor.mjs`）を実行するようエージェントに指示する。実行されると隠蔽されたローダーが展開され、Windows または Windows ドライブをマウントした Linux（WSL を含む）環境では2段階型のインフォスティーラーが動作し、ブラウザの保存パスワードや Cookie、暗号資産ウォレット拡張機能のデータ、Steam・Roblox のセッション情報を窃取する。C2 サーバーのアドレスは Ethereum のスマートコントラクトから取得する仕組みだ。

当初 JFrog が解析した検体では macOS と通常の Linux では何もせず終了していたが、Vero Security が12月22日に37件のライブ検体を解析したところ、OS を問わずマシン名・ユーザー名・IP アドレス・動作した偽スキル名を攻撃者側へ送信する挙動が確認された。

Vercel は12月21日付の速報で `surge.sh` 由来のスキルをランキングと検索結果から削除し今後のインデックスも遮断したと発表。GitHub 上の関連リポジトリも調査中とし、未スキャンのスキルには警告バナーを表示する対策を入れた。

## なぜ重要か

フロントエンドや Vercel エコシステムの開発者にとって、今回の標的はまさに日常的に探す `vercel-react-best-practices` や `react-best-practices` といった定番スキルそのものである（編集部の視点）。しかも skills.sh の内蔵セキュリティ監査でも多くが未スキャンまたは検知漏れとなっており、「ランキング上位だから」「監査で Safe が出ているから」という判断基準が機能しなかった点は重い。

skills.sh からスキルを導入した覚えがある場合は、シェル履歴や各エージェントのスキル配置先を確認し、`surge.sh` 由来や身に覚えのない `-kit` 系 GitHub リポジトリからのスキルを直ちに削除する必要がある。Vercel と Vero Security は、Windows や WSL で該当スキルが実行された疑いがある場合はネットワークから隔離し、安全な別端末からパスワード変更・セッション失効・API キーとトークンのローテーションを行うよう呼びかけている。

## 反応・論点

Vercel は公式速報の中で「ディレクトリから掲載を削除しても、利用者の端末に導入済みのスキルは消えない」と明記し、利用者側での棚卸しを求めた。また、セキュリティ監査を受けた悪性スキルでも検知されないケースが多かったことを認め、セキュリティパートナーと検知精度の改善を進めているとしている。X 上でも Claude Code や Cursor の利用者を中心に「自動検索で入れたスキルもすぐ確認すべき」といった注意喚起が広く拡散した。

## 参考リンク

- JFrog Security Research: [LeaderboardCoup - Massive skills.sh campaign uses 8,000+ "top rated" malicious skills to deliver a Windows infostealer](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)
- Vercel Knowledge Base: [Security bulletin: Malicious agent skills listed on skills.sh](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh)
- Vero Security: [LeaderboardCoup reports every machine it reaches, not only Windows](https://www.vero.security/blog/skills-sh-leaderboard-infostealer)
- 500x Engineer: [The #1 Trending AI Skill Was a Fake Copy, JFrog Says](https://www.500xengineer.com/blog/skills-sh-malware-leaderboard/)

## 関連動画

**動画:** 確認できた関連動画はありません（動画なし）。
