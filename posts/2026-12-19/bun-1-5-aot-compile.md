---
title: Bun 1.5 リリース――bun compile で JS/TS を機械語へ AOT コンパイル、型チェック・Lint・Vitest も内蔵
date: 2026-12-18
order: 2
teaser: 既存の JS/TS と npm パッケージをネイティブ実行ファイル化する AOT コンパイラを搭載。Claude Code ではメモリ・CPU を40%削減し、型チェック・Linter・Formatter も単一バイナリに統合されました。
cover: /images/2026-12-19/bun-1-5-hero.png
cover_caption: Bun 1.5 リリース公式バナー（画像：Bun Blog）
---

JavaScript／TypeScript ランタイムの **Bun 1.5** が2026年12月18日に公開されました。最大の目玉は、JavaScript・TypeScript と既存の npm パッケージを事前コンパイル（AOT）して機械語のネイティブ実行ファイルを生成する **`bun compile`** です。さらに型チェッカー（`bun check`）、リンター（`bun lint`）、フォーマッター（`bun fmt`）、Vitest テストファイルの実行まで1つのツールに統合されました。

[![YouTube: Bun v1.5（Bun）](/images/2026-12-19/yt-pDpmOVHI0ls.jpg "Bun v1.5 — Bun（YouTube, 2026年12月18日）")](https://www.youtube.com/watch?v=pDpmOVHI0ls)

## 背景

JS/TS で書いたサーバーや CLI は開発速度に優れる一方、起動の遅さやメモリ消費が問題になると「Go や Rust で書き直す」という選択を迫られがちでした。従来の単一バイナリ化機能はランタイムとバンドル済みコードを同梱して実行時に JIT で動かす仕組みでしたが、Bun 1.5 は言語全体を対象とした本格的な AOT コンパイルへ踏み込んでいます。

## 何が起きたか

`bun compile ./server.ts`（または `Bun.build({ compile: { aot: true } })`）を実行すると、CommonJS や Proxy、`any` を含む既存の JS/TS コードと npm パッケージをそのままネイティブバイナリへ変換します。公式ベンチマーク（Linux x64）では、Express サーバーの初回応答までの起動時間が Node.js 26 で 112ms、Bun JIT で 78ms のところ、**`bun compile` では 22ms（Bun JIT 比 3.5倍高速）**になり、負荷時のピークメモリも **88 MiB から 53 MiB へ 39% 削減**されたとしています。

本番での実証例として、**Claude Code が v2.1.339 で Bun JIT から AOT コンパイラへ切り替えた結果、メモリと CPU 消費を 40% 削減、起動を 20% 高速化、バイナリサイズを 22% 縮小**したデータも公表されました（macOS のメモリフットプリントは 135 MiB で 59% 減）。

あわせて開発ツール群も一気に本体へ取り込まれています。

- **`bun check`**：`typescript-go` をベースにした内蔵型チェッカー。公式は `tsc` 7.1 より最大 3.7 倍高速としています。
- **`bun lint`**：1,048 ルールを備えた内蔵リンター。既存の ESLint や oxlint 設定をそのまま利用可能。
- **`bun fmt`**：Prettier 互換の内蔵フォーマッター。Prettier や oxfmt 設定を引き継げ、JS/TS/CSS/HTML/Vue/Svelte/Markdown などに対応。
- その他、`bun test` での Vitest テスト実行、`Bun.serve()` の HTTP/2 対応、アイドル時サーバーの CPU 消費 71〜91% 削減、gzip 5倍・Brotli 最大 30倍の高速化、`bun build --dts`／`--library`、1,300件超の Issue 修正が含まれます。

なお、`Bun.serve()` と `bun build` がデフォルトで本番モードになるほか、`bun test` の非同期アサーションに `await` が必須になるなど破壊的変更も入っています。

## なぜ重要か

フロントエンド・BFF 周辺のツールチェーンは、ランタイム・型チェック・Lint・Format・テストをそれぞれ別ツールで組み合わせる構成が当たり前でした。Bun 1.5 は既存設定（ESLint／Prettier／Vitest）を活かしつつ単一バイナリへ収束させる方向性を鮮明にしており、CI のセットアップ時間やモノレポのツール保守コストを大幅に減らせる可能性があります（編集部の視点）。CLI やエッジ／サーバーレス関数を TypeScript のままネイティブ並みの起動速度で配れる点も魅力的です。

## 反応と論点

X では公式アカウントの告知が公開直後から600件超の「いいね」を集め、「Express で起動 22ms・メモリ 53 MiB は驚異的」「`bun compile --no-compile-runtime` で AWS Lambda にすぐ載せたい」といった声が上がりました。また、リリースノートがあまりにも長大なため「公式ブログの読了目安が 89 分とは何事か」と驚く投稿も話題になりました。一方で破壊的変更や本番環境での互換性検証は慎重に見極める必要があります。

## 参考リンク

- [Bun 1.5 — Bun Blog](https://bun.com/blog/bun-v1.5)
- [Bun v1.5 公式紹介動画（YouTube）](https://www.youtube.com/watch?v=pDpmOVHI0ls)
- [Bun 公式 X 投稿](https://x.com/bunjavascript/status/2134049880582865239)
