---
title: Ansible Galaxy に不正侵入、12月7日にゼロデイ悪用と Lava が公表――サイトは12月26日から停止中、7日以降に取得したコレクションは改ざん確認を
date: 2026-12-28
order: 1
teaser: セキュリティ企業 Lava が、Ansible の公式レジストリ「Ansible Galaxy」の本番インフラが12月7日にゼロデイ脆弱性を悪用して侵害されたと公表しました。Ansible コミュニティの運営側もセキュリティインシデントを認め、サイトは停止したままです。コレクションの改ざんは確認されておらず、Lava は12月7日以降に取得したコレクションの完全性確認を呼びかけています。
cover: /images/2026-12-29-extra-ansible-galaxy-compromise/ansible-galaxy-compromise-hero.jpg
cover_caption: "Lava が公開した Ansible Galaxy 侵害に関するブログのビジュアル（画像: [Lava](https://lava.security/blog/ansible-galaxy-compromise)）"
---

セキュリティ企業 Lava は12月28日、Ansible の公式レジストリ「**Ansible Galaxy**」の本番インフラが、**12月7日にゼロデイ脆弱性を悪用して侵害された**と公表しました。Ansible コミュニティの運営側も同日、インシデントを認めています。サイトは日本時間29日朝も停止したままです。

## 背景

Ansible Galaxy は、自動化ツール Ansible のコードを「コレクション」や「ロール」として共有する公開レジストリです。Lava によると数千のコレクションがあります。

## 何が起きたか

- **12月7日**: Lava によると、攻撃者がゼロデイ脆弱性を悪用して Galaxy の本番インフラを侵害。技術詳細は非公開です。
- **12月26日**: Lava が侵害を発見し、同日 Red Hat に報告。同日16時25分（UTC、日本時間27日1時25分）、フォーラムに「メンテナンスのため停止中」とするスレッドが立ちました。
- **12月28日**: 運営側が投稿を更新（14時20分 UTC、日本時間23時20分）し、インシデントを認めました。封じ込めとして、サイト停止、認証情報のローテーション、全セッション無効化を挙げています。

ゼロデイと12月7日という日付は Lava の説明で、運営側の告知には出てきません。**コレクションが実際に改ざんされたかは未確認**です。

## なぜ重要か

Lava は、高い権限で動くことの多いインフラ自動化では、侵害されたコレクションがその権限を引き継ぎうると指摘します。また、**バージョン固定だけでは安心できない**としています。固定できるのはバージョン名で、その名前で配られたファイルが承認済みのリリースと同じ中身だとは保証しないためです。

（編集部の視点）CI が裏で Galaxy からコレクションを取っているフロントエンドのチームもあるでしょう。配布元自体が侵害されれば、バージョン固定だけでは同じ中身が入る保証になりません。

## 影響を受けたか確かめる方法と当面の対処

Lava は、12月7日以降にミラーやキャッシュ経由も含めて Galaxy から取得したコレクションの確認を勧めています。

- CI/CD や社内リポジトリ、ミラー・プロキシが自動取得したものも含め該当コレクションを洗い出し、ビルドログやアーカイブを保全する。
- 照合には当時のビルドで保存したファイルを使う。取り直しても、今配られているものしか分からないためです。
- アーカイブがあれば SHA-256 を承認時の記録値と、インストール済みファイルだけなら承認済みビルドの信頼できるコピーと比べる。署名されていれば、信頼できる鍵でマニフェストを検証する。

チェックサムの違いは再パッケージでも起こりえますが、説明できなければ、実行先が侵害された可能性があるとみなして、自動化がアクセスできた認証情報をローテーションするよう勧めています。

## 反応・論点

- **Jeff Geerling 氏**: X で停止がセキュリティ関連だと伝え、Galaxy 経由のコレクションで本番をデプロイする人がいるため気が重い、という趣旨を書きました。
- **フォーラム**: 利用者が GitHub から直接入れる手順を共有し、スタッフの Felix Fontein 氏は依存関係も入れ、リリースタグを使うよう勧めています。
- **StepSecurity**: 公開ミラーの記録から、12月7〜26日に公開された1,026バージョンを検証し、悪意ある変更は見つからなかったと報告。ただし全面的な安全宣言ではないとしています。

## 参考リンク

- [Lava: Lava Research Team Uncovers Major Breach of Ansible's Official Registry](https://lava.security/blog/ansible-galaxy-compromise)
- [Ansible Community Forum: Galaxy.ansible.com currently down](https://forum.ansible.com/t/galaxy-ansible-com-currently-down/47041)
- [HOL: Ansible Galaxy compromise on 7 December and checking collections downloaded since then](https://hol.org/blog/ansible-galaxy-compromise)
- [StepSecurity: Ansible Galaxy Compromise: What We Verified Across 1,026 Collection Versions, and How to Check Your Exposure](https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure)
- [X: Jeff Geerling の投稿](https://x.com/geerlingguy/status/2137592775579431396)

**動画:** 確認できた関連動画はありません（動画なし）。
