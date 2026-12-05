---
title: Next.js 16.5 公開――Turbopack のコールドコンパイルが約4倍速く、Go で書く「route.go」を実験導入
date: 2026-12-02
order: 2
teaser: Next.js 16.5 は、エージェントが新しいチェックアウトから何度もビルドする時代に合わせ、Turbopack の速度とメモリを大きく改善しました。デプロイをまたいで残るキャッシュ、ビルドと同時のバンドル分析に加え、App Router に Go の Route Handler を置ける実験機能も入りました。
cover: /images/2026-12-05/nextjs-16-5-hero.png
cover_caption: 公式ブログ「Next.js 16.5」の OG 画像（画像: [Next.js](https://nextjs.org/blog/next-16-5)）
---

Vercel は米国時間12月2日（日本時間3日未明）、**Next.js 16.5** を公開しました。Turbopack のビルドを速くし、変更のないリモートキャッシュを次のデプロイに引き継げるようにしたほか、**Go で書いた Route Handler（`route.go`）** を TypeScript のルートと並べて置ける実験機能を入れています。公式アカウント @nextjs の告知投稿は約29万回、続けて出した「Native Languages in Next.js」の投稿は約19万回表示されました。

## 背景

公式ブログは、エージェントによる開発が広がり、1人の開発者が同じマシンで何十もの Next.js サーバーを同時に動かすようになったと説明しています。エージェントは新しいチェックアウトから作業を始めることが多いため、コールドスタートの速さとメモリの上限が重要になりました。Vercel では、コーディングエージェントによるデプロイが2026年初めの3％から11月には60％に増えたといいます。

## 何が起きたか

- **Turbopack の高速化**: Vercel のダッシュボード（30コア・60GB のマシン）で、コールドコンパイルは16.4.6より約4.2倍速く、メモリは38％減、ディスクキャッシュは14％小さくなりました。@nextjs によると、コールドコンパイルは183秒から44秒になっています。本番のフルビルドも、コールドでは時間が半分になりました。
- **デプロイをまたぐキャッシュ**: `'use cache: remote'` の関数は、これまでデプロイのたびにキャッシュキーが変わっていました。16.5では関数本体と依存コード、読む環境変数からキーを作るため、変更がなければ前のデプロイのエントリを使い回せます。`process.env[variable]` のように動的に読むと、従来どおりデプロイごとのキーに戻ります。
- **ビルド中のバンドル分析**: `npx next build --analyze` で、本番ビルドと同じコンパイルからレポートを作れます。
- **リンク単位の積極的なプリフェッチ**: `<Link prefetch="navigation">` を付けたリンクは、16.4の `navigation()` で後回しにした内容まで先読みします。
- **CI での自動アップグレード**: `npx next@canary upgrade --ci` で GitHub Actions のワークフローを用意すると、新しいリリースが出たときにエージェントがアップグレードの PR を作ります。
- **その他**: Turbopack のキャッシュ掃除（GC）が既定で有効になり、開発時に遅いリクエストの内訳を見る Request Insights と、サンドボックスで画像を処理する `next/image` の安全モードが実験的に入りました。

**`route.go`** は、`experimental.goRoutes` を有効にすると `app/` の中に置けます。公式の最小例です。

```go
package route

import (
    "fmt"
    "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
    fmt.Fprintln(w, "Hello from Go!")
}
```

ローカルの `next dev` と `next build` には Go 1.24 以上が必要ですが、本番の `next start` には要りません。Vercel の計測では、200リクエストの累積 CPU 時間が `route.ts` の23.412秒から4.546秒に減りました（81％減）。

## なぜ重要か

（編集部の視点）フロントエンドのチームにとって直接効くのは、ビルドの速さとキャッシュの持ち越しです。特に `'use cache: remote'` を使っているなら、関係のないページを直しただけでキャッシュが全部消える問題がなくなります。動的な `process.env` の読み方をしていないか、一度見直す価値があります。

`route.go` は「1つの言語、1つのランタイム」という Next.js の方針を変える一歩です。公式は、Turbopack の Rust 化などに続いて実行時にもネイティブ言語を持ち込むと説明し、`next start` 自体も Go で書き直し始めています。ただし Turbopack 専用で、ISR や `output: 'export'` には対応しません。まずは CPU の重い1本のエンドポイントで試すのが現実的です。

## 反応・論点

- Vercel の CEO、Guillermo Rauch 氏は、より性能が高く予測しやすい世界へ移りやすくするために Go のルートを実験導入したと X に投稿しました。
- Go チームの Cameron Balahan 氏は公式ブログに、Vercel が Next.js の多くを Go で作ることは、速いビルドと簡潔なコード、効率のよいバイナリという Go の狙いをそのまま映しているという趣旨のコメントを寄せています。
- 日本でも、azukiazusa 氏が `route.go` を試した記事を X で紹介しました。

## 参考リンク

- [Next.js: Next.js 16.5](https://nextjs.org/blog/next-16-5)
- [Next.js: Native Languages in Next.js](https://nextjs.org/blog/native-languages-in-nextjs)
- [Next.js Docs: route.go](https://nextjs.org/docs/app/api-reference/file-conventions/route-go)
- [GitHub: vercel/next.js v16.5.0](https://github.com/vercel/next.js/releases/tag/v16.5.0)
- [X: Next.js（@nextjs）「Next.js 16.5 is now available!」](https://x.com/nextjs/status/2128180315495751734)
- [X: Guillermo Rauch（@rauchg）の投稿](https://x.com/rauchg/status/2128184275874746566)
- [X: azukiazusa（@azukiazusa）「Next.js の Go Route Handlers（route.go）を試してみた」](https://x.com/azukiazusa/status/2128465461490921660)

**動画:** 確認できた関連動画はありません（動画なし）。
