---
title: Node.js 26 系の JSON.parse() に認証不要の緊急 RCE（CVE-2026-143945）――try/catch では防げず、26.15.1 へ即更新を
date: 2026-12-18
order: 1
teaser: Node.js 26.0.0〜26.15.0（V8 14.6）の JSON.parse() に解放後使用のメモリ破損（CVSS 3.0 9.8）が見つかり、公式バイナリに対する RCE 実証コードが報告された。Node.js 24／22 は対象外。
cover: /images/2026-12-18-extra-nodejs-php-vulns/nodejs-hero.png
cover_caption: Node.js 26.15.1 のセキュリティ告知バナー（画像: [The Node.js Project](https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability)）
---

Node.js プロジェクトは2026年12月17日（UTC、日本時間18日未明）、**Node.js 26.0.0〜26.15.0** の `JSON.parse()` に深刻度「Critical（緊急）」のメモリ破損脆弱性（**CVE-2026-143945**、CVSS 3.0 スコア **9.8**）があると公表し、修正版の **Node.js 26.15.1** へ速やかに更新するよう呼びかけました。認証なしで細工した JSON を送るだけでプロセスをクラッシュさせられ、条件がそろえばリモートコード実行（RCE）にもつながります。

## 背景

`JSON.parse()` の実装は Node.js が同梱する JavaScript エンジン **V8** にあります。今回の原因となった不具合は V8 14.6 に含まれており、V8 側の上流では2026年10月の時点で修正済み（コミット `c00d450dc609`）でした。Node.js 26.15.1 は12月17日に通常リリースとしてこの修正を取り込んでいましたが、リリース準備後にセキュリティ上の深刻な影響が確認されたため、通常は避ける木曜・金曜かつ休暇前のタイミングにもかかわらず緊急告知に踏み切ったとしています。

## 何が起きたか

公式セキュリティ告知および JFrog Security Research の解説によると、深くネストされた不正な JSON を `JSON.parse()` が拒否する際、V8 14.6 のパーサー（`JsonParser::ParseJsonValue()`）が内部状態を不整合のままにし、解放後使用（use-after-free）によるメモリ破損を引き起こします。`SyntaxError` は通常通り投げられますが、**その時点でメモリはすでに壊れているため、`try`/`catch` で例外を捕捉しても防げません**。

影響を受けるのは以下のバージョンです。

- **Node.js 26.0.0〜26.15.0**（修正版: **26.15.1**）
- **Node.js 27 alpha**（27.0.0-alpha.0.3.0 まで。修正版: **27.0.0-alpha.0.4.0**）
- **Node.js 24 および 22 は影響なし**（古い V8 を同梱しており該当コードを含まない）

直接 `JSON.parse()` を呼ぶコードだけでなく、`Request.json()`、`Response.json()`、`node:stream/consumers` の `json()`、さらに Express や Next.js などフレームワークの JSON ボディパーサー経由でも影響します。Node.js セキュリティチームは、公式の 26.15.0 バイナリで動く最小構成の HTTP アプリに対して RCE が成立する実証コードを受領し、再現を確認しました。実証コードの成立には「パース済み JSON をレスポンスで返すエンドポイント」「対象の公式バイナリ」「nginx などのリバースプロキシを挟まない直接接続」の3条件が必要でしたが、公式は「条件を満たさなくてもクラッシュは起きるうえ、別の悪用手法が存在する可能性もある」と明言しています。

## なぜ重要か

フロントエンドやフルスタックの現場では、BFF・SSR（Next.js 等）・API サーバーのいずれでも外部からの JSON パースは避けて通れません。`node:26` タグで構築したコンテナイメージも、26.15.1 以降で再ビルドしない限り脆弱なまま残ります（編集部の視点）。まず本番・CI・ローカルの各環境で `node --version` を確認し、26 系を使っていれば週末を待たずに 26.15.1 へ引き上げるべき案件です。24 系・22 系は対象外なので、慌てて全環境を止める前にメジャーバージョンを切り分けるのが実務的です（編集部の視点）。

## 反応・論点

Node.js プロジェクトは告知の中で「木曜や金曜、休暇前のセキュリティ公開は普段避けているが、Critical な脆弱性のため修正と周知を優先した」と異例のタイミングで謝罪を添えています。JFrog Security Research も同日（17日）に詳細な解説記事を公開し、ほぼすべての Node.js エンドポイントが JSON パースに依存する点と、`try`/`catch` が緩和策にならない点を強く警告しました。国内でも18日午前に ITmedia NEWS や窓の杜が速報し、X でも関連投稿が1,600件超に急増しています。

## 参考リンク

- The Node.js Project: [Node.js 26.15.1 fixes a critical vulnerability in JSON.parse](https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability)
- JFrog Security Research: [All You Need to Know About CVE-2026-143945](https://research.jfrog.com/post/all-you-need-to-know-about-cve-2026-143945)
- 窓の杜: [「Node.js 26」系統に緊急のアップデート、リモートコード実行のおそれ](https://forest.watch.impress.co.jp/docs/news/2165882.html)
- ITmedia NEWS: [Node.js 26系に「緊急」脆弱性、遠隔からコード実行の恐れ　今すぐ更新を](https://www.itmedia.co.jp/news/article/2612/18/2000004178/)

## 関連動画

**動画:** 確認できた関連動画はありません（動画なし）。
