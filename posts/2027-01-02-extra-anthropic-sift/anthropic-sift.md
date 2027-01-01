---
title: Anthropic、Claude のチャットタイトルを不正検知業者 Sift に約2年半送っていたと公表――全プランが対象、一部はスマホの位置情報も
date: 2027-01-01
order: 1
teaser: Web 版と Claude Desktop では2024年6月から2026年12月まで、全プランのチャットタイトルが Sift に送られていました。Team・Enterprise も含まれます。
cover: /images/2027-01-02-extra-anthropic-sift/anthropic-sift-hero.png
cover_caption: "Claude ヘルプセンターで公表された（画像: [Claude Help Center](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider)）"
---

Anthropic は1月1日（米国時間）、Claude のチャット、プロジェクト、アーティファクトの**タイトルを、不正検知業者の Sift に意図せず送っていた**と[ヘルプセンターで公表](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider)しました。Web 版と Claude Desktop では2024年6月から2026年12月まで、**全プラン**が対象です。一部では、スマートフォンアプリの位置情報も送られていた可能性があります。同社は「Sift はこれらのデータを必要としておらず、送るべきではなかった」としています。

## 背景

Sift は、偽アカウントや不正利用を見つけるために Anthropic が使っている外部の業者です。MACCUS の報道によると、AI 研究者の David Bellamy 氏が12月31日、自分の Mac に残っていた Sift 宛てのリクエストに非公開のチャットのタイトルが入っていたという証拠を GitHub で公開しました。Anthropic の公表は、その翌日です。

Claude Desktop では、端末情報を調べる隠しテスト「Umber Finch」が12月15日から27日まで動いていたことも、先週問題になっていました。Anthropic は12月29日、このテストは「チャットや文書、入力内容は読んでいない」と説明していました。12月30日（水）には、このテストについて有料ユーザー2人が集団訴訟を起こしています（MACCUS）。

## 何が起きたか

ヘルプセンターによると、Sift に送られたデータと期間は次のとおりです。

- **チャットタイトル**: Web 版と Claude Desktop（全プラン）は2024年6月〜2026年12月。Web 版の Claude Code は2026年1〜5月、Claude Desktop 内の Claude Code は2026年1〜12月、Claude Duet は2026年9〜12月
- **ページのアドレス**: プロンプトを入れたリンクから Claude を開いた場合、アドレスにそのプロンプトが含まれていた可能性がある。Claude Console では、検索文字列、使用量のフィルター、共有された Playground リンクのプロンプトの冒頭が含まれていた可能性がある
- **位置情報（限定的）**: 位置情報の利用を許可したスマホアプリで、2025年9月〜2026年7月に出たバージョンの場合

![製品ごとに Sift へ送られた期間を示した横棒グラフ。Web 版と Claude Desktop のタイトルが2024年6月から2026年12月まで続いている](/images/2027-01-02-extra-anthropic-sift/anthropic-sift-2.png "製品ごとの送信期間（画像: [MACCUS](https://maccus.fr/en/anthropic-sift-chat-titles-location/)、データ: Anthropic）")

タイトルの多くは Claude が自動で作る短い要約ですが、**プロンプトをそのまま引用することもあり、ユーザーが書き換えることもできる**と同社は書いています。会話の全文は送られていません。Claude API、Amazon Bedrock、Google Vertex AI、Microsoft Foundry、ターミナルの Claude Code（CLI）、サードパーティーモードの Claude Desktop、Claude for Government は対象外です。Sift は、タイトルを自社のモデルの学習に使っていないと説明しているそうです。

ユーザーがやることは2つです。iOS・Android アプリはバージョン 1.260709 以降にすること、Web 版と Claude Desktop では開いているタブを再読み込みして Claude Desktop を再起動することです。Anthropic は、ほかのすべての業者に渡しているデータも監査するとしています。

## なぜ重要か

チャットタイトルには、顧客名や公開前のプロジェクト名が入りがちです。Team・Enterprise プランも対象なので、**会社の情報が社外の業者に渡っていた**ことになります。社内で Claude を使っている場合は、情報管理の担当者への報告が必要になるかもしれません（編集部の視点）。

フロントエンドの目線では、不正検知やアナリティクスのスクリプトが、**ページタイトルと URL をそのまま集める**ことの怖さがよく分かる例です。SPA で `document.title` や URL にユーザーの入力を入れていると、外部のスクリプトにも届きます。自分のプロダクトで同じことが起きていないか、見直すきっかけになります（編集部の視点）。

## 反応・論点

MACCUS によると、Anthropic のエンジニアリング責任者 Rahul Patil 氏は X で謝罪し、「この1週間で2件のプライバシー問題を公表したが、私たちから直接聞く前に、どこかで読んだ人が多いと思う。伝えるのが遅すぎた」という趣旨を書きました。今後は、守るべきプライバシー原則の公開、業者の監査結果の報告、不要なデータ収集の削除に取り組むとしています。この投稿には、どちらの問題も「外部からの発見で明らかになった」というコミュニティノートが付いたそうです。

MACCUS は、影響を受けた人数や、データの削除がいつ終わるか、本人に通知するかは分かっていないと指摘しています。また、Sift のプライバシーポリシーには、顧客のデータを自社の不正検知モデルの学習に使うという記述があることも紹介しています。

## 参考リンク

- [Claude Help Center: Chat titles and location data erroneously shared with our fraud prevention provider](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider)
- [MACCUS: Anthropic admits Claude fed chat titles to Sift for two and a half years](https://maccus.fr/en/anthropic-sift-chat-titles-location/)

**動画:** 確認できた関連動画はありません（動画なし）。
