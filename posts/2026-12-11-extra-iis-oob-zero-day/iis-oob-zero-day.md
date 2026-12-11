---
title: IIS の新ゼロデイ CVE-2026-105519 に Microsoft が帯域外の緊急更新――Forms 認証と構成ベースのアクセス制限が回避される恐れ
date: 2026-12-10
order: 1
teaser: Microsoft は IIS の新しい脆弱性 CVE-2026-105519 を「悪用を確認済み」として、月例外の緊急更新で修正しました。ASP.NET Forms 認証と構成ベースのアクセス制限を使うアプリが対象で、NemesIIS 用の .NET Framework の更新では直りません。更新後の再起動まで保護されない点にも注意が必要です。
cover: /images/2026-12-11-extra-iis-oob-zero-day/iis-oob-zero-day-hero.jpg
cover_caption: BleepingComputer の記事のヘッダー画像。赤い回路模様を背景にした Microsoft のロゴ（画像: [BleepingComputer](https://www.bleepingcomputer.com/news/security/microsoft-releases-emergency-patch-for-new-iis-zero-day-exploited-in-attacks/)）
---

Microsoft は12月10日（米国時間）、Windows の Web サーバー IIS の脆弱性 **CVE-2026-105519** を修正する**帯域外（out-of-band）の緊急更新**を公開しました。深刻度は「Critical」、**悪用を確認済み**です。BleepingComputer は日本時間11日5時18分付で報じています。「NemesIIS」（CVE-2026-142748）の修正から2日後の、IIS の2件目の緊急対応です。

## 背景

[12月9日の号外](/posts/2026-12-09-extra-nemesiis/nemesiis/)で伝えた NemesIIS は、12月8日の .NET Framework の更新で修正されました。Microsoft は BleepingComputer に「CVE-2026-142748 の調査中に、IIS に影響する別の脆弱性を見つけた」という趣旨を回答しています。Huntress は、両者は別の欠陥で関連の証拠はないとしています。

## 何が起きたか

- **欠陥の中身**: パス等価性の解決の不備（CWE-41）。認証も利用者の操作も不要で、細工したリクエストで攻撃できます。CVSS 8.1（Microsoft）。
- **条件**: アプリが **ASP.NET Forms 認証**と、保護されたエンドポイントへの**構成ベースのアクセス制限**を使っている場合に限られます。すべての環境にある設定ではないため、攻撃の複雑さは「高」です（Microsoft）。
- **影響**: アクセス制限を回避され、構成次第で情報漏えい、保護機能へのアクセス、サービス停止、リモートコード実行に至りえます（MSRC）。悪用の開始時期や攻撃者は明かされていません（BleepingComputer）。
- **更新**: NemesIIS の修正も含む累積更新で、Windows Server 2025 は KB5143580、2022 は KB5143584 など（一覧は MSRC）。Microsoft は「再起動が完了するまで保護されない」としています。
- **米国の動き**: CISA は12月10日（米国時間）に KEV に追加し、連邦機関の期限を12月13日としました。

## やるべきこと

1. **インターネット公開の IIS から更新**し、重要な業務アプリ、残りのサーバーと進める（MSRC）。
2. **再起動して適用を確認**する。Huntress は .NET の修正ではこの欠陥は塞がらないと注意しています。
3. **侵害が疑われる場合**は、classic ASP.NET の machine key が漏れていないかを調べ、漏れていればローテーションする。キーの交換だけでは侵入者を排除できない点にも注意です（MSRC）。
4. Azure Front Door 配下なら Azure WAF を暫定の緩和策にできますが、更新の代わりにはなりません（MSRC）。Defender は `Exploit:Win32/IISMemLeak.BT` として検出します。

## なぜ重要か

（編集部の視点）Forms 認証と web.config の `<authorization>` で管理画面を守る作りは、ASP.NET の社内システムや古い業務アプリでよく見られます。フロントを SPA に作り替えても、API や管理画面が IIS に残っていたり、前段のリバースプロキシが IIS だったりする構成は珍しくありません。「NemesIIS は対応済み」で止まっていないか確かめたいところです。

## 反応・論点

- Huntress はラボで回避と修正を再現できたとみる一方、日本時間11日6時27分時点で顧客環境での悪用は確認していないとしています。同社が NemesIIS の被害として数えたサーバーは、日本時間11日6時16分時点で3,247台です。
- X での CVE-2026-105519 の投稿数は、直近2日間で約2,160件でした（日本時間11日18時時点）。

## 参考リンク

- [Microsoft MSRC: Customer guidance for the out-of-band IIS security update CVE-2026-105519](https://www.microsoft.com/en-us/msrc/blog/2026/12/customer-guidance-for-the-out-of-band-iis-security-update-cve-2026-105519)
- [Microsoft: CVE-2026-105519 Microsoft Internet Information Services Remote Code Execution Vulnerability](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519)
- [BleepingComputer: Microsoft releases emergency patch for new IIS zero-day exploited in attacks](https://www.bleepingcomputer.com/news/security/microsoft-releases-emergency-patch-for-new-iis-zero-day-exploited-in-attacks/)
- [Huntress: Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET](https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet)
- [CISA: Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)

**動画:** 確認できた関連動画はありません（動画なし）。
