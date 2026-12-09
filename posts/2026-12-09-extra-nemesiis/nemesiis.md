---
title: IIS の認証不要 RCE「NemesIIS」（CVE-2026-142748、CVSS 9.8）を12月パッチで修正――悪用中の Exchange OWA ゼロデイ（CVE-2026-145693）はまだ未修正
date: 2026-12-08
order: 1
teaser: Microsoft の12月の月例更新で、IIS と ASP.NET（.NET Framework）の認証不要 RCE「NemesIIS」が修正されました。一方、攻撃が確認されているオンプレ Exchange の OWA ゼロデイは12月の Exchange 更新でも直っておらず、緊急の緩和策が効いているかの確認が必要です。
cover: /images/2026-12-09-extra-nemesiis/nemesiis-hero.jpg
cover_caption: Searchlight Cyber の NemesIIS 発表記事のヘッダー画像（画像: [Searchlight Cyber](https://www.slcyber.io/research/nemesiis)）
---

Microsoft は12月8日（米国時間、日本時間9日未明）の月例更新で、IIS と ASP.NET（.NET Framework）の認証不要 RCE **「NemesIIS」（CVE-2026-142748、CVSS 9.8）** を修正しました。一方、攻撃確認済みのオンプレ Exchange Server の OWA ゼロデイ **CVE-2026-145693（CVSS 9.3）** は、同日の Exchange の更新にも含まれていません。

## 背景

NemesIIS は Searchlight Cyber が OpenAI の「Daybreak」モデルを使って見つけ、12月2日に Microsoft へ報告しました。Exchange の件は12月6日に Microsoft が「悪用を検知」として公表し、翌7日に米 CISA の悪用済み脆弱性リスト（KEV）入りしました。

## 何が起きたか

**NemesIIS（CVE-2026-142748）**

- 認証も利用者の操作も不要です。欠陥は ASP.NET の実行時コンパイルの処理にあり、第三者のアプリも影響しうるとしています。.NET 5 以降と .NET Core は対象外です（Microsoft）。
- **悪用状況**：Microsoft 公開時点の評価は「悪用なし」。その後 Searchlight Cyber は日本時間9日16時ごろ、「公開された PoC と実際の悪用を確認した」として技術詳細を公開しました。

**Exchange OWA（CVE-2026-145693）**

- オンプレミス版 Exchange Server SE の全更新レベルが対象で、Exchange Online は影響なし（Microsoft）。
- 細工したメールを利用者が OWA で開くと、一定の条件でそのセッションでスクリプトが動き、なりすましてメールを読んだり送ったりできるとされています（Microsoft）。
- Exchange チームは、12月の更新に「恒久的な修正はまだない」と明言しています。

## やるべきこと

1. **.NET Framework の更新**：OS と .NET の版で KB が違います（Windows Server 2025 は KB5137282、2022 は KB5137287／KB5137284 など。一覧は MSRC）。
2. **再起動**：Microsoft は更新後の再起動を求めています。
3. **Exchange SE の緩和策の確認**：5月の CVE-2026-42897 と同じ緊急緩和策で、EM Service が自動適用します（手動は EOMT：`.\EOMT.ps1 -CVE "CVE-2026-145693"`）。適用状況は Exchange Health Checker で確認を。IE や Edge の IE モードでは効きません（Microsoft）。

## なぜ重要か

（編集部の視点）NemesIIS は自作の ASP.NET アプリがなくても関係しうるので、IIS が入ったサーバーの洗い出しから始めたいところです。Exchange は「12月の更新を入れれば安心」と誤解しやすい点に注意です。

## 反応・論点

- 月例更新の件数は BleepingComputer が1,541件、Microsoft のリリースノートは自社 CVE 1,329件。Microsoft が悪用ありとするのは Exchange の件と Azure API Management の CVE-2026-139934 です。
- OpenAI は「守る側に残された時間は狭まっている」と書いています（OpenAI）。
- Censys はネットから見える OWA を211,794件数えています。

## 参考リンク

- [Microsoft: CVE-2026-142748 .NET Framework Remote Code Execution Vulnerability](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748)
- [Microsoft: CVE-2026-145693 Microsoft Exchange Server Spoofing Vulnerability](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145693)
- [Searchlight Cyber: NemesIIS（発表）](https://www.slcyber.io/research/nemesiis)
- [Searchlight Cyber: NemesIIS: The Path to RCE in Microsoft IIS](https://www.slcyber.io/research/nemesiis-writeup)
- [OpenAI: Scaling a coordinated response to critical vulnerabilities](https://openai.com/index/vulnerability-response-with-ai/)
- [Microsoft Exchange Team: Addressing the Exchange Server December 2026 vulnerability CVE-2026-145693](https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588)
- [Microsoft Exchange Team: Released: December 2026 Exchange Server Security Updates](https://techcommunity.microsoft.com/blog/exchange/released-december-2026-exchange-server-security-updates/4579442)
- [Censys: Dec 7 Advisory: Microsoft Exchange Server OWA Cross-Site Scripting [CVE-2026-145693]](https://censys.com/advisory/cve-2026-145693/)
- [BleepingComputer: Microsoft December 2026 Patch Tuesday fixes 1,541 flaws, four zero days](https://www.bleepingcomputer.com/news/microsoft/microsoft-december-2026-patch-tuesday-fixes-1-541-flaws-four-zero-days/)

**動画:** 確認できた関連動画はありません（動画なし）。
