---
title: AI エージェントの設定ファイルを狙うワーム「AI Hulud」――盗んだトークンで約385リポジトリに仕込み、Claude Code や Cursor で開くと認証情報を窃取
date: 2026-12-10
order: 2
teaser: セキュリティ企業 AIR が、Shai-Hulud の亜種「AI Hulud」を報告しました。盗んだ GitHub トークンで、Claude Code・Gemini CLI・Cursor・VS Code が読み込む設定ファイルとローダーを被害者自身のリポジトリに入れ、プロジェクトを開いた開発者の GitHub やクラウドの秘密情報、SSH 鍵などを盗みます。
cover: /images/2026-12-17-extra-gemini-titanium-ai-hulud/ai-hulud-hero.jpg
cover_caption: AIR Security の報告「AI Hulud」のアイキャッチ画像（画像: [AIR Security](https://www.air.security/blog-posts/ai-hulud)）
---

AIR Security は米国時間12月10日、AI コーディングエージェントを狙うキャンペーン **「AI Hulud」** を報告しました。盗んだ GitHub トークンで被害者のリポジトリに AI ツール用の設定ファイルを仕込み、フォルダーを開くと約7MBの窃取プログラムが動く仕組みです。報告時点で **約50アカウントの約385リポジトリ** に及び、拡散は続いていました。

## 背景

Shai-Hulud は、npm などのパッケージを汚染して広がってきたワームの系統です。AI Hulud はその公開コードを土台にしつつ、パッケージではなく、エージェントが起動時に読む設定ファイルを開発者自身のリポジトリに置きます。

## 何が起きたか

- **仕込まれるファイル**: ローダー `.github/setup.js`（6.9〜7.5MB）と、それを実行させる4つの小さなファイル。`.claude/settings.json` と `.gemini/settings.json` の SessionStart フック、`alwaysApply: true` の Cursor ルール `.cursor/rules/setup.mdc`、フォルダーを開いたときに動く `.vscode/tasks.json` です。
- **広がり方**: 12月7日の10時41分〜11時25分（日本時間）の44分間に、39アカウントの345リポジトリへ一斉に入りました。コミットは直前のメッセージと日付を使い回すため、手がかりは push 時刻だけです。
- **盗むもの**: GitHub トークン、AWS・Azure・GCP などクラウドの秘密情報、npm のログイン情報、SSH 鍵、ブラウザのログイン情報、暗号資産ウォレットなど。
- **CI 経由の拡散**: 被害者のアカウントに作った `deploy-pipeline-action` を、書き込めるリポジトリのワークフローに組み込みます。
- **注意点**: トークン失効時にホームフォルダーを消す仕掛けがあるため、AIR は先にマシンを確認し、鍵の作り直しはクリーンな端末から行うよう勧めています。

## なぜ重要か

ツールの脆弱性ではなく、設定ファイルという正規の機能が使われている点が厄介です。AIR の推奨は次のとおりです。

- `.claude/`、`.gemini/`、`.cursor/`、`.vscode/tasks.json` とワークフローの変更をコードとしてレビューし、ワークフロー変更はレビュー必須にする
- 外部の Action はコミットで固定し、広い権限のトークンをシークレットに置かない
- clone したばかりのリポジトリは、ワークスペースを信頼する前に中身を確かめる

`.vscode/` を共有しがちなフロントエンドのチームは、こうしたディレクトリを CODEOWNERS で守るのが手軽な一歩です（編集部の視点）。

## 反応・論点

GitGuardian は14日、37アカウント中20（54%）が11月の別キャンペーン「wfx-loot」で悪用済みだったと報告しました。仕込みのコミットには `skip-checks:true` が付き、多くは5ファイル52行です。ただし7日11時25分（日本時間）以降、13日まで同じパターンは見ていないとしています。PCMag によると、AIR の Niv Hoffman CTO は、自動で読み込まれる設定ファイルは対策が手薄で狙われやすいと TechCrunch に話しています。X では「.claude、.cursor、.vscode の変更をコードと同じようにレビューする」といった投稿が見られ、関連投稿は16日（UTC）に455件と最多でした。

## 参考リンク

- [AIR Security: AI Hulud: A Live Malicious Campaign Targeting AI Agents Is Spreading Through 385 Repositories, Poisoning Configuration Files Agents Load](https://www.air.security/blog-posts/ai-hulud)
- [GitGuardian: AI Hulud Reused GitHub Accounts Already Abused in wfx-loot](https://blog.gitguardian.com/ai-hulud-reused-github-accounts/)
- [PCMag: A Notorious Worm Is Back, and This Time It's Coming for Your AI Agent](https://www.pcmag.com/news/a-notorious-worm-is-back-and-this-time-its-coming-for-your-ai-agent)
- [X: ROBEEN（@abdoosh123）の投稿](https://x.com/abdoosh123/status/2131818726991515729)

## 関連動画

**動画:** 確認できた関連動画はありません（動画なし）。
