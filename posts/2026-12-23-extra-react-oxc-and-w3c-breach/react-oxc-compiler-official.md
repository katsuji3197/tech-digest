---
title: React が Rust 製「Oxc React Compiler」を公式 React Compiler として採用へ――Babel 版比 12〜16 倍高速、babel-plugin-react-compiler@2.0.0 で移行
date: 2026-12-23
order: 1
teaser: React チームが Oxc ベースの Rust 製 React Compiler を公式組織（react/compiler）へ移管し、公式 React Compiler としてリリースする方針を発表。Babel 版比で 12〜16 倍高速で、babel-plugin-react-compiler@2.0.0 から内部実装が Oxc へ切り替わる。
cover: /images/2026-12-23-extra-react-oxc-and-w3c-breach/react-oxc-compiler-hero.jpg
cover_caption: "React 公式組織へ移管された Rust 製 React Compiler リポジトリ「react/compiler」（画像: GitHub / React）"
---

React チームは2026年12月22日（米国時間、日本時間23日朝）、Rust 製の JavaScript ツールチェイン「Oxc」上で開発されてきた「Oxc React Compiler」を React 公式組織へ移管し、公式の React Compiler としてリリースする計画を発表した。リポジトリは `github.com/react/compiler` として公開されており、Babel 版と比べて **12〜16 倍高速** な実装を軸にエコシステム全体の基盤を一本化する。

## 背景

React Compiler はコンポーネントの再レンダリング最適化を自動化するコンパイラだが、従来実装は Babel ベースであり、大規模アプリでのビルド時間や非 Babel 環境との統合が課題だった。2026年前半に React チーム関係者の @en_JS、@poteto、@mvitousek らが React Compiler の Rust 移植を進め、その後 Oxc 作者の @boshen_c と Oxc チームがその成果を発展させて 12〜16 倍の高速化を達成した。さらに Vite 上の Oxc 版を通じて Babel なしで React Compiler を動かす選択肢が広がり、大小さまざまなプロジェクトが本番運用に投入したことで互換性と正確性の実績が積み上がっていた。

## 何が起きたか

React 公式の発表によると、Oxc React Compiler の性能・互換性・成熟度を踏まえ、React の将来を支える最良の基盤と判断して公式採用を決めた。複数の Oxc コントリビューターが React Compiler チームに招かれ、今後は単一の実装に対して新機能や最適化を共同開発する体制へ移る。数週間かけて既存の未解決 Issue を新リポジトリ `react/compiler` へ移管し、オープンな PR のレビューやバグ修正を進める予定だ。

`react/compiler` の構成は、コンパイラ本体と lint を担う Rust クレート `crates/oxc_react_compiler/`、実行時の挙動一致を検証する `tasks/sprout/`、そして npm パッケージ `oxc-transform-react` を提供する `napi/transform-react/` から成る。Oxlint の React ルールも同じコンパイラを利用しており、このリポジトリが唯一の正（source of truth）になる。なお今回の取り組みには Cloudflare と VoidZero が支援を提供した。

既存ユーザー向けの移行パスも明示された。Babel 経由で React Compiler を使っているプロジェクトは、**`babel-plugin-react-compiler@2.0.0`** から内部エンジンが Oxc へ切り替わるため、設定を大きく変えずに移行できる見込みだ。すでに `oxc-transform-react` を利用している環境は、そのまま公式の React Compiler を使っている扱いになる。

## なぜ重要か

フロントエンドのビルド基盤では Vite（Rolldown / Oxc）や Rspack をはじめ Rust 製ツールへの移行が進んでいるが、React Compiler が Babel 依存のまま残ることが「脱 Babel」のボトルネックになっていた（編集部の視点）。公式が Oxc 版を正統な後継と位置付けたことで、ビルド高速化とメンテナンスの一元化が一気に進み、開発体験と CI 時間の双方で恩恵が大きい。Babel プラグイン利用者も 2.0.0 系で自動的に Rust 化の恩恵を受けられる設計は、大規模コードベースを抱えるチームにとって現実的な移行計画といえる。

## 反応・論点

X 上では React 公式の投稿が発表から半日足らずで3,100件超のいいねと300件超のリポストを集め、開発者から歓迎の声が相次いだ。Rspack チームを率いる Jiahan Chen（@jiahan_c）は「元の React Compiler は活発に保守されていないように見えたため良い動きだ」と評価し、Rspack でも Vite と同様に React Compiler をコアから切り離して公式パッケージ経由で利用する方針を示唆。これにより Rspack 本体を約 5 MB 軽量化できる見込みだと述べている。

## 参考リンク

- React 公式発表（X）: [We’re excited to share that the Oxc React Compiler has been transferred to React...](https://x.com/reactjs/status/2135489899654517127)
- GitHub: [react/compiler — Rust port of the React Compiler on top of Oxc](https://github.com/react/compiler)
- Oxc ブログ: [React Compiler Support](https://oxc.void.app/blog/2026-08-18-react-compiler-support)
- Jiahan Chen（Rspack）の投稿: [https://x.com/jiahan_c/status/2135527800883007561](https://x.com/jiahan_c/status/2135527800883007561)

## 関連動画

**動画:** 確認できた関連動画はありません（動画なし）。
