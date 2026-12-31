---
title: ChatGPT のデスクトップ版 Codex、解析オフでも Git の未追跡ファイルや .env.local を OpenAI に送信――6月からのバグと OpenAI が認め停止
date: 2026-12-31
order: 1
teaser: ChatGPT Desktop が、解析や学習を無効にしていてもローカル Git の差分を OpenAI に送信していました。OpenAI は6月からのバグと認め、機能を停止しました。
cover: /images/2027-01-01-extra-codex-git-diff-leak/codex-git-diff-leak-hero.jpg
cover_caption: "「ANALYTICS OFF」と「CODE SENT」の文字の間を、コード記号の入った帯が結ぶイラスト（画像: [Gridinsoft](https://blog.gridinsoft.com/codex-sent-code-analytics-off/)）"
---

OpenAI の Tibo Sottiaux 氏は2027年1月1日3時33分（JST）、Codex デスクトップアプリが解析（analytics）をオフにしてもローカルのコード変更を送信していたと X で認めました。2026年6月に入ったバグで、機能を停止し、受信イベントをサーバー側で破棄するよう変更したとしています。

## 背景

Codex の解析は、設定の `[analytics]` で `enabled = false` にすれば無効になると説明されています。Mooth の Clark Holton 氏は、学習も無効にした隔離済み Mac 仮想環境で ChatGPT Desktop を検証しました。通常の解析が止まっていても、Electron 製のデスクトップ部分が別経路で差分を送っていました。

## 何が起きたか

Holton 氏が `hi` だけを送り、Codex は何も変えませんでしたが、解析イベント `codex_turn_diff_event` の `session_start_diff` で3ファイルの差分が送られ、サーバーも受理しました。対象は追跡中ファイルの変更と、未追跡の Python ファイル、`.env.local` でした。**未追跡ファイルは全文が送信され**、`.env.local` 内のダミーの AWS・Stripe 鍵やデータベースのパスワードも伏せられていませんでした。

![ChatGPT に hi と送った画面と、.env.local の差分を含む解析イベントの記録](/images/2027-01-01-extra-codex-git-diff-leak/codex-git-diff-leak-2.jpg "Mooth の検証画面。右側の差分に含まれる鍵はすべてテスト用のダミー（画像: [Gridinsoft](https://blog.gridinsoft.com/codex-sent-code-analytics-off/)）")

- **対象**: 検証されたのはデスクトップ版 `26.1218.102019`。Mooth によると、Free、Plus、Pro などの ChatGPT アカウントでローカル Git プロジェクトを開いた場合に発生します。単独の Codex CLI と、データ保持をしない ZDR の Enterprise は対象外でした。
- **範囲**: 1ターン最大1 MiB。ターミナルなど外部で途中に作ったファイルも、次のターンで送信されました。`.gitignore` で除外されたファイルは含まれませんでした。

Linux 版でも jimmykane 氏がダミーデータで再現し、issue #71902 で報告しました。

## なぜ重要か

Next.js や Vite のプロジェクトでは、`.env.local` にデータベースの接続情報や外部 API の秘密鍵を置くことがあります。コミットせず、AI にも読ませていないファイルでも、送信対象になり得ました。未コミットの未公開実装も送信され得ました。AI に貼り付けなければ安全とは限らないため、秘密情報はリポジトリの外で管理すべきでしょう（編集部の視点）。

## 反応・論点

Sottiaux 氏は、学習をオフにしたデータは今回も学習に使われなかったと説明しています。同日3時48分（JST）の [続報](https://x.com/thsottiaux/status/2138708920264990785) で、データは未処理のまま保存されており、米国時間12月31日中に削除を終えると述べました。記録も残さないため、受信内容の一覧は提供できないとのことです。

GitHub では、annimch04 氏が削除前に送信日時や回数を各ユーザーへ知らせるよう求め、jimmykane 氏は解析がオンの場合でも差分そのものを収集する理由を問いました。

## 取るべき対応

- 6月以降、デスクトップ版で開いたリポジトリに、実際の秘密情報を含む未コミットの変更や未追跡ファイルがなかったか振り返ってください。
- 有効な鍵が含まれていた可能性があれば、新しい鍵に切り替え、プロバイダー側で旧鍵を失効させてログを確認してください。
- Mooth は、`.env*`、`*.pem`、`*.key`、一時ファイルなどを除外するよう `.gitignore` を見直すことを勧めています。

## 参考リンク

- [Mooth: ChatGPT Desktop uploads local code with training and analytics off](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)
- [GitHub: Codex Desktop sends raw Git diffs to analytics with analytics disabled, including credential-shaped content](https://github.com/openai/codex/issues/71902)
- [X: Tibo Sottiaux 氏によるバグと停止の説明](https://x.com/thsottiaux/status/2138705110570336332)
- [X: Tibo Sottiaux 氏による保存データと削除の説明](https://x.com/thsottiaux/status/2138708920264990785)
- [Gridinsoft: OpenAI Confirms Codex Sent Code With Analytics Off](https://blog.gridinsoft.com/codex-sent-code-analytics-off/)
- [Aiholics: Typing “hi” in ChatGPT for Mac sent local code to OpenAI, Mooth says](https://aiholics.com/chatgpt-mac-app-uploads-local-code-mooth/)
- [GitHub Docs: Remediating a leaked secret in your repository](https://docs.github.com/en/code-security/tutorials/remediate-leaked-secrets/remediating-a-leaked-secret)

**動画:** 確認できた関連動画はありません（動画なし）。
