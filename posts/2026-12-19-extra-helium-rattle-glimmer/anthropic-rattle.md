---
title: Anthropic が独自プログラミング言語「Rattle」を公開――Rust 風構文で AI 生成コードを機械語まで数学的に検証
date: 2026-12-19
order: 2
teaser: Anthropic が研究プレビューとして Apache-2.0 で公開した依存型言語「Rattle」が GitHub で6時間に6,000スター超の急騰。AnTT 証明支援系で unsafe を含むコードを実行バイナリまで形式検証でき、デバッグビルドは Rust の10倍高速を目指す。
cover: /images/2026-12-19-extra-helium-rattle-glimmer/anthropic-rattle-hero.png
cover_caption: GitHub 上の anthropics/rattle リポジトリ（画像: [GitHub / anthropics/rattle](https://github.com/anthropics/rattle)）
---

Anthropic は2026年12月17日〜18日（米国時間）、AI が書くコードを数学的に検証するための独自プログラミング言語 **Rattle** を GitHub（`anthropics/rattle`）でオープンソース公開しました。Rust に似た構文と所有権モデルを備えながら、関数の事前・事後条件を証明し、最終的な x86 実行ファイルのバイト列まで正しさを保証することを目指す研究プレビューです。公開直後から開発者の関心が一気に集まり、X でも「アンソロピック」が日本のトレンドに入るなど話題になっています。

## Rattle とは何か・何ができるか

Rattle は「LLM がコードの大半を書く時代には、形式検証（Formal Verification）が安全で正しいソフトウェア開発の要になる」という問題意識から作られた、**依存型（dependently-typed）のシステムプログラミング言語**です。リポジトリは次の3つの主要コンポーネントで構成されています。

- **`rattle/`**: 言語本体、Rattle 自身で書かれたセルフホスト型コンパイラ、プログラム論理、標準ライブラリ
- **`antt/`**: 契約と証明を記述する依存型理論・証明支援系 **AnTT**（Lean の Mathlib から23万超の定理を変換・検証済み）
- **`x86-model/`**: x86 プロセッサと Linux プロセスの形式モデル（4コアで Linux を起動し、GCC・Python・nginx・Doom・Lean 自体が動作）

最大の特徴は、**メモリ安全性をデフォルトで備えつつ、`unsafe` ブロックも含めて仕様への適合を検証し、検証済み O3 バックエンドで LLVM O3 に匹敵するバイナリを出力できる点**です。公式デモには、インライン AVX-512 アセンブリまで証明し、非検証の最速ライブラリである libdeflate の約1.5倍速くファイル展開する「検証済み zlib」や、検証済みレイトレーサーが含まれています。コンパイル速度も **Rust の10倍速いデバッグビルド** と **100ms 未満のインクリメンタルビルド** を目標に掲げています。

## なぜ今話題なのか

AI ラボがコーディングエージェントだけでなく「AI が証明付きコードを書くための言語・コンパイラ・CPU モデル」まで一式で公開したインパクトが大きく、公開から約6時間で **6,300スター超**（累計6,600スター超）を獲得しました。またリポジトリ内の `skills/` に **Agent Skills 形式のスキル2種** が同梱されており、手元の AI コーディングツールにそのまま渡して Rattle コードと証明を書かせられる点も、X 上の開発者がすぐ試したくなる理由になっています。

## 使い方と最小の例

公式 README にある `Vec` の要素アクセス関数では、呼び出し側が境界内であることを証明するため、実行時の境界チェックなしで安全にアクセスできます。

```rattle
#[total]
pub fn at(&self, index: usize) -> &T
    requires { index < length self.now }
    ensures { specs.IsAt self.now index result.now }
{
    unsafe { &*self.buffer.as_ptr().add(index) }
}
```

手元で試すには AVX2 対応の **x86-64 Linux**、メモリ 16 GiB（ソースからコンパイラをビルドする場合は rustup と 32 GiB、4〜6時間）、約 10 GB のディスク、gcc、Bazelisk（`bazel`）が必要です。コンパイラをビルドしたあと、`rattle/` ディレクトリで以下を実行します。

```sh
echo hello | bazel run //tests/programs/cat   # 入力をコピーするプログラムを証明して実行
bazel test //tests/runner/stack:stack_test    # クレートの #[test] を実行
```

## ライセンス・注意点と他ツールとの違い

- **ライセンス**: **Apache License 2.0**（一部フォルダは `NOTICE` に従う）。無料。
- **注意点・制限**: 「Research preview（研究プレビュー）」であり、**メンテナンスされずコントリビューションも受け付けない** と明記されています。セキュリティ監査は未実施で既知の穴もあるため、**本番運用や信頼できないコードの検証には使わないよう警告**されています。対応環境は x86-64 Linux（glibc なし）のみで、パッケージレジストリはなく Bazel ベースのモノレポ構成を前提とします。
- **似たものとの違い**: Rust は所有権でメモリ安全性を保証しますが機能的正当性（仕様通り動くか）はテスト頼みです。一方、CompCert や Lean は形式検証に強いものの汎用システム開発の使い勝手や速度に壁がありました。Rattle は「Rust 方言から段階的に始められ、証明作業を AI モデルに手伝わせる」設計で両者の間を埋めようとしています。

フロントエンドの日常業務ですぐ採用するツールではありませんが、今後の「AI 生成コードはレビューだけでなく形式検証で担保する」流れを象徴するマイルストーンとして押さえておきたい動きです（編集部の視点）。

## 参考リンク

- [anthropics/rattle（GitHub 公式リポジトリ）](https://github.com/anthropics/rattle)
- [Rattle コンパイラ・導入ガイド（rattle/README.md）](https://github.com/anthropics/rattle/blob/main/rattle/README.md)
- [Anthropic releases Rattle programming language to formally verify code written by AI（CryptoBriefing）](https://cryptobriefing.com/anthropic-rattle-rust-like-language-ai-verification/)
