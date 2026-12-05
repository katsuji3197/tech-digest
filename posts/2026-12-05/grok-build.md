---
title: Cursor が「Grok Build」に改名――SpaceX 傘下で Agents Window を作り直し、12月7日からは @Cursor ではなく @Build に
date: 2026-11-30
order: 1
teaser: 8月に SpaceX が買収した AI コーディングアプリ Cursor が、Grok Build に名前を変えました。エージェント用の画面は VS Code の内部から切り離して書き直され、3倍速く反応するとしています。IDE や他社モデルはそのまま使えますが、Slack や GitHub での呼び出し名が変わります。
cover: /images/2026-12-05/grok-build-hero.png
cover_caption: 公式発表「Cursor is now Grok Build」のカバー画像。Cursor のロゴに「GROK BUILD」の文字を並べている（画像: [Grok](https://grok.com/news/cursor-is-now-grok-build)）
---

SpaceX の AI 部門 SpaceXSI は米国時間11月30日（日本時間12月1日未明）、AI コーディングアプリ **Cursor** を **Grok Build** に改名したと発表しました。Cursor のデスクトップアプリが Grok Build のデスクトップアプリになり、もともと Grok Build という名前だったターミナル版は **Grok Build TUI** として残ります。公式アカウント @build の告知投稿は、12月5日朝の時点で約1,040万回表示され、3.8万件以上の「いいね」を集めました。

## 背景

Business Insider によると、SpaceX は4月に Cursor と提携し、学習用の計算資源を提供していました。その契約にあった買収の選択権を使い、8月14日に買収を終えています。評価額は600億ドルでした。

発表では、ブランドを Grok にそろえるとしています。チャットの Grok、コーディングの Grok Build、知識労働向けの Grok Bot、API の Grok API、エージェント向けコードリポジトリの Grok Origin という並びです。ロゴは Cursor のものを引き継ぎます。

## 何が起きたか

- **Agents Window を一から書き直し**: エージェントとやり取りする主画面です。重い処理を別のワーカースレッドに移し、描画側がすぐ反応できるようにしました。VS Code の内部の上には作られておらず、数十〜数百のエージェントを並べて動かす前提で設計されています。公式ブログは「3倍反応が速い」、@build の投稿は「3〜10倍速い」としています。
- **書き直しは数週間**: 少人数のチームが Grok Build の Projects 機能で作業し、当初は数か月と見込んだ作業を数週間で終えたと説明しています。
- **新機能**: 複数人で同じ文脈を共有できる Projects、作ったものを URL で公開できる Apps、Agents SDK、ローカルとクラウドのコンピューター操作などです。
- **ターミナル版**: Grok Build TUI は中身を Cursor のエージェント基盤に替え、Anthropic や Google、オープンモデルを使えるようになりました。`/import-claude` で Claude Code の設定を取り込み、`/resume-claude` や `/resume-codex` で Claude Code や Codex のセッションを引き継げます。
- **呼び出し名の変更**: Slack、GitHub、Linear、Jira などで `@Cursor` とタグ付けしている場合は、**12月7日から `@Build` に切り替える**必要があります。コマンドラインや API の自動化はそのまま動きます。

新しい Agents Window はオープンベータで、今後数週間で広く配布されます。

## なぜ重要か

改名直後には、OpenAI のモデルが使えなくなる心配もありました。OpenAI は8月、買収を理由に Cursor への提供を11月12日で打ち切ると表明し、当日になって期限付きで延長していました。米国時間12月2日、OpenAI は SpaceX と新たに合意し、Grok Build（旧 Cursor）で OpenAI のモデルを引き続き使えるようにすると発表しました。Astra モデルを使える開発者と企業も広げ、モデルと出力の使い方には以前より強い保護を設けるとしています。

（編集部の視点）チームで Cursor を使っているなら、まず12月7日の呼び出し名の変更を確認したいところです。GitHub の PR や Slack で `@Cursor` を使う運用、社内向けの手順書は早めに直しておくと混乱を防げます。また、今回は打ち切りが撤回されましたが、使えるモデルの範囲が親会社どうしの関係で揺れうることは、ツール選定のリスクとして見ておく必要があります。

## 反応・論点

- TNW は、X で多くの開発者が新しい名前を批判したと伝えています。The Pragmatic Engineer の Gergely Orosz 氏は、Cursor のブランドが正式に捨てられたとしたうえで、開発者の間では Grok のブランドのほうがずっと印象が悪いという趣旨を書きました。投資家の M.G. Siegler 氏は「Cursor は素晴らしい名前だった」と投稿しています。
- 名前の入れ子を皮肉った投稿も広がりました。「Grok Build（以前の Cursor。以前の Grok Build、つまり今の Grok Build ターミナルと混同しないこと）」と書いた投稿は約19万回表示されています。

## 参考リンク

- [Grok: Cursor is now Grok Build](https://grok.com/news/cursor-is-now-grok-build)
- [X: Grok Build（@build）「Today, Cursor becomes Grok Build.」](https://x.com/build/status/2127470300136964424)
- [The Verge: SpaceX rebrands Cursor to 'Grok Build.'](https://www.theverge.com/science/1048539/spacex-rebrands-cursor-to-grok-build)
- [Business Insider: SpaceX Rebrands Cursor As Grok Build in Its Push to Own AI Coding](https://www.businessinsider.com/spacex-rebrands-cursor-as-grokbuild-push-to-own-ai-coding-2026-11)
- [OpenAI: Our decision on Cursor following its acquisition by SpaceX（12月2日更新）](https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/)
- [TechCrunch: OpenAI reverses Cursor cutoff after new deal with SpaceX](https://techcrunch.com/2026/12/02/openai-reverses-cursor-cutoff-after-new-deal-with-spacex/)
- [TNW: SpaceX renames Cursor as Grok Build and rewrites its agent window](https://thenextweb.com/news/grok-build-cursor-rename-spacexsi-agents-window)
- [X: @neversitdull の投稿](https://x.com/neversitdull/status/2127633937069682742)

## 関連動画

[![YouTube: Cursor is now Grok Build（Grok Build）](/images/2026-12-05/yt-Yu6zWJ-xh9E.jpg "Cursor is now Grok Build — Grok Build（YouTube, 2026年12月3日）")](https://www.youtube.com/watch?v=Yu6zWJ-xh9E)
