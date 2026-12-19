---
title: 【Xで話題のツール】Elyx――デザインをプレーンテキスト .elyx でコードリポジトリに置く無料エディタ＆CLI
date: 2026-12-17
order: 4
teaser: Sketch 共同創業者らが手掛ける AI エージェント時代のデザインツールがベータ卒業。Git で差分管理できる独自言語 .elyx と無料 CLI で、デザインと実装の乖離をなくします。
cover: /images/2026-12-19/elyx-hero.jpg
cover_caption: Elyx 正式公開ブログのキービジュアル（画像：Elyx）
---

2026年12月17日、Sketch の共同創業者らが立ち上げた新しいデザインツール **「Elyx」** がベータ版を卒業し、一般公開されました。デザインデータをクラウド上の独自バイナリではなく、**コードリポジトリ内に置けるプレーンテキスト（`.elyx` ファイル）**として扱い、人間は視覚的なキャンバスで編集しながら、Claude Code や Codex などの AI コーディングエージェントはテキストと無料 CLI（`elyx`）を通じて直接デザインを読み書き・検証できる点が X の開発者・デザイナー間で大きな話題になっています。

## 何ができるか・なぜ話題なのか

現在の多くのエージェント開発では、デザインをスクリーンショットで渡してトークンを消費しながら推測させるか、MCP サーバー経由で限定的な情報だけを取得する運用が一般的です。Elyx は「デザインにもインポート・コンポーネント・トークン・オーバーライドを第一級に扱う専用言語が必要だ」という思想から、HTML/CSS とは異なる簡潔な宣言的フォーマット `.elyx` を設計しました。

- **Git でそのまま管理・差分レビュー**：ソースコードの隣に `.elyx` を置き、ブランチ・PR・コンフリクト解消を通常の Git フローで行えます。
- **ビジュアルエディタ＋複数エージェント協調**：macOS／Windows／Linux 向けの無料デスクトップエディタ上で、レイヤー操作をしながら複数スレッドのエージェントに並列で UI 案を作らせ、キャンバス上で比較・指示できます。
- **実コードとの接続**：Figma からのインポート（`elyx fig`）や、既存の React コンポーネントをコードコンポーネントとして取り込む機能（`elyx code`）を備えます。
- **無料 CLI とヘッドレス検証**：エディタを起動せずに CI やエージェントから診断（Lint）・整形・解決済みツリーの JSON 取得・PNG レンダリング・CSS／トークン書き出しまで実行できます。

X では公開翌日の12月18日に早くも v1.0.2 がリリースされ、**デザインの共有リンク機能（Share links）も全ユーザー無料化**されたことが発表されると、「Paper や Figma から持ち込んでそのまま動いた」「同じファイル上で複数のエージェントスレッドを並列に走らせられるのが速い」といった実体験の投稿が相次ぎました。

## 導入方法と最小の使用例

デスクトップアプリは [elyx.design](https://elyx.design/) からアカウント登録なしでダウンロードできます。初回起動時のガイドから CLI とエージェント用スキルをまとめて導入できるほか、ヘッドレス環境や CI 向けに npm からも CLI 単体をインストールできます（Node.js 24 以上が必要）。

```bash
# CLI のグローバルインストール（公式ドキュメント記載）
npm install --global @elyx-design/cli
```

公式ドキュメントにある基本コマンドの例は次の通りです。

```bash
# カレントフォルダを Elyx で開く
elyx .

# 構文や参照エラーを診断する（CI での Lint 用途にも）
elyx diagnostics

# ファイルを整形・正規化する
elyx format
elyx normalize

# コンポーネントやトークンを解決したレイヤーツリーを JSON で確認する
elyx tree design/blocks/productCard.elyx --ref productCard --depth full

# PNG レンダリングや CSS / トークンの書き出し
elyx render
elyx css
elyx tokens
```

`.elyx` ファイル自体は次のように、トークンの import や `frame`・`text`・`layout` を簡潔に記述する形式です（公式ローンチ記事の例より抜粋）。

```elyx
import "./tokens.elyx" as tokens

export player = frame {
  width: 304px,
  layout: { stack: { direction: .column, item-gap: 24px } },
  children: [title],

  title = text {
    contents: "The Jetstreams",
    font-size: 16,
    fill: .white
  }
}
```

## 料金・ライセンス・注意点

- **料金**：デスクトップエディタ、`elyx` CLI、および v1.0.2 で解放された共有リンクは**無料**。アカウントなしでもローカルファイルや自身の GitHub リポジトリで使え、ファイルは Elyx 側のサーバーに保存されません。チーム向けのコメント機能や追加機能を含む **Pro プラン**が別途用意されています（オープンソースではなくプロプライエタリ製品ですが、外部エージェント向けスキル集は GitHub の `elyx-design/agents` で公開）。
- **動作環境と制限**：デスクトップアプリは **macOS 26 以降の Apple Silicon（Intel Mac 非対応）**、Windows x64、Linux x64（AppImage）に対応。CLI は Apple Silicon macOS、glibc 採用の Linux（x86-64／arm64、Ubuntu 24.04 と Arch Linux で検証済み。**Alpine など musl 系は未対応**）、Windows x64 で動作します。npm パッケージはネイティブバイナリ取得に optional dependencies を使うため無効化しないよう注意が必要です。

## 似たツールとの違い

Figma はブラウザ上のクラウド管理とチーム共同編集に強い一方、AI エージェントからは MCP や API 経由で間接的に扱う必要があります。また、HTML/CSS や Storybook で直接プロトタイプする手法は実装に近い反面、画面全体の俯瞰や複数案の並列比較がしにくい弱点があります。Elyx は「キャンバスでの視覚的探索」と「コードリポジトリ内のプレーンテキスト管理」の中間を突いた立ち位置で、デザインとフロントエンド実装を1つのリポジトリで回したいチームにとって有力な選択肢になりそうです（編集部の視点）。

## 参考リンク

- [Elyx 公式サイト](https://elyx.design/)
- [Design should live where your product gets made — Elyx 公式ローンチ記事](https://elyx.design/updates/launch)
- [Elyx CLI 公式ドキュメント](https://elyx.design/docs/ai/elyx-cli)
- [Setting Up Elyx — Elyx Docs](https://elyx.design/docs/get-started/setting-up-elyx)
- [GitHub: elyx-design/agents](https://github.com/elyx-design/agents)
