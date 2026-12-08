---
title: HashiCorp の CI が乗っ取られ、リリース署名鍵が流出の恐れ――Terraform・Vault の自動アップグレードは一時停止を
date: 2026-12-08
order: 1
teaser: 2つのボットアカウントが12リポジトリで秘密情報を盗むワークフローを実行。リリース鍵や署名サービスの資格情報が外に出た可能性があり、HashiCorp は新規リリースを制限しています。
cover: /images/2026-12-08-extra-hashicorp-ci-breach/hashicorp-hero.jpg
cover_caption: HashiCorp の CI 攻撃を伝える The Hacker News の記事画像（画像: [The Hacker News](https://thehackernews.com/2026/12/hashicorp-urges-users-to-pause.html)）
---

Terraform や Vault を手がける HashiCorp（2025年に IBM が買収）の CI 環境が攻撃され、ソフトウェアのビルド・署名・配布に使う資格情報が盗まれた可能性があることが分かりました。HashiCorp は日本時間8日未明にセキュリティ情報「HCSEC-2026-64」を公開し、新しいリリースを制限したうえで、Terraform や Vault などの**自動アップグレードを一時的に避ける**よう利用者に呼びかけています。公開済みのリリースが改ざんされた証拠はまだ見つかっていません。

## 背景

HashiCorp の製品は、クラウド基盤をコードで管理する Terraform、秘密情報を管理する Vault、Consul、Packer など、インフラの土台として広く使われています。BleepingComputer によると、顧客は4,800社を超え、Fortune 500 の85%が含まれます。Terraform のプロバイダーや本体は、HashiCorp の CI で作られ、署名されて Terraform Registry や公式サイトから配られます。この「作って署名して配る」仕組みそのものが今回の標的でした。

## 何が起きたか

- **12月5日（土）**、HashiCorp の正規のボットアカウント `hc-github-team-secure-vault-core` と `hashibot-web` が、12のリポジトリにブランチを push しました。対象には Vault、Consul、Packer、開発者サイト（dev-portal）、AWS・Google・Azure・HCP の Terraform プロバイダーが含まれます。ブランチには、CI の秘密情報やクラウドの認証トークンを盗む GitHub Actions のワークフローと Go のテストが仕込まれていました（Aikido）。
- 攻撃は約6時間続きました。攻撃者はブランチを数分で消し、プルリクエストも3件をマージせずに閉じています。main やリリース用ブランチには何もマージされていません。
- StepSecurity が GitHub の公開記録から再構成したところ、攻撃者のファイル25個（29コミット）と80回以上のワークフロー実行が見つかりました。GitHub が一部の実行を保留すると、攻撃者は約80分のあいだに手口を6回変え、最後は外部と通信せずに秘密情報をワークフローの成果物やログに書き出す方式に切り替えています。ログでは Base64 や16進数に変換して、GitHub の秘密情報マスクをすり抜けていました。

![StepSecurity による攻撃のタイムライン図](/images/2026-12-08-extra-hashicorp-ci-breach/hashicorp-stepsecurity.jpg "攻撃者が手口を次々に変えた流れを示す StepSecurity の図（画像: [StepSecurity](https://www.stepsecurity.io/blog/hashicorp-ci-bot-compromise-timeline)）")

- 流出した可能性があるのは、本番とステージングのリリース鍵（`HC_RELEASES_KEY_PROD` など）、署名サービス Signore の資格情報、Artifactory のトークン、Terraform Registry へ同期するトークン、複数の GitHub トークン、AWS・Azure の認証情報、そして**開発者サイトの Vercel API トークン**です（Aikido）。Vercel のトークンがあれば、公式サイトのダウンロードリンクやインストール手順を書き換えられるおそれがあります。
- HashiCorp は HCSEC-2026-64（12月7日18:51 UTC＝日本時間8日3:51）で事件を認め、影響を受けた資格情報を順次無効化していると説明しました。「公開済みのコミュニティ版やエンタープライズ版のリリースが侵害された証拠は見つかっていない」としています（The Hacker News）。
- StepSecurity によると、日本時間8日15:55（06:55 UTC）の時点で、対象プロジェクトでは攻撃後に新しいリリースは出ていません。直近のリリースは terraform-provider-aws v6.75.0（12月3日）、terraform-provider-azurerm v5.16.0（12月3日）、terraform-provider-google v8.12.0（11月17日）、Consul v2.1.1（12月1日）、Vault v2.2.2（11月12日）です。

## なぜ重要か

いちばんの危険は、すでに出たリリースではなく**次に出るリリース**です。署名の鍵が盗まれていれば、正しい署名の付いた悪意あるバージョンを公式の経路で配れてしまいます。「署名が正しいから安全」という前提が、鍵が無効化されるまでは成り立ちません。

（編集部の視点）フロントエンドのチームでも、Vercel や AWS の設定を Terraform で管理していたり、CI で `hashicorp/setup-terraform` を使っていたりする例は多いはずです。Dependabot や Renovate で Terraform のプロバイダーを自動更新しているなら、いったん止めるのが安全です。また、盗まれたのが npm や PyPI のトークンではなく「CI の中にある秘密情報」だった点は、GitHub Actions を使うすべてのチームに通じる教訓です。正規のボットのアカウントでも、プルリクエストや一時ブランチから秘密情報に触れられる構成になっていないかを見直す価値があります。

## いまやること

研究者と HashiCorp の案内をまとめると、次のとおりです。

1. **バージョンを固定する。** 12月5日より前に出た版に固定し、`.terraform.lock.hcl` をコミットしたままにする。
2. **自動アップグレードを止める。** HashiCorp が鍵の無効化と復旧を発表するまで、対象プロジェクトの新しいリリースは入れない。
3. **GitHub Actions はコミット SHA で固定する。** StepSecurity は、HashiCorp の Actions（`setup-terraform`、`vault-action` など30リポジトリ）にタグの追加や移動はまだないとしたうえで、タグではなく現在のコミット SHA で指定するよう勧めています。
4. **公式サイトのインストール手順をうのみにしない。** 開発者サイトのコマンドやダウンロードリンクは、別の情報源と照らし合わせてから使う（Aikido）。

## 反応・論点

- SafeDep は「正規の2つのボットが push した」と指摘し、公開されたログから、`vault`、`terraform-provider-azurerm`、`go-discover`、`enos` の4リポジトリで秘密情報が攻撃者のサーバーに届いたことを確認しました。一方で、盗んだ資格情報が実際に使われたかどうかは「HashiCorp の内部ログでしか分からない」という趣旨を述べています（The Hacker News）。
- 秘密情報を書き出したワークフローの成果物はすでに期限切れで、GitHub は誰がダウンロードしたかを表示しないため、悪用の可能性は否定できません。
- StepSecurity は、攻撃者が非公開の `vault-enterprise` リポジトリのブランチを参照していたことや、HashiCorp の公開コードにはない CI の内部情報を知っていたことを挙げています。また、コミットの作者情報は本物のボットが一度も使ったことのないもので、簡単なルールで検知できたはずだとしています。
- X では「HashiCorp」を含む投稿が、12月6日（UTC）の16件から7日には772件に増え、8日も夕方までに567件ありました。

## 参考リンク

- [The Hacker News: HashiCorp Urges Users to Pause Automated Terraform and Vault Upgrades After CI Attack](https://thehackernews.com/2026/12/hashicorp-urges-users-to-pause.html)
- [BleepingComputer: HashiCorp GitHub breach exposes keys used to publish software](https://www.bleepingcomputer.com/news/security/hashicorp-github-breach-exposes-keys-used-to-publish-software/)
- [Aikido: Stolen HashiCorp release keys put Terraform and Vault users at risk](https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk)
- [StepSecurity: Six Payloads in 80 Minutes: How the HashiCorp CI Attacker Adapted When GitHub Pushed Back](https://www.stepsecurity.io/blog/hashicorp-ci-bot-compromise-timeline)
- [HashiCorp Discuss: HCSEC-2026-64 - Security Update Regarding HashiCorp CI Systems](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844)

**動画:** 確認できた関連動画はありません（動画なし）。
