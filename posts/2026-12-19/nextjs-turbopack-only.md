---
title: Next.js が webpack サポートを非推奨化、Next.js 17 で Turbopack 一本化へ
date: 2026-12-16
order: 1
teaser: Next.js 16 でビルドの90.4%が Turbopack へ移行済み。2027年初頭の Next.js 17 で webpack を削除し、Next.js 16 LTS は2028年後半まで延長されます。
cover: /images/2026-12-19/nextjs-turbopack-hero.png
cover_caption: Next.js 公式ブログの発表バナー（画像：Next.js 公式ブログ）
---

Vercel の Turbopack チームは2026年12月16日、Next.js における webpack サポートを非推奨（deprecated）とし、2027年初頭にリリース予定の **Next.js 17 で Turbopack を唯一のバンドラーにして webpack サポートを完全に削除する**方針を発表しました。あわせて、大規模なカスタム設定を抱えるチームの移行猶予として、**Next.js 16 LTS のサポート期間を2028年後半まで延長**するとしています。

## 背景

Next.js は長らく webpack を基盤に成長してきましたが、App Router や React Server Components、Server Actions、Edge ランタイムなど実行環境が多層化するにつれ、webpack 側ではサーバー・ブラウザ・Edge ごとに複数のコンパイラインスタンスを立ち上げて協調させる必要がありました。さらに Babel と SWC の二重保守や、異なる Fast Refresh プロトコルによる分岐コードが `next` パッケージの肥大化と微妙な挙動差・バグの温床になっていたと公式は説明しています。

## 何が起きたか

公式ブログによると、直近1カ月の Next.js 16 ワークロードのうち、**本番ビルドの 90.4%、開発セッションの 91.0% がすでに Turbopack 上で動作**しています。残る 9.0% の開発セッションのうち半数以上（全体の 4.6%）はカスタム webpack 設定を使っておらず、多くは設定上のブロッカーがない状態だといいます。

速度面では、同じ CPU コア数で両バンドラーを比較したプロジェクトにおいて、Turbopack は `next build` の中央値を **4コア機で 70%、8コア機で 75%、30コア機で 85% 短縮**しました。マルチコア並列化と永続ディスクキャッシュに加え、ツリーシェイキングやチャンク分割、エクスポートの短縮化によって本番バンドルサイズも webpack と同等水準に達したとしています。あわせて、ルート別にブラウザ／サーバーバンドルを可視化する `next build --analyze`（Turbopack Bundle Analyzer）と、エージェント向けスキル `next-bundle-optimizer` も整備されました。

移行については、カスタム設定がない場合 **Next.js 16.5 へ上げて `--webpack` フラグを外すだけ**で済むケースが大半とされています。一方、Next.js 16 LTS は Next.js 17 リリース後も最低18カ月間（2028年後半まで）重要なバグ修正とセキュリティ更新を提供し、16.5 からはカスタムバージョンの webpack 指定にも対応します。また、`"use cache: remote"` や実験的 Go サポート（`route.go`／`proxy.go`）、Rust 版 React Compiler といった新機能は Turbopack との密結合を前提に進める方針です。

## なぜ重要か

フロントエンドのテックリードにとって、今回の発表は「いつまで webpack プラグイン資産を維持するか」という意思決定に明確な期限（2027年初頭の Next.js 17、最長でも2028年後半の16 LTS 終了）を引いた点が最大のポイントです（編集部の視点）。特に SVG・GraphQL・独自のコード生成ローダーや社内製 webpack プラグインに依存するプロジェクトは、Next.js 16.5 の段階で移行ガイドと議論スレッドを使い、未対応 API を早めに洗い出しておく必要があります。CI のビルド時間短縮も 4コアで70%減となれば、デプロイ頻度や CI コストに直結します。

## 反応と論点

X では公式アカウントの発表に対し、開発者から「ついにこの日が来た」と歓迎する声と、「AGI や GTA VI の方が Next.js の webpack 脱却より早かった」とジョークを交えて振り返る投稿（@theo 氏）が拡散されました。一方で「残る約9%のチームはどのカスタムローダーで詰まっているのか」と実務上の移行障壁を尋ねる声や、日本語圏でも「開発画面・ビルド・配布先の3段階で webpack 依存を棚卸しすべき」と整理する投稿が見られました。

## 参考リンク

- [Deprecating webpack support as Next.js moves to Turbopack — Next.js Blog](https://nextjs.org/blog/deprecating-webpack-support-as-nextjs-moves-to-turbopack)
- [Next.js 公式 X 投稿](https://x.com/nextjs/status/2133509924525363627)
