---
title: X で話題の「Laravel Rust」「Laravel Go」――PHP の定番フレームワークが Rust と Go で登場、2日連続のベータ公開
date: 2026-12-01
order: 3
teaser: Laravel の作者 Taylor Otwell 氏が、ルーティングからキュー、メール、認証までをそろえた Laravel を Rust と Go で作り直し、ベータとして公開しました。公式ベンチマークでは PHP 版の18倍のスループットです。Inertia で React／Vue／Svelte と組める点もフロントエンド目線で見逃せません。
cover: /images/2026-12-05/laravel-rust-go-hero.jpg
cover_caption: 公式ブログ「Introducing Laravel for Rust」の OG 画像（画像: [Laravel](https://laravel.com/blog/introducing-laravel-for-rust)）
---

PHP の Web フレームワーク Laravel の作者 **Taylor Otwell** 氏は、米国時間12月1日（日本時間2日未明）に **Laravel Rust**、翌2日（日本時間3日未明）に **Laravel Go** のベータを公開しました。Laravel Go を紹介した同氏の X 投稿は約60万回表示され、6,300件以上の「いいね」を集めています。2つの名前に触れた X の投稿は、11月28日からの1週間で約8,700件でした（X の投稿数集計）。

## Laravel Rust／Laravel Go とは

どちらも、Laravel の「必要なものが最初からそろっている」フルスタックの考え方を、Rust と Go で作り直したフレームワークです。公式ブログは、PHP 版をそのまま移植したものではなく、それぞれの言語らしい書き方で作り直したと説明しています。Otwell 氏は、人間がアプリのコードを書いたり読んだりすることは減っていくという前提に立ち、強いガードレールと厳しいコンパイラ、最初からそろった規約が AI 時代にはより大事になると書いています。新しいアプリには、コーディングエージェントに正しい書き方を教える「エージェントスキル」が最初から入っています。

## 何ができるか

- **そろっている機能**: ルーティング、ミドルウェア、セッション、認証、データベースのモデル、キュー、メール、ワークフロー、テスト用のヘルパーなど。Rust 版は PHP 版とほぼ同じ機能を持ち、残りの差は数週間で埋めるとしています。
- **Rust 版**: Axum と Tokio の上に作られ、HTTP からデータベース、キューまですべて非同期です。カラム名やリレーション、検証済みの入力などをコンパイル時に確かめます。
- **Go 版**: 標準の `net/http` とゴルーチンの上に作られ、別の Web フレームワークは使っていません。既存の Go のハンドラーやミドルウェアもそのまま使えます。
- **フロントエンド**: 新しいアプリには Inertia、React、TypeScript、Tailwind、Vite Plus が最初から入っています。Otwell 氏は、Go 版でも React／Vue／Svelte を初日から使えると投稿しました。

## なぜ話題か

公式ベンチマークでは、Laravel Cloud 上で失敗なく処理できた最大スループットが、Laravel Rust の毎秒1,774リクエストに対し Laravel PHP は97でした（約18倍）。Laravel Go は1,294で、Rails の253や Django の183も大きく上回っています。Otwell 氏は X で「PHP 開発者」「Rust 開発者」と言語で人を分ける時代は終わったという趣旨を書き、約16万回表示されました。Rust 版はクラウドエージェントを大量に使い、2か月で作ったと公開書簡で明かしています。

## 使い方

公式ドキュメントにある手順です。Rust 版は Rust 1.99 以上、Go 版は Go 1.27 以上と、Node.js が必要です。まず Laravel CLI を入れます（macOS／Linux）。

```bash
curl -fsSL https://laravel.com/install.sh | sh
```

アプリを作るときは、聞かれた言語で Rust か Go を選びます（`--rust` や `--go` で指定も可能）。既定のデータベースは PostgreSQL です。

```bash
laravel new example-app
cd example-app
laravel migrate
laravel dev
```

`laravel dev` はアプリとキューのワーカー、Vite Plus をまとめて起動し、`http://127.0.0.1:8000` で開けます。Rust 版の最小のルートはこうです。

```rust
use laravel::prelude::*;

pub fn routes(route: &mut Router) {
    route.get("/greeting", async || "Hello World");
}
```

## 料金・ライセンス

GitHub の laravel/rust と laravel/go はどちらも **MIT ライセンス**で、無料で使えます。自前のサーバーにも置けますし、有料の Laravel Cloud に載せればマネージドのキューなども使えます。

## 注意点・制限

- どちらも**ベータ**で、1.0までは API や設定が壊れる変更がありえるとドキュメントは明記しています。実際、12月3日（米国時間）の v0.2.0 では小さな破壊的変更が入りました。
- Rust 版は6〜8週間ほど意見を集めてから安定版にする予定です。Otwell 氏は、AI SDK などの残りを入れて安定版に進むと投稿しています。

## 類似との違い

公式ブログは、Rust の Axum や Actix Web は部品の1つにすぎず、ルーターや ORM、キュー、認証をつなぐ手間がかかると比べています。Go 版について Otwell 氏は、Go には決定版といえるフルスタックのフレームワークがなかったと書きました。一方で X では「Java には2014年から Spring Boot がある」と冷静な声もありました。

## 参考リンク

- [Laravel: Introducing Laravel Rust](https://laravel.com/blog/introducing-laravel-for-rust)
- [Laravel: Introducing Laravel Go](https://laravel.com/blog/introducing-laravel-for-go)
- [Laravel: Laravel Rust: 18× the throughput of Laravel PHP](https://laravel.com/blog/laravel-rust-benchmark)
- [Laravel: A letter to the Laravel community](https://laravel.com/blog/a-letter-to-the-laravel-community)
- [Laravel Rust Docs: Installation](https://laravel.com/rust/docs/installation)
- [Laravel Go Docs: Installation](https://laravel.com/go/docs/installation)
- [GitHub: laravel/rust](https://github.com/laravel/rust)
- [GitHub: laravel/go](https://github.com/laravel/go)
- [X: Taylor Otwell（@taylorotwell）「Introducing Laravel for Go.」](https://x.com/taylorotwell/status/2128190652580352275)
- [X: Taylor Otwell（@taylorotwell）v0.2.0 の告知](https://x.com/taylorotwell/status/2128647355293663243)
- [X: @sivalabs の投稿](https://x.com/sivalabs/status/2128648383799890023)

## 関連動画

[![YouTube: Laravel Beyond PHP: Taylor Otwell on Laravel Rust and more（Laravel Podcast）](/images/2026-12-05/yt-aaQ71hLbU5g.jpg "Laravel Beyond PHP: Taylor Otwell on Laravel Rust and more — Laravel Podcast（YouTube, 2026年12月2日）")](https://www.youtube.com/watch?v=aaQ71hLbU5g)
