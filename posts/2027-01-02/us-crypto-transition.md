---
title: "米 NIST が暗号の移行を前倒し――P-256 と Ed25519 は非推奨、2027年末以降は原則使用禁止"
date: 2026-12-30
order: 4
teaser: "米国政府は、AI企業による数学的な発見を受け、従来の公開鍵暗号からの移行を急ぐよう求めました。NISTはアルゴリズムごとの新しい期限を示しています。"
cover: /images/2027-01-02/us-crypto-transition-hero.jpg
cover_caption: "ノートパソコンのキーボードの上に置かれた南京錠（画像: [OfficeChai](https://officechai.com/ai/us-government-names-the-cryptography-most-at-risk-from-ai-labs-discoveries-says-dsa-and-pairing-based-crypto-must-be-fixed-immediately/)）"
---

米国国立標準技術研究所（NIST）は2026年12月30日、暗号アルゴリズムの移行に関するページを更新し、P-256やEd25519を含む楕円曲線暗号を非推奨（deprecated）としました。同日、米政府機関は、優先して移行すべき暗号の種類を共同で公表しています。

## 背景

これまで耐量子暗号（PQC）への移行は、将来の量子コンピューターへの備えとして進められてきました。12月には、米国の先端AI企業が、現在使われている暗号に関わる数学的な発見をしたと米政府が警告しました。OfficeChaiによると、12月2日の最初の共同声明には、Amazon、Apple、Cloudflare、Google、Microsoft、OpenAIなども賛同しています。

## 何が起きたか

OfficeChaiによると、12月30日の共同声明はNSA、CISA、NIST、ODNI、ONCDの5機関によるものです。DSA、非推奨のDiffie-Hellmanグループ、楕円曲線のペアリングを使う暗号については「直ちに」、P-256やEd25519を含むその他の素数体上の楕円曲線暗号については「速やかに」移行するよう求めています。P-384とP-521は、この分類から除かれています。

NISTが示した日程は次のとおりです。

- **現在**: P-256、Ed25519など384ビット未満の曲線を使う楕円曲線暗号は非推奨。NISTは今すぐの移行を推奨しています。
- **2027年12月31日以降**: これらの曲線は、既存の署名の検証などのレガシー用途を除き、使用禁止になります。
- **2028年12月31日以降**: RSAや、P-384以上の曲線を使う楕円曲線暗号も非推奨になります。
- **2032年12月31日以降**: 量子コンピューターの影響を受ける公開鍵暗号は、原則として使用禁止になる予定です。

移行先はML-KEM（FIPS 203）、ML-DSA（FIPS 204）、SLH-DSA（FIPS 205）です。NISTは、最近の研究を評価したうえで、これらの耐量子暗号標準の安全性には引き続き確信を持っているとしています。

## なぜ重要か

OfficeChaiは、P-256がWebのTLS接続や証明書で広く使われ、Ed25519がSSHの鍵やソフトウェアの署名で使われていると説明しています。（編集部の視点）フロントエンドのチームでも、認証トークンの署名、CDNや証明書の設定、CIで使うSSH鍵などにこれらの方式が含まれ得ます。使っている暗号方式をライブラリやサービスごとに洗い出し、提供元の移行計画を確認する作業を、年明けの早い段階で始めるのがよいでしょう。

## 反応・論点

Hacker Newsでは、AIによる発見が実際にどの程度の影響を持つのか、どの暗号が破られたのかを問う[コメント](https://news.ycombinator.com/item?id=51126087)がありました。一方で、2028年末までという日程は、変化の速い現状では長すぎるという[意見](https://news.ycombinator.com/item?id=51125897)も出ています。

## 参考リンク

- [NIST CSRC: Cryptographic Algorithm Transitions](https://csrc.nist.gov/projects/crypto-transitions)
- [OfficeChai: US Government Names The Cryptography Most At Risk From AI Labs’ Discoveries, Says DSA And Pairing-Based Crypto Must Be Fixed “Immediately”](https://officechai.com/ai/us-government-names-the-cryptography-most-at-risk-from-ai-labs-discoveries-says-dsa-and-pairing-based-crypto-must-be-fixed-immediately/)

**動画:** 確認できた関連動画はありません（動画なし）。
