---
title: 【号外】IIS の認証不要 RCE「NemesIIS」（CVE-2026-142748）を12月パッチで修正――悪用中の Exchange OWA ゼロデイはまだ未修正
date: 2026-12-09
type: extra
time: "18:30"
summary: Microsoft の12月の月例更新で、IIS と ASP.NET（.NET Framework）の認証不要なリモートコード実行「NemesIIS」（CVE-2026-142748、CVSS 9.8）が修正されました。一方、攻撃が確認されているオンプレ Exchange の OWA ゼロデイ（CVE-2026-145693）は12月の Exchange 更新でも直っておらず、緊急の緩和策の確認が必要です。
---

Windows の Web サーバー IIS と、オンプレの Exchange を使っている組織に関わる月例更新です。どちらの脆弱性が直っていて、どちらがまだ緩和策頼みなのか、何を確認すればいいのかをまとめます。（日本時間9日夕方までの情報です）
