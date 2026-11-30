---
title: X で炎上・議論の「T3 Code」――複数のコーディングエージェントを1画面で操る OSS、テレメトリ騒動で何が分かったか
date: 2026-11-24
order: 2
teaser: Theo 氏の T3 Code は、Claude Code や Codex などを1つの UI とスマホから操る MIT ライセンスのアプリです。今週、Claude Code と Codex のログインファイルから ID を読んで送っていたことが X で問題になり、すぐに修正されました。使い方とオプトアウトの方法をまとめます。
cover: /images/2026-11-28/t3-code-hero.jpg
cover_caption: README のヒーロー画像。デスクトップ版で Claude のスレッドを進め、スマホ版で Codex のコマンド実行を承認している（画像: [GitHub: pingdotgg/t3code](https://github.com/pingdotgg/t3code)）
---

Theo Browne 氏（t3.gg）と同氏の会社 T3 Tools が開発する **T3 Code** が、今週 X で大きな議論になりました。ほかのツールのログインファイルから ID を読み取って送っていたことが見つかり、プライバシーの問題になりました。T3 Code に触れた投稿は11月21日からの1週間で約2万件です（X の投稿数集計）。

## T3 Code とは

README は「コーディングエージェントのためのオープンソースのコントロールプレーン」と説明しています。手元で動く Claude Code、Codex、Cursor、OpenCode などのエージェントを1つの UI で操るアプリです。GitHub のスターは約8.2万です。

## 何ができるか

- **手持ちのサブスクで動く**: トークンを再販せず、サインイン済みのエージェントを動かします。
- **エージェントをまたぐ**: スレッドの途中でモデルを替えたり、Claude から Codex に作業を渡したりできます。
- **スマホから承認**: 1つのサーバーにデスクトップ・Web・iOS／Android がつながります。
- **Git 連携**: スレッドごとの worktree で作業し、差分確認から PR 作成まで1ボタンで行えます。

## なぜ話題か

Indie Hackers と Relais（競合アプリの開発元）のまとめによると、24日に開発者がリポジトリを調べ、テレメトリが3月から既定でオンだったこと、サイトに一時「No telemetry」と掲げていたこと、起動時に `~/.codex/auth.json` と `~/.claude.json` を読んでアカウント ID のソルトなしハッシュを送っていたことを指摘しました。

Theo 氏は「ソースを閉じる」と投稿した直後に、侵襲的なテレメトリを削除する修正 PR を公開しました（日本時間25日早朝）。続けて自分の全イベント95,789件を公開し、「本当に侵襲的か判断してほしい」と呼びかけた投稿は約124万回表示されました。

EveryDev.ai が v0.1.11 の通信を調べたところ、初回起動の約10秒後、サインイン前に Codex のアカウント ID のハッシュが送られ、再インストールしても同じ値でした。コードやプロンプトは送られていませんでした。

## 使い方

README にある導入方法です。

```bash
brew install --cask t3-code
```

```bash
curl -fsSL https://t3.codes/install.sh | sh
```

インストールせずに試すなら `npx t3@latest` です。事前に `claude auth login` や `codex login` でエージェントにサインインしておきます。

テレメトリは、公式ドキュメントのとおり環境変数を設定して再起動すると止まります。デスクトップ版はシェルのプロファイルに書きます。

```bash
export DO_NOT_TRACK=1
```

管理者はマネージドポリシーで `"telemetry": false` を配布でき、CI 環境では既定で無効です。

## 料金・ライセンス

ソースは **MIT ライセンス**で、README は「何も売っていない」としています。ただし T3 Code の名前やロゴは MIT の対象外で、フォークは自分のブランドで出すよう求めています。

## 注意点・制限

- テレメトリは今も**既定でオン**です。送るのはモデル名、トークン数、所要時間などで、プロンプトやファイルの中身は含まないとドキュメントは説明しています。
- ログインファイルを読む処理は修正済みですが、古い版は更新するまで送り続けます（Indie Hackers）。安定版は日本時間27日に v0.1.13 が出ています。

## 類似との違い

README は Codex のデスクトップアプリ、Conductor、Claude Desktop、Cursor Glass に刺激を受けたと書いています。（編集部の視点）特定ベンダーに縛られず、複数のエージェントをスマホからも扱えるのが強みです。

## 参考リンク

- [GitHub: pingdotgg/t3code](https://github.com/pingdotgg/t3code)
- [T3 Code Docs: Product usage data and diagnostics](https://github.com/pingdotgg/t3code/blob/main/docs/user/telemetry.md)
- [Indie Hackers: A coding app stops using Claude and Codex sign-in files to count users](https://www.indiehackers.com/post/news/a-coding-app-stops-using-claude-and-codex-sign-in-files-to-count-users-3BYT5WHmfqtQZxUEmX8O)
- [EveryDev.ai: T3 Code v0.1.11 sends hashed OpenAI and Claude account IDs at first launch](https://www.everydev.ai/p/tool-t3-code-v0111-sends-hashed-openai-and-claude-account-ids-at-first-launch)
- [Relais: The T3 Code drama, tweet by tweet: what happened](https://getrelais.app/blog/t3-code-drama)
- [X: Theo「I just removed all the invasive telemetry from T3 Code.」](https://x.com/theo/status/2125318643357745548)
- [X: Theo「Okay, let's have an honest conversation about the telemetry data in T3 Code.」](https://x.com/theo/status/2125332390239494211)

## 関連動画

[![YouTube: T3 Code Got Caught Reading Your Claude and Codex Files（Rob's Verdict）](/images/2026-11-28/yt-rGHNh-HnEdo.jpg "T3 Code Got Caught Reading Your Claude and Codex Files — Rob's Verdict（YouTube, 2026年11月25日）")](https://www.youtube.com/watch?v=rGHNh-HnEdo)
