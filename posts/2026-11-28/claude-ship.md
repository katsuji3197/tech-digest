---
title: Anthropic が「Claude Ship」を発表――AI が PR のレビュー・修正に加え、チームのポリシーに沿って「承認」まで担う
date: 2026-11-23
order: 1
teaser: Claude がプルリクエストをレビューし、CI の失敗やコンフリクトを直し、リポジトリに置いたポリシーファイルに従って定型的な変更を承認する新製品です。Team／Enterprise 向けのベータで、公式の告知投稿は約400万回表示されました。
cover: /images/2026-11-28/claude-ship-hero.png
cover_caption: 公式記事「Introducing Claude Ship」の OG 画像（画像: [Claude by Anthropic](https://claude.com/resources/articles/introducing-claude-ship)）
---

Anthropic は米国時間11月23日（日本時間24日早朝）、プルリクエスト（PR）の後工程を自動化する **Claude Ship** をベータで公開しました。Claude が PR をレビューし、修正を加え、チームが決めたポリシーの範囲で **承認まで** 行います。開発者向けアカウント @ClaudeDevs の告知投稿は、28日朝までに約397万回表示され、2.6万件以上の「いいね」と1.2万件以上のブックマークを集めました。

## 背景

公式記事は、エージェントがコードを書く速さにレビューと承認が追いついていないと説明し、「Claude Code チームではコードの大半を Claude が書いている。PR の後も同じ速さで進めたかった」としています。Claude Code チームの Boris Cherny 氏も X で「1年前の Opus 4.5 は自分のコードを100％書いた最初のモデルだったが、PR の出荷が追いついていない」と投稿しました。

The Verge によると、土台の **Code Review** は3月に発表され、10月に一般提供（GA）になった機能です。

## 何が起きたか

Claude Ship は3つのエージェントで構成されます。

- **Code Review**（GA）: 複数の観点でレビューし、検証した指摘を PR に投稿します。Quick／Standard／Deep の3段階です。
- **PR Steward**（ベータ）: CI の失敗、コンフリクト、レビュー指摘に対応して PR を「緑」に戻します。承認やマージはしない設計で、push ごとに変更内容と戻し方をコメントします。
- **Claude Approvals**（ベータ）: リポジトリに置いたポリシーファイルに従い、定型的な変更を承認するか、人の承認を求めるかを決めます。公式は「賢い CODEOWNERS」と例え、まず承認しない observe モードで試すよう勧めています。

個人では Claude Code の新コマンド `/ship` で試せます。push から PR 作成、レビュー、指摘への対応までを Claude が進め、Cherny 氏によると誰でも使えます。リポジトリ単位で自動的に動かす Claude Ship 本体は、GitHub のリポジトリが対象で、Team と Enterprise プラン向けです。料金はトークン課金で、管理者は月の上限額を設定できます。Zero Data Retention の組織などでは使えません。

公式によると、Claude Code チームでは6月から9月にかけてマージされた PR が2倍以上になり、差し戻し（revert）の割合は40％以上下がりました。

## なぜ重要か

TechCrunch は、レビュー機能そのものより「チームのポリシーに基づいて承認するエージェント」が新しいと指摘しています。

（編集部の視点）フロントエンドには、依存の更新、文言修正、スナップショット更新のような定型 PR が多くあります。これらは Claude Approvals に任せ、認証やデザインシステムの変更は必ず人が見る、という線引きをファイルとしてコード管理できるのは実務的です。一方で、公式も「バグや脆弱性を見逃すことがある」と明記しています。ブランチ保護と必須チェックを組み合わせ、まず1リポジトリの observe モードで実績を見るのが現実的です。

## 反応・論点

- TechCrunch は、コードを書く量が増えてレビューと承認がボトルネックになっている中での投入だと位置づけました。
- Cherny 氏は「まず1リポジトリで、Approvals は信頼できるまで observe モードで」と投稿しています。

## 参考リンク

- [Claude by Anthropic: Introducing Claude Ship](https://claude.com/resources/articles/introducing-claude-ship)
- [Claude: Claude Ship（製品ページ）](https://claude.com/product/claude-ship)
- [Claude Code Docs: Get a pull request ready with /ship and /steward](https://code.claude.com/docs/en/ship-command)
- [TechCrunch: Anthropic launches Claude Ship, letting AI agents review, fix, and approve code changes](https://techcrunch.com/2026/11/23/anthropic-launches-claude-ship-letting-ai-agents-review-fix-and-approve-code-changes/)
- [The Verge: Claude AI can review pull requests and ship fixes on its own now](https://www.theverge.com/ai-artificial-intelligence/1040134/anthropic-claude-ship-ai-pull-requests)
- [X: @ClaudeDevs「Introducing Claude Ship (beta)」](https://x.com/ClaudeDevs/status/2124959436640858475)
- [X: Boris Cherny「A year ago we launched Opus 4.5…」](https://x.com/bcherny/status/2124961485801836573)

## 関連動画

[![YouTube: Is Claude's New /Ship Worth Turning On?（Rob Shocks - Switch Dimension）](/images/2026-11-28/yt-i4B0969zYDs.jpg "Is Claude's New /Ship Worth Turning On? — Rob Shocks - Switch Dimension（YouTube, 2026年11月24日）")](https://www.youtube.com/watch?v=i4B0969zYDs)
