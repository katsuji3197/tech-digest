---
title: TypeScript 7.1 正式リリース――Content Mappers で .vue や .astro をネイティブ型チェック、WASM 版も実験提供
date: 2026-12-17
order: 3
teaser: Volar の仕組みを TypeScript 本体の拡張ポイントとして取り込み、エディタと tsc CLI の両方で一貫した型チェックを実現。さらなる高速化と wasip1/wasm パッケージも加わりました。
cover: /images/2026-12-19/typescript-7-1-hero.png
cover_caption: TypeScript 7.1 正式リリース告知バナー（画像：Microsoft TypeScript Blog）
---

Microsoft は2026年12月17日、**TypeScript 7.1** の正式版をリリースしました（`npm install -D typescript`）。ネイティブ実装へ移行した TypeScript 7 系初のマイナーアップデートとなり、**.vue・.astro・.svelte・.mdx・CSS Modules といった非 JS/TS ファイルを `tsc` 本体からシームレスに型チェックできる「Content Mappers」**、実験的 WebAssembly（`wasip1/wasm`）対応、そして多数の高速化・省メモリ化が盛り込まれています。

## 背景

Vue や Astro、Svelte などの単一ファイルコンポーネント（SFC）は、HTML・CSS・JS/TS が1ファイルに混在します。これまでエディタ補完は Volar が支えてきましたが、TypeScript 本体に適切な拡張 API がなかったため、エディタ体験を Volar 側で丸ごと乗っ取るか、コマンドラインの型チェックでは別ツール（`vue-tsc` 等）を併用する必要があり、エディタと CLI で挙動がずれる課題がありました。

## 何が起きたか

TypeScript 7.1 では、Volar のコアモデルを公式の拡張ポイント **Content Mappers** として取り込みました。拡張子ごとに Content Mapper を `tsconfig.json` へ登録すると、対象ファイルから TypeScript 向けの仮想表現と元ファイルへの位置マッピングを生成し、**VS Code などのエディタと `tsc` CLI の双方で同じ型チェック・エラー位置表示・補完が動く**ようになります。公式ブログでは Vue・Astro・CSS Modules の3種を同一プロジェクト内で同時に扱うデモも紹介されています。

言語・ツール面の主な追加機能は次の通りです。

- **Ambient Module での Import Attributes 対応**：`import readme from "../README.md" with { type: "text" }` や `type: "bytes"`、`type: "css"` といった標準／提案仕様をアンビエント宣言で型付け可能に。
- **Source Phase Imports** および **`--target es2026`**、新オプション `--disableDynamicImportExtensionRewriting` の追加。
- **新モジュラー API（Snapshots・File System APIs）**：ツールや言語サーバー向けの公開 API を拡充。
- **実験的 WebAssembly（`wasip1`）サポート**：新パッケージ `@typescript/typescript-wasip1-wasm` に `lib/tsc.wasm` を同梱し、ブラウザ上の TypeScript Playground や Web 版 VS Code、wasmtime／wasmer／wazero などの WASI ランタイム上で 7.1 を動かせるようになりました。
- **30項目以上の最適化**：TypeScript 6 比で約10倍速くなった 7.0 からさらに踏み込み、AST 構造の再配置、Union 型の絞り込み高速パス、インポート親和性を考慮した型チェッカーへのファイル配分、単一ファイル変更時のプログラム再利用改善などでビルド時間とメモリ圧迫を削減しています。

## なぜ重要か

フロントエンド現場で複数フレームワークや MDX・CSS Modules を混在させるケースが増えるなか、Content Mappers によって「エディタでは通るのに CI の型チェックだけ別コマンドで遅い・結果が違う」という長年のストレスが根本から解消される見通しです（編集部の視点）。また、WASI 版の登場により、ブラウザ内 IDE やオンライン検証環境でも最新のネイティブ版と同じ型チェッカーを動かせる基盤が整いました。

## 反応と論点

X では公式発表のほか、TypeScript コンパイラの Rust 移植版を手掛ける開発者（@Cameron_C2 氏）が同日に 7.1 同期版 `tsrs v7.1` を公開して比較ベンチマークを投稿し300件以上の反応を集めました。また翌18日には Bun 1.5 が `typescript-go` ベースの `bun check` を `tsc` 7.1 と比較してアピールするなど、TypeScript 7.1 を基準点とした型チェッカー高速化競争が一段と熱を帯びています。

## 参考リンク

- [Announcing TypeScript 7.1 — Microsoft TypeScript Blog](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/)
- [TypeScript 公式 X 投稿](https://x.com/typescript/status/2133681670649958903)
