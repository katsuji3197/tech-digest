---
title: HashiCorp が HCP Terraform を全面停止――クラウド版への不正アクセスを確認、復旧めどは未定。保存している認証情報の棚卸しを
date: 2026-12-10
order: 1
teaser: HashiCorp は HCP Terraform（旧 Terraform Cloud）の環境内で不正アクセスを確認し、サービスを全面停止しました。侵入経路や顧客データへの影響は未公表で、再開の時期も示されていません。12月5日の CI 侵害との関係もまだ明らかになっていません。
cover: /images/2026-12-11-extra-hcp-terraform-suspended/hcp-terraform-suspended-hero.jpg
cover_caption: Aikido の脅威情報記事のヘッダー画像。HashiCorp のロゴと「HashiCorp suspends HCP Terraform after unauthorized access」の見出し（画像: [Aikido](https://www.aikido.dev/blog/hcp-terraform-unauthorized-access)）
---

HashiCorp は12月9日16時13分（UTC、日本時間10日1時13分）、セキュリティ情報 HCSEC-2026-64 を更新し、**HCP Terraform**（旧 Terraform Cloud／Terraform SaaS）の環境内で**不正アクセスを確認した**と発表しました。封じ込めのため **HCP Terraform のサービスを停止**しており、同社のステータスページでは HCP Terraform と HCP Waypoint が「**Full outage**」と表示されたままです（日本時間11日8時時点）。再開の時期は示されていません。

## 背景

HCP Terraform は、インフラをコードで管理する Terraform を HashiCorp がホストして提供するクラウドサービスです。ワークスペースごとの変数や state（構成の状態ファイル）、VCS 連携、実行用のトークンなどを預かるため、クラウドのリソースを変更できる認証情報が集まりやすい場所でもあります。

HashiCorp では12月5日に CI システムへの侵害が起きていました。Aikido Security によると、HashiCorp の GitHub ボットアカウント2つ（`hc-github-team-secure-vault-core` と `hashibot-web`）が12のリポジトリに秘密情報を盗むワークフローなどを push し、Vault、Packer、開発者ポータル、AWS・Google・Azure 向け Terraform プロバイダーを含む少なくとも6リポジトリから認証情報が持ち出されました（[12月8日の号外](/posts/2026-12-08-extra-hashicorp-ci-breach/hashicorp-ci-breach/)）。

## 何が起きたか

- **HCP Terraform の停止**: HashiCorp は「インシデント対応手順に沿って調査を進めており、HCP Terraform サービスの停止を含む封じ込めの措置を取った」という趣旨を発表しました（HashiCorp ステータスページ、HCSEC-2026-64）。
- **影響範囲（同社の説明）**: セルフマネージド版・オンプレミス版の Vault、Terraform、Packer、Boundary、Consul、Nomad は今回の不正アクセスの影響を受けておらず、Vault Self Hosted と Terraform Self Hosted の顧客も影響なしとしています。
- **配布物の検証**: releases.hashicorp.com と IBM Passport Advantage で配布しているリリース、Terraform Registry の HashiCorp 製プロバイダー（AWS・Azure・GCP を含む）、Vault プラグインは、真正性・完全性を確認済みとしています。
- **まだ明かされていないこと**: 攻撃者の侵入経路、顧客データ（変数や state など）にアクセスされたかどうか、12月5日の CI 侵害とのつながりは、いずれも公表されていません。同社は、顧客や顧客データへの影響が判明すれば通知するとしています（Help Net Security、TechTarget）。
- **CI 侵害の続報**: 12月8日の更新では、署名鍵「Signore1」が侵害・持ち出しされた証拠はなく、12月4〜8日の署名記録にも不正な署名はなかったとしています。ただし、これは調べた範囲での結論で、調査全体は続いています。

## なぜ重要か

HCP Terraform で本番インフラを回しているチームは、いま **plan も apply も実行できない**状態です。障害対応やリリースのためのインフラ変更が止まるので、緊急時の手順（ローカル実行や Self Hosted への切り替えなど）を持っているかどうかで差が出ます（編集部の視点）。

フロントエンドのチームでも、CDN、DNS、Vercel や Cloudflare のプロジェクト設定を Terraform で管理し、その API トークンを HCP Terraform の変数に入れていることがあります。顧客の秘密情報が盗まれたと確認された場合に備え、**どのトークンがどこに入っているか**をいまのうちに洗い出しておく価値があります（編集部の視点）。

## 反応・論点

Aikido Security は「HashiCorp は顧客の秘密情報が盗まれたとは確認していない。いま役に立つのは、もし確認されたときにすぐローテーションできるよう準備しておくことだ」という趣旨を述べ、次の準備を勧めています（Aikido、TechTarget）。

- ワークスペース変数と変数セットに入っている認証情報を、持ち主とローテーション方法とともに一覧にする
- Terraform の state に、初期パスワードや API トークンなどの秘密が含まれていないか確認する
- ユーザー・チーム・組織・エージェントのトークンと、その使用箇所を一覧にする
- 動的プロバイダー認証（dynamic provider credentials）を使うワークスペースと、その背後のロールや信頼ポリシーを把握する
- VCS 連携から HCP Terraform が届くリポジトリを確認し、クラウドの監査ログで見慣れない利用がないか見る

HashiCorp 自身も、12月7日の勧告（Terraform の依存を lock ファイルで固定する、プロバイダーは Terraform Registry など公式経路からだけ取得する、Terraform やプロバイダーの自動アップグレードを一時停止する）は引き続き有効だとしています。Mitiga の Brian Contos 氏は「ベンダーが分かるのは自分が何を公開したかだけ。届いた成果物が何をしたかは、自分の環境でしか分からない」という趣旨を LinkedIn に投稿し、ログ監視の重要性を強調しました（TechTarget）。

## 参考リンク

- [HashiCorp Services Status: HashiCorp has identified unauthorized access within the HCP Terraform environment](https://status.hashicorp.com/incidents/01M9DS6RZCX399J3JDHHHVJ65W)
- [HashiCorp Discuss: HCSEC-2026-64 - Security Update Regarding HashiCorp CI Systems (Updated: December 9, 2026)](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844)
- [Aikido: HashiCorp suspends HCP Terraform after finding unauthorized access](https://www.aikido.dev/blog/hcp-terraform-unauthorized-access)
- [Help Net Security: HCP Terraform breached, HashiCorp suspends service to contain intrusion](https://www.helpnetsecurity.com/2026/12/10/hashicorp-hcp-terraform-breach-service-suspended/)
- [TechTarget: HashiCorp takes HCP Terraform offline after confirmed intrusion](https://www.techtarget.com/news/hashicorp-takes-hcp-terraform-offline-after-confirmed-intrusion/877029/)

**動画:** 確認できた関連動画はありません（動画なし）。
