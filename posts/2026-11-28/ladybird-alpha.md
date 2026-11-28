---
title: 独自エンジンのブラウザ「Ladybird」が初のアルファ公開――macOS／Linux 版を配布、「自分のサイトで試して」と Web 開発者に呼びかけ
date: 2026-11-23
order: 3
teaser: Chromium でも WebKit でも Gecko でもない、ゼロから書かれたエンジンを持つ Ladybird が、ビルド不要で使えるアルファ版を出しました。WebDriver と Firefox DevTools プロトコルに対応し、壊れたサイトはブラウザ内から報告できます。
cover: /images/2026-11-28/ladybird-hero.png
cover_caption: Ladybird アルファ版で公式サイトを表示したところ。ダウンロードボタンにはバージョン 2026.47.8 とある（画像: [Ars Technica](https://arstechnica.com/gadgets/2026/11/ladybirds-new-alpha-shows-theres-life-beyond-chromium/)、撮影: Nick Indge）
---

独立系ブラウザ **Ladybird** のプロジェクトを率いる Andreas Kling 氏は米国時間11月23日（日本時間24日未明）、初のアルファ版を公開しました。macOS と Linux 向けに、ソースからビルドせずに使えるビルドを配布しています。Kling 氏は「Web サイトを作っているなら、自分のサイトを Ladybird で試し、何が壊れるか教えてほしい」と呼びかけています。

## 背景

いまの主要ブラウザは、Blink（Chrome、Edge など）、WebKit（Safari）、Gecko（Firefox）の3エンジンのどれかで動いています。The Verge は Ladybird を「数年ぶりにまったく新しいエンジンで登場したブラウザ」と紹介しました。

Ars Technica によると、Ladybird は SerenityOS から独立したプロジェクトで、寄付とスポンサーで運営する非営利団体が4年以上開発してきました。C++ で始まったコードは、JavaScript エンジンから Rust への移行が進んでいます。

## 何が起きたか

- **独自エンジン**: Kling 氏は「エンジンは自前でゼロから作ったもので、フォークではない。ブラウザ部分は控えめだが動く」と書いています。Simon Willison 氏によると、HTML、CSS、レイアウト、JavaScript、WebAssembly まで自前で実装し、外部の部品は HarfBuzz、Skia、ffmpeg、SQLite などに限られます。
- **ローリング配布**: アルファは自動更新のチャンネルで、定期的に更新が届きます。Windows 版は後の段階の予定です。
- **開発者向け機能**: 自動テスト用の **WebDriver** と、**Firefox DevTools プロトコル**に対応します。
- **ダウンロード**: Kling 氏は25日、公開後のダウンロード統計として 4.3TiB、1,300万リクエスト、56.5万訪問と投稿しました。

![Ladybird で動画圧縮ツールを動かした画面](/images/2026-11-28/ladybird-2.jpg "WebAssembly 版の ffmpeg を使う Simon Willison 氏の動画圧縮ツールを Ladybird で実行し、5種類の画質で書き出している（画像: [Simon Willison's Weblog](https://simonwillison.net/2026/Nov/23/ladybird/)）")

Ars Technica の試用では Google マップ、GitHub、YouTube が問題なく動きました。Willison 氏の試用では、Service Worker を使う Datasette Lite が `navigator.serviceWorker.startMessages` 未実装でエラーになりました。

## なぜ重要か

Ars Technica は、独立した実装が増えると、サイトが仕様ではなく Chromium の挙動に頼っている箇所があぶり出されると指摘しています。実際、Kling 氏は公開翌日、利用者の報告への返信で「原因は `-webkit-gradient()` を認識していないこと。Firefox も受け付けるので本物の互換性問題として対応する」と X に投稿しました。

（編集部の視点）シェアはすぐには動きませんが、WebDriver 対応なので手元の E2E テストを流せます。古いベンダープレフィックスや Chromium でしか試していない API の使い方を洗い出す「4つ目の目」として使えます。

Willison 氏によると、Ladybird は10月、web-platform-tests（WPT）の合格数を75,650件増やして Safari を上回りました。コーディングエージェントに足りない機能を埋めさせた成果だといいます。

## 反応・論点

- Kling 氏は「現時点でセキュリティは約束しない」としており、Willison 氏は重要なアカウントには Ladybird でログインしないと書きました。
- Ars Technica の記者は、アルファとは思えないほど快適だったと評価しました。同記事は冒頭で、Kling 氏の公の発言に批判があることも注記しています。

## 参考リンク

- [Ladybird: Ladybird is now in alpha](https://ladybird.org/posts/alpha/)
- [Ladybird: Download for macOS and Linux](https://ladybird.org/download/)
- [Ars Technica: Ladybird browser's first downloadable alpha is surprisingly capable](https://arstechnica.com/gadgets/2026/11/ladybirds-new-alpha-shows-theres-life-beyond-chromium/)
- [The Verge: Ladybird, the first new browser engine in years, is now available to test](https://www.theverge.com/tech/1040872/ladybird-indie-browser-engine-alpha-testing)
- [Simon Willison's Weblog: Ladybird's first alpha release](https://simonwillison.net/2026/Nov/23/ladybird/)
- [X: Andreas Kling「Ah, it's because we don't recognize -webkit-gradient()」](https://x.com/awesomekling/status/2125177357220634870)
- [X: Andreas Kling「…I can tell you our download stats」](https://x.com/awesomekling/status/2125521564753854821)

## 関連動画

[![YouTube: Ladybird alpha announcement（Ladybird）](/images/2026-11-28/yt-jRkKZS_evSM.jpg "Ladybird alpha announcement — Ladybird（YouTube, 2026年11月23日）")](https://www.youtube.com/watch?v=jRkKZS_evSM)
