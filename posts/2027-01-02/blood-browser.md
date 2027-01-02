---
title: "Chromium を使わない26MBのヘッドレスブラウザ「Blood Browser」――Playwright と MCP に対応"
date: 2026-12-27
order: 3
teaser: "Context.devが、新言語Bloodでゼロから作ったヘッドレスブラウザを公開しました。既存のブラウザ自動化ツールから接続でき、ライセンスはMITです。"
cover: /images/2027-01-02/blood-browser-hero.png
cover_caption: "赤い背景に「Blood Browser」の文字と滴のイラストがある公式バナー（画像: [context-dot-dev/blood-browser](https://github.com/context-dot-dev/blood-browser)）"
---

Context.devは2026年12月27日、スクレイピングとブラウザ自動化のためのヘッドレスブラウザ「Blood Browser」をオープンソースとして発表しました。新言語Bloodでゼロから書かれており、Chromiumを含まず、ブラウザ全体が26MBの1ファイルに収まります。言語のBloodについては[12月31日の号外で既報](/posts/2026-12-31-extra-anomaly-blood/blood/)です。

## Blood Browser とは、何ができるか

JavaScriptを実行した後のページから、HTML、テキスト、Markdown、リンク、JSONを取得できます。スクリーンショットやPDFの保存、クリックや入力などの操作にも対応します。MCPサーバーを内蔵しているため、Claude Code、Codex、CursorからWebページを閲覧させることもできます。Context.devは、自社のWebクローラーをより少ない資源で速く動かせるかを試すために開発したと説明しています。

## なぜ話題か

READMEに掲載された開発元の比較では、933ページを巡回したときのメモリ使用量が、Blood Browserは29MB、ヘッドレスChromiumは1,011MBでした。所要時間はそれぞれ3.8秒と14.5秒です。Xでは中国語、フランス語、ポルトガル語などでこの軽さが共有され、12月29日には、Blood Browserに対抗するRust製ブラウザ「Crowser」を公開するという[投稿](https://x.com/CyberJeffSteve/status/2137722300451483800)もありました。

## 使い方

Node.jsがあれば、公式READMEの次のコマンドで、インストールせずに試せます。

```sh
npx -y @context-dot-dev/blood-browser@latest html example.com
```

スクリーンショットは、導入後に `blood-browser screenshot example.com -o page.png` で撮影できます。LinuxとmacOSでは、公式READMEにあるインストールスクリプト、または `npm install -g @context-dot-dev/blood-browser` で導入できます。

Playwrightでは、`blood-browser serve --cdp` でサーバーを起動してから、次のように接続します。

```js
import { chromium } from 'playwright-core';

const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const page = await browser.newPage();
await page.goto('https://example.com');
console.log(await page.title());
await page.screenshot({ path: 'page.png' });
await browser.close();
```

## 料金とライセンス

無料で利用でき、**MITライセンス**です。フォントなどの第三者のファイルには、それぞれのライセンスが適用されます。

## 注意点・制限

開発は初期段階です。音声と動画は再生できず、非常に重いWebアプリでは遅くなることがあります。セキュリティ監査は受けていないため、秘密情報のあるマシンで信頼できないページを開かないよう警告されています。Windows x64のネイティブCLIは実験的で、PuppeteerなどのサーバーやMCPを使うにはWSLかDockerが必要です。Intel MacではDockerを利用できます。

## 似たものとの違い

Chromiumを別途ダウンロードする必要はなく、既存のPlaywright、Puppeteer、Seleniumのスクリプトを接続先の変更で使い続けられます。開発元によると、性能差は軽いページで最も大きく、重いサイトでは縮まり、Chromeのほうが速い場合もあります。（編集部の視点）記事の収集やAIエージェント向けの情報取得には有力な候補ですが、画面の見た目を検証するE2Eテストは、引き続き実際のブラウザで行うのが安全です。

## 参考リンク

- [GitHub: context-dot-dev/blood-browser](https://github.com/context-dot-dev/blood-browser)
- [Context.dev: Introducing Blood Browser](https://www.context.dev/blog/introducing-blood-browser)
- [GitHub: Blood Browser の LICENSE](https://github.com/context-dot-dev/blood-browser/blob/main/LICENSE)

**動画:** 確認できた関連動画はありません（動画なし）。
