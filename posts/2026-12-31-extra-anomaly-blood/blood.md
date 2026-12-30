---
title: OpenCode 開発元の Anomaly が新言語「Blood」を公開――GC もライフタイム注釈も不要、公開1週間で GitHub スター約2.2万
date: 2026-12-22
order: 1
teaser: OpenCode を開発する Anomaly が12月22日、Kit Langton 氏によるシステムプログラミング言語「Blood」を MIT ライセンスで公開しました。ネイティブコードと WebAssembly に対応しますが、現在は pre-alpha です。
cover: /images/2026-12-31-extra-anomaly-blood/blood-hero.png
cover_caption: "赤い滴のロゴと「BLOOD」の文字が入った公式サイトのカード画像（画像: [Blood 公式サイト](https://blood-lang.org/)）"
---

AI コーディングエージェント OpenCode の開発元 Anomaly は2026年12月22日、新しいシステムプログラミング言語 **Blood** を公開しました。作者は Kit Langton 氏です。最初の公開版 v0.0.19 は、日本時間12月23日5時38分に GitHub でリリースされました。

## 背景

The Neuron によると、Langton 氏は AI エージェントとともに約2カ月かけて開発しました。最初のコンパイラは Rust 製でしたが、ビルドやテストが遅くなったため Blood で書き直しました。現在もコンパイラはセルフホストされています。

## 何ができるか

公式 README と公式サイトによると、Blood はネイティブコードと WebAssembly にコンパイルできます。

- **メモリ管理**: GC はなく、コンパイル時に所有権を検査します。ライフタイム注釈は不要です。
- **副作用の宣言**: 関数が使うファイルシステムや時計などを `needs` で宣言でき、テストでは別の実装に差し替えられます。
- **範囲付きの型**: `where` で型が受け付ける値を制限できます。
- **増分チェック**: Blood 自身の360万行のコードで、コンパイラの関数を1行変更した際のチェックは約0.2秒でした。

ネイティブ UI、SQL、HTTP などのライブラリも同梱されています。

![4つのスイッチと Publish ボタンがあるチェックリスト画面](/images/2026-12-31-extra-anomaly-blood/blood-2.png "Blood の UI ライブラリで作ったチェックリストアプリの例（画像: [anomalyco/blood](https://github.com/anomalyco/blood)）")

## なぜ今話題なのか

The Neuron によると、公開から1週間で GitHub スターは約2万2,000件に達し、X の発表投稿は230万回以上閲覧されました。12月31日朝（JST）に GitHub で確認したスター数は28,625件です。

作例として、The Neuron は Anomaly の Ryan Vogel 氏が Doom を書き直した「BLOOM」を紹介しています。Radixical は、3Dゲーム「Last Drop」や Rust 製 B-tree ライブラリの移植を報じました。

## 使い方

公式 README の導入と実行のコマンドです。

```sh
curl -fsSL https://blood-lang.org/install.sh | sh
export PATH="$HOME/.blood/bin:$PATH"

blood new hello && cd hello
blood test
blood run
```

次の公式例を `hello` の `main.blood` の末尾に追加し、`blood test` を実行できます。テストではメモリ上のファイルシステムに差し替えます。

```rust
fn page_size() -> u64 needs { std.sys.Fs } {
    let text = std.sys.Fs.read_text("page_size.txt") ?? ""
    std.num.parse_u64(text.trim()) ?? 25
}

test "read the page size from a file" {
    provide { std.sys.MemFs } {
        std.sys.write_text("page_size.txt", "50\n")?
        assert page_size() == 50
    }
}
```

## ライセンス

README と LICENSE ファイルのとおり、**MIT ライセンス**です。

## 注意点・制限

公式 README によると、現在は **pre-alpha** で、1.0 までは後方互換性がありません。所有権チェッカーにも既知の不足があります。暗号と TLS は **未監査のため、本番環境で使わないよう** 公式が警告しています。Windows 対応は実験段階です。

## 似たものとの違い

Radixical は、Blood を Rust や Zig と同様に、ネイティブコードと WebAssembly に対応し、GC を持たない言語と位置づけています。公式サイトでは、Rust ならライフタイム注釈が必要な例を挙げ、Blood では注釈なしで借用を検査できることを示しています。また Radixical によると、Rust や Go とは異なり、関数が使うサービスを明示します。

## なぜ重要か

（編集部の視点）WebAssembly に対応しているため、フロントエンドの開発者も試しやすそうです。ただし当面は、個人の実験や小さなプロジェクトで評価するのがよいでしょう。

## 反応・論点

The Neuron は、Anomaly 自身の試験的なベンチマークでは、変更のチェックは Blood が Rust より速かった一方、その後の実行可能プログラムのビルドは Rust が大幅に速かったと伝えています。

## 参考リンク

- [Anomaly: Blood 公式サイト](https://blood-lang.org/)
- [GitHub: anomalyco/blood](https://github.com/anomalyco/blood)
- [GitHub: anomalyco/blood LICENSE](https://github.com/anomalyco/blood/blob/dev/LICENSE)
- [GitHub: anomalyco/blood Security Policy](https://github.com/anomalyco/blood/blob/dev/.github/SECURITY.md)
- [GitHub: Blood 0.0.19](https://github.com/anomalyco/blood/releases/tag/v0.0.19)
- [The Neuron: OpenCode’s Creators Just Launched Blood, a Programming Language Built for the AI Era](https://www.theneuron.ai/explainer-articles/opencodes-creators-just-launched-blood-a-programming-language-built-for-the-ai-era/)
- [Radixical: Blood, Anomaly's new systems language, explained](https://radixical.com/blood-language-self-hosted-compiler)
- [Sulat: Seven takeaways from Kit Langton’s interview on Blood](https://news.sulat.com/2026/12/24/kit-langton-blood-interview/)
- [字节笔记本: OpenCode 团队开源新语言 Blood，360 万行代码改一行 0.2 秒检查完](https://www.bytenote.net/article/blood-language-anomaly-opencode-0019)

## 関連動画

[![YouTube: Why AI Makes New Programming Languages Possible Again（Joel Hooks）](/images/2026-12-31-extra-anomaly-blood/yt-QOGvNOcbE5U.jpg "Why AI Makes New Programming Languages Possible Again — Joel Hooks（YouTube、2026年11月26日 JST）")](https://www.youtube.com/watch?v=QOGvNOcbE5U)
