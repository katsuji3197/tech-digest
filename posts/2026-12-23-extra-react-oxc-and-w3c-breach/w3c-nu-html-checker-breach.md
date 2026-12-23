---
title: W3C が Nu HTML Checker の認証不要 RCE（GHSA-h42g-x9f9-rgvr、CVSS 9.8）経由で不正侵入被害――32時間潜伏、パスワードハッシュや社内メールが流出の恐れ
date: 2026-12-23
order: 2
teaser: Web 標準化団体 W3C が公開 HTML バリデータの重大な脆弱性（GHSA-h42g-x9f9-rgvr、CVSS 9.8）を突かれ、32時間にわたり内部システムへ侵入されたと公表。全アカウントのパスワードをリセットし、npm「vnu-jar」等も修正版 26.12.22 を公開した。
cover: /images/2026-12-23-extra-react-oxc-and-w3c-breach/w3c-breach-hero.png
cover_caption: "Web 標準化団体 W3C（World Wide Web Consortium）の公式ロゴ（画像: W3C）"
---

Web 標準化団体の W3C（World Wide Web Consortium）は、2026年12月19日〜20日にかけて内部インフラの一部へ不正侵入を受けたと公式ブログで公表した。侵入経路は公開サービス「Nu HTML Checker」に存在した認証不要のリモートコード実行（RCE）脆弱性（**GHSA-h42g-x9f9-rgvr**、CVSS 3.1 **9.8**）で、攻撃者は約 **32時間** にわたり内部へ横展開した。W3C は全アカウントのパスワードをリセットし、全バリデータサービスを一時停止している。

## 背景

Nu HTML Checker（`validator/validator`）は W3C の公開 HTML バリデータを支えるソフトウェアで、Java（Maven の `nu.validator:validator`）や npm パッケージの `vnu-jar`、Docker イメージとしても広く配布されており、Web 制作や CI での HTML 検証に利用されている。公開コンテンツを受け取る Web サービスが内部ネットワークと十分に分離されておらず、長寿命の認証情報が広い権限を持っていたことが被害拡大の背景にあったと W3C は説明している。

## 何が起きたか

12月22日に公開された GitHub Security Advisory（GHSA-h42g-x9f9-rgvr）によると、Nu HTML Checker を Web サービス（`nu.validator.servlet.Main`、`vnu.war`、Docker イメージ等）として稼働させた場合、リクエストの `schema` および `preset` パラメータが `data:` URL を含む任意のスキーマ URL を受け入れていた。Schematron スキーマが XSLT へコンパイルされ、同梱の Saxon 9.1（リフレクションによる Java 拡張関数が有効）で実行されることで、未認証のままサーバー上で任意の OS コマンド実行やローカルファイル読み取りが可能だった。

![Nu HTML Checker の GitHub Security Advisory（GHSA-h42g-x9f9-rgvr）](/images/2026-12-23-extra-react-oxc-and-w3c-breach/w3c-breach-ghsa.png)

W3C の説明によれば、攻撃者は12月19日にこの脆弱性を悪用してバリデータ用サーバー上でコマンドを実行し、その後32時間にわたってサーバー上で見つけた SSH 鍵やシステムパスワード（設定管理やバックアップ基盤の認証情報を含む）を使い、多数のサーバーや設定管理システム、社内ソースコードリポジトリへの読み取り権限を得た。12月20日に未承認のアクセストークン作成に関するアラートで発覚し、同日 16:40 UTC を最後に攻撃者の活動は止まっている。

W3C は攻撃者が閲覧可能だった情報をすべて流出の恐れありとして扱っており、影響範囲には **ハッシュ化された W3C アカウントパスワード**、会員・参加者記録を含む内部データベース、スタッフや理事会のメールボックス、会員限定・理事会向けの内部文書やサポートチケット、社内リポジトリのソースコード・設定、サーバー間通信の認証情報が含まれる。攻撃者はメール内から決済・銀行・暗号資産に関する語句を検索しており、金銭目的とみられる。一方、**公開済みの W3C 仕様書や公開文書への改ざんはなかった** ことが確認されている。

W3C は HTML バリデータに加え、予防措置として CSS Validator や Link Checker などの他バリデータもすべて停止し、全 W3C アカウントのパスワードを強制リセットした。また Nu HTML Checker は12月22日付の **バージョン `26.12.22`** で修正され、起動時に事前読み込みした組み込みスキーマのみを許可するよう変更されたうえ、同梱の jing から Schematron サポートを削除し、Saxon 自体の同梱・依存も完全に廃止された。

## なぜ重要か

第一に、W3C アカウントを持つ開発者や規格策定の参加者は、W3C のパスワード再設定に加えて、**同じパスワードを使い回している他サービスの変更** と、実際のメール文面を引用したフィッシング・偽の振込先変更メールへの警戒が直ちに必要だ（編集部の視点）。第二に、フロントエンドや QA の現場で `vnu-jar` や Docker イメージを社内ツール・Web サービスとして立てている場合は、直ちに `26.12.22` 以降へ更新し、インターネットに公開していたインスタンスは侵害済みの前提でアクセスログ（`schema` / `preset` パラメータ、POST ボディ含む）とサーバーを確認する必要がある。なお CLI（`vnu` や `java -jar vnu.jar`）単体の利用は、信頼できないスキーマ URL を渡していない限り直接の影響は受けない。

## 参考リンク

- W3C 公式ブログ: [Security incident of 19–20 December 2026](https://www.w3.org/blog/2026/security-incident-of-19-20-december-2026/)
- W3C Status: [System intrusion](https://status.w3.org/incidents/rldclvrkyfxb)
- GitHub Security Advisory: [GHSA-h42g-x9f9-rgvr — Remote code execution in the checker service through request-supplied schemas](https://github.com/validator/validator/security/advisories/GHSA-h42g-x9f9-rgvr)

## 関連動画

**動画:** 確認できた関連動画はありません（動画なし）。
