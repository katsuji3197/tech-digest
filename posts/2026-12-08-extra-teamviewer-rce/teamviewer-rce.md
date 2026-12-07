---
title: TeamViewer に認証不要の RCE「CVE-2026-125690」（CVSS 10.0）――デスクトップ版は 15.84.7 へ即更新、詳細は当面非公開
date: 2026-12-07
order: 1
teaser: TeamViewer が、ネットワーク越しに認証なしでコードを実行されうる脆弱性チェーンを修正しました。悪用の兆候はないとしていますが、パッチ公開から攻撃までの時間は縮まる一方です。更新できない端末はアプリとサービスを止めるよう求めています。
cover: /images/2026-12-08-extra-teamviewer-rce/teamviewer-hero.jpg
cover_caption: The Hacker News の記事のアイキャッチ画像（画像: [The Hacker News](https://thehackernews.com/2026/12/teamviewer-warns-of-critical-cvss-100.html)）
---

リモート操作ツールの **TeamViewer** は12月7日（月）、クライアントに見つかった **脆弱性チェーン「CVE-2026-125690」** を修正したセキュリティ情報 TV-2026-1017 を出しました。CVSS 3.1 の基本値は最大の **10.0**。ログインも利用者の操作もなしに、ネットワーク越しで端末上のコードを実行されるおそれがあり、同社は全利用者に即時更新を強く求めています（TeamViewer）。

## 背景

報告はバグ報奨金制度経由で、The Hacker News によると独立した研究者が **12月4日（金）** に報告。同社広報は、金曜深夜の報告を受けて週末に全プラットフォームの修正を作ったと説明しています（The Hacker News）。悪用を防ぐため **技術的な詳細は当面非公開** で、利用者が更新を終えた頃に追記するとしています（TeamViewer）。

## 何が起きたか

- **深刻度**: CVSS 3.1 で 10.0（`AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H`）（TeamViewer）。
- **対象**: TeamViewer Remote / Tensor / ONE。**DEX・Frontline・Engage は影響なし**。
- **修正版（デスクトップ）**: Full Client、Host、Quick Support、Portable（Windows）、Windows ARM Client はすべて **15.84.7**。
- **修正版（モバイル）**: QuickSupport は Android 15.84.325 / iOS 15.84.419、Android Host 15.84.326、Assist AR は Android 15.84.322 / iOS 15.84.425、Smartglasses 15.84.317、Android TeamViewerSDK 15.84.316（Maven）。
- **旧版向け**: Windows 7 / 8 用 v15.64 系は 15.64.12、v14.7 系は 14.7.48883、v13.2 系にも修正版あり（版数は公式の表を参照）（TeamViewer）。
- **悪用状況**: 公開時点で兆候なし。公表前に公に知られてもいなかった（TeamViewer）。
- **サーバー側の暫定措置**: 影響版の端末は **過去に接続に成功した相手からだけ** 接続を受け付け、新規の相手は更新後のみ。ただし「更新の代わりにはならない」（TeamViewer）。
- **すぐ更新できない場合**: 更新まで TeamViewer のアプリとサービスを停止。管理端末は更新ポリシーで **毎日** 更新を推奨（TeamViewer）。

## なぜ重要か

TeamViewer は「入れたまま忘れがち」なツールです。ヘルプデスクの遠隔保守用に入った開発マシン、検証や CI 用の端末、実家の PC の Host 版などに残っているかもしれません（編集部の視点）。暫定措置で見知らぬ相手からの新規接続は止まりますが、接続歴のある相手は通るので、版数を確かめて 15.84.7 以上にしておくのが確実です。チームなら端末ごとの版の洗い出しも（編集部の視点）。

## 反応・論点

- The Register は、AI でパッチを解析して攻撃コードを作る動きが広がり、**公表から24時間以内に攻撃される例もある** として即時更新を呼びかけました（The Register、日本時間8日4時02分）。TeamViewer も、更新公開から最初の攻撃までの時間は短くなる一方だと警告しています（TeamViewer）。
- X では @yousukezan さんが日本時間7日20時42分ごろ日本語で紹介し、いいねは約67件（8日朝時点）。@yoppy0123 さんも詳細が非公開である点に触れ、早急な更新を勧めています（X）。

## 参考リンク

- [TeamViewer: TV-2026-1017 Critical Vulnerability Chain in TeamViewer Clients](https://www.teamviewer.com/en-us/resources/trust-center/security-bulletins/tv-2026-1017/)
- [The Hacker News: TeamViewer Warns of Critical CVSS 10.0 Flaw That Could Allow Remote Code Execution](https://thehackernews.com/2026/12/teamviewer-warns-of-critical-cvss-100.html)
- [The Register: Max-severity TeamViewer bug chain gives attackers RCE: patch now](https://www.theregister.com/security/2026/12/07/max-severity-teamviewer-bug-chain-gives-attackers-rce-patch-now/5315077)
- [X: @yousukezan の投稿](https://x.com/yousukezan/status/2129904390177964406)
- [X: @yoppy0123 の投稿](https://x.com/yoppy0123/status/2129911294090424786)

**動画:** 確認できた関連動画はありません（動画なし）。
