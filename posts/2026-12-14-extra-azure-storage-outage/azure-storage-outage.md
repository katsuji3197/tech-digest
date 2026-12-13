---
title: Azure Storage が世界規模で障害――37リージョンで VM・SQL・Key Vault・Web Apps に波及、原因はホストエージェントの不具合か
date: 2026-12-14
order: 1
teaser: 日本時間14日2時30分ごろから Azure Storage の一部が使えなくなり、Virtual Machines や Azure SQL Database、Key Vault、Web Apps などに影響が広がっています。Microsoft はサーバー管理用のホストエージェント（RDAgent）の不具合が原因とみており、全面復旧には少なくとも3時間かかる見込みとしています。
cover: /images/2026-12-14-extra-azure-storage-outage/azure-storage-outage-hero.jpg
cover_caption: The Register の記事に掲載されたイメージ画像（画像: [The Register](https://www.theregister.com/off-prem/2026/12/13/microsoft-has-broken-its-own-cloud-again-this-time-azure-storage-and-a-dozen-downstream-services/5316267)）
---

Microsoft Azure のストレージ基盤「Azure Storage」で、**日本時間14日2時30分ごろ（UTC 13日17時30分）から大規模な障害**が続いています。Azure の状態ページでは、Virtual Machines、Azure SQL Database、Key Vault、Web Apps など依存するサービスにも警告が出ており、**Japan East と Japan West も対象**です。Microsoft はサイバー攻撃の証拠は見つかっていないとし、サーバーを管理するソフトウェアの不具合が原因とみています。

## 背景

Azure Storage は、Blob（オブジェクト）、ファイル共有、テーブル、キューなどを提供する Azure の土台のサービスです。VM のディスクやデータベース、Web アプリの多くがここに依存しているため、ストレージが止まると上のサービスもまとめて止まります。

Microsoft のクラウドでは、11月にも Microsoft 365 で週末をまたぐ障害が起きており、The Register は今回も「Microsoft がまた自分のクラウドを壊した」と報じています。

## 何が起きたか

- **発生**: Azure の状態ページによると、UTC 13日17時30分（日本時間14日2時30分）ごろから、複数リージョンで Azure Storage の一部が使えなくなりました。
- **範囲**: ドイツの Dr. Web は、状態ページ上で**37リージョン**が対象になっていると報じました。The Register は、中国を除くすべての Azure の拠点に影響が出ていると書いています。状態ページの一覧では、Japan East と Japan West でも Storage Accounts、Virtual Machines、Azure SQL Database、Key Vault、Azure Cosmos DB が「Warning」です。
- **波及したサービス**: The Register が UTC 22時（日本時間7時）時点で挙げたのは、Azure Backup、Azure Container Registry、Azure Cosmos DB、Azure Data Explorer、Azure SQL Database、Event Hubs、Key Vault、Logic Apps、Service Bus、Virtual Machines、Virtual Machine Scale Sets、Web Apps です。
- **原因の見立て**: Microsoft によると、ストレージ用サーバーを管理する「ホストエージェント（RDAgent）」が突然終了したり起動できなくなったりして、サーバーが不健全な状態になっています。エージェント内部で**メモリ破損の兆候**が見つかっており、最近のソフトウェアか設定の変更が関係している可能性があるとしています。原因の変更はまだ特定されていません。
- **対応**: Microsoft は通常のデプロイを止め、その後は新たに壊れるサーバーの増え方が落ち着いたといいます。エージェントの状態を消して再起動する復旧手順を確かめ、再起動なしでサーバーが戻ることを確認しました。いまは手作業とスクリプトでこの手順を広げています。
- **見通し**: UTC 22時37分（日本時間7時37分）の更新では、一部の顧客や Azure SQL Database などで回復の兆しがある一方、回復にはばらつきがあり、**全面復旧には少なくとも3時間かかる**という暫定の見積もりです。
- **実害の例**: インドの航空会社 IndiGo は X で、世界的な Microsoft の障害によりシステムとオンラインサービスで断続的な問題が起きていると発表しました（ANI）。

## なぜ重要か

今朝の業務に直接響く可能性があります。Azure 上の API や管理画面、Azure の Key Vault からシークレットを読むアプリ、Azure Container Registry からイメージを取るデプロイなど、**フロントエンドから見えないところで止まっている**ことがあります。フロントエンドのホスティング自体が Azure の外でも、バックエンドや認証、画像ストレージが Azure にあれば影響を受けます。（編集部の視点）

Microsoft は、GRS などの地理冗長ストレージを使っていれば、顧客の操作でペアのリージョンに切り替えられる場合があるとしています。ただし、今回は**ペアの副リージョンも障害を受けている**ことがあり、非同期レプリケーションのため**データを失う恐れ**もあると注意しています。切り替える前に、副リージョンと依存サービスが正常か、最後の同期時刻はいつかを確かめるよう求めています。

今朝やっておきたいのは、Azure Service Health で自分のサブスクリプションへの影響を確かめること、エラー率の監視とアラートを見ること、ユーザー向けに障害の告知を出すかを決めること、そして復旧後にデータの整合性を確かめることです。（編集部の視点）

## 反応・論点

The Register は、ハイパースケールのクラウド事業者は自前より高い信頼性をうたうが、今回のような障害はその約束がいつも守られるわけではないことを示している、という趣旨で論じています。また、悪いコードの変更による障害は Microsoft だけでなく AWS や Google でも起きているとしています。

## 参考リンク

- [Azure status: Azure Storage experiencing issues across multiple regions](https://azure.status.microsoft/en-us/status)
- [The Register: Microsoft has broken its own cloud again – this time Azure storage, and a dozen downstream services](https://www.theregister.com/off-prem/2026/12/13/microsoft-has-broken-its-own-cloud-again-this-time-azure-storage-and-a-dozen-downstream-services/5316267)
- [Dr. Web: Störung bei Azure Storage trifft Microsofts Cloud in 37 Regionen](https://www.drweb.de/azure-storage-stoerung-regionen/)
- [ANI: IndiGo reports technical disruptions amid global Microsoft outage as Azure storage issues hit multiple regions](https://www.aninews.in/news/national/general-news/indigo-reports-technical-disruptions-amid-global-microsoft-outage-as-azure-storage-issues-hit-multiple-regions20261214035649/)

## 関連動画

**動画:** 確認できた関連動画はありません（動画なし）。
