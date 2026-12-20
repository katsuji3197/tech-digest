---
title: Million.js・React Scan 作者が TypeScript 向け形式検証ツール「TLA-ts」を公開――Java 不要・TLC の2倍速で OSS から1,000件超のバグを発見
date: 2026-12-20
order: 1
teaser: TypeScript を TLA+ にトランスパイルし、TS 再実装の TLC／TLAPM でモデル検査できる MIT ライセンスの OSS「TLA-ts」が X で急拡散。AI コーディングエージェント向けの導入プロンプトも用意されています。
cover: /images/2026-12-20-extra-tla-ts-and-pr-ci-attack/tla-ts-hero.png
cover_caption: TLA-ts の公式サイト OGP。TypeScript コードから TLA+・Statechart へ変換し、プレビュー付きでモデル検査する様子（画像: [TLA-ts](https://tla-ts.com/)）
---

Million.js や React Scan の作者として知られる Aiden Bai 氏が、TypeScript コードをそのまま形式検証できるオープンソースツール「**TLA-ts**」を公開しました（発表ポストは2026年12月18日、日本でも12月20日にかけて X で広く拡散）。同氏は TLA-ts を使って既存のオープンソースコードから1,000件以上のバグを発見したと報告しており、発表ポストは4,700件超のいいね・4,600件超のブックマーク・31万超の表示を集めています。

## TLA-ts とは何か・何ができるか

TLA-ts は、TypeScript／JavaScript を形式仕様言語 **TLA+** にトランスパイルし、モデル検査（model checking）を実行する CLI およびライブラリ（npm パッケージ名 `tla`）です。

最大の特徴は、従来の TLA+ に付属するモデル検査器 **TLC** および証明支援器 **TLAPM** を TypeScript で 1:1 に再実装している点にあります。Java（JVM）のインストールが不要になり、公式ベンチマーク（単一ワーカー、起動時間込み）では Two-phase commit（282,251状態）で **2.2倍**（4.32秒→2.01秒）、542件の適合モデル全体で **2.4倍**（986.6秒→403.3秒）の高速化を記録しています。

通常の単体テストが「開発者が書いた特定の呼び出し順」しか試せないのに対し、TLA-ts は到達可能なすべての状態から、エクスポートされたアクションをパラメータの全組み合わせで網羅的に探索し、不変条件（invariant）が破られた瞬間の呼び出し手順（反例トレース）を出力します。

## なぜ今話題なのか

AI コーディングエージェントが大量の TypeScript コードを生成する時代になり、「人間がすべてをレビューする代わりに、機械的に正しさを検証する」仕組みへの関心が一気に高まっています。TLA-ts は仕様ファイルを別管理する必要がなくコード自体をモデルとして検査でき、しかも変換・検査は通常のプログラム処理のため **LLM トークンを消費しません**。

さらに公式ドキュメントには Claude Code などのコーディングエージェント向け `llms.txt` とスキル導入コマンドが最初から用意されており、エージェントに「検証→反例提示→修正提案」を丸投げできる点がフロントエンド／TypeScript 開発者の間で強く刺さっています。

## 使い方（導入方法と最小の使用例）

インストール不要で `npx` から実行できるほか、`npm install tla` で導入できます。

```shell
# TypeScript ファイルを TLA+ にトランスパイルしてモデル検査
npx tla counter.ts

# 既存の TLA+ 仕様（.tla）を直接チェック
npx tla Counter.tla

# TLAPM で TLA+ モジュールの証明を実行
npx tla tlapm Module.tla
```

最小の検証対象ファイル（公式 README の `counter.ts`）は次の通りです。トップレベルの `let` が状態、状態を変える `export` 関数がアクション、`boolean` を返す `export` 関数が不変条件として扱われます。

```ts
// counter.ts
let count = 0;

export const increment = () => {
  count += 1;
};

export const small = () => count < 3;
```

これを `npx tla counter.ts` にかけると、`increment` を3回呼んだ時点で `count` が 3 になり不変条件 `small` に違反することが反例付きで報告されます。

コーディングエージェントから使う場合は、公式のスキル導入コマンドまたはプロンプトが案内されています。

```shell
npx skills add aidenybai/tla-ts --skill tla -y
```

```text
Read https://tla-ts.com/llms.txt, then use TLA-ts to formally verify the TypeScript code in this project. Show me each violation it finds with the steps that cause it, and ask before you change any code.
```

## 料金・ライセンスと似たものとの違い

- **料金・ライセンス**: **MIT License** の無料オープンソース。ブラウザ上で試せる公式 Playground（`https://tla-ts.com/playground`）も公開されています。
- **従来の TLA+／TLC との違い**: TLA+ の専用記法を別に書いてコードと同期させ続ける手間がなく、Java 環境も不要です。それでいて既存の `.tla`／`.cfg` ファイルもそのまま高速に実行できます。
- **単体テストや型チェックとの違い**: 型チェックは値の整合性、単体テストは代表ケースを確認しますが、TLA-ts は状態遷移の組み合わせ爆発の中に潜むエッジケース（競合や状態不整合）を網羅探索で見つけます。

## 注意点と制限

公式ドキュメントでは **early research preview（初期の研究プレビュー）** と明記されており、次の制約が挙げられています。

- パスしても「指定した不変条件が探索範囲内で破られなかった」だけで、プログラム全体の正しさを保証するものではない。
- TypeScript の全構文にはまだ未対応で、誤変換や未対応の構文がある。
- 探索は有限の入力ドメイン（例: `number` 引数は `-3`〜`3` の整数）に基づく有界モデル検査であり、状態数が大きすぎるプログラムは現実的な時間で終わらない場合がある。
- 単体テスト・E2E テスト・オブザーバビリティを置き換えるものではない。

状態管理ロジックやリトライ・キュー・UI の複雑なステートマシンなど、壊れると厄介な核の部分を切り出して試す用途から始めるのが現実的です（編集部の視点）。

## 参考リンク

- [TLA-ts 公式サイト（ドキュメント・Playground・発見バグ一覧）](https://tla-ts.com/)
- [GitHub: aidenybai/tla-ts](https://github.com/aidenybai/tla-ts)
- [TLA-ts ブログ: Formally Verified TypeScript](https://tla-ts.com/blog)
- [X: @aidenybai の発表ポスト](https://x.com/i/status/2133966772025901418)

**動画:** 確認できた関連動画はありません（動画なし）。
