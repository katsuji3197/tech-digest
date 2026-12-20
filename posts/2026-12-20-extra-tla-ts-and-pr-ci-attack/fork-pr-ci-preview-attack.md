---
title: Fork PR を開くだけで CI と Vercel・Netlify プレビュービルドの秘密鍵を狙う攻撃――gemini-cli・Supabase・MUI・tRPC など11リポジトリが標的に
date: 2026-12-20
order: 2
teaser: 12月18〜19日に1アカウントが11の公開リポジトリへ20件の PR を送信。gemini-cli などの GitHub Actions に加え、Supabase・MUI・tRPC 等の Vercel／Netlify プレビュービルドでビルドコマンド書き換えが狙われました。
cover: /images/2026-12-20-extra-tla-ts-and-pr-ci-attack/fork-pr-ci-preview-attack-hero.png
cover_caption: StepSecurity の調査レポートより。11プロジェクトに対する20件の PR 攻撃キャンペーンの概要（画像: [StepSecurity](https://www.stepsecurity.io/blog/massimotest2028-pull-request-ci-attack)）
---

セキュリティ企業の StepSecurity は2026年12月20日、1つの GitHub アカウント（`massimotest2028`）が12月18〜19日の2日間で11の公開リポジトリに対し計20件の悪性プルリクエスト（PR）を送り、GitHub Actions の CI および Vercel・Netlify のプレビュービルド環境から秘密情報の窃取を試みたキャンペーンを報告しました。OX Security や SafeDep も相次いで調査記事を公開しています。

## 背景

GitHub は2026年12月2日以降、公開リポジトリにおける `pull_request_target` トリガーを既定でブロックする変更を導入していました。しかし StepSecurity の指摘によれば、この既定ブロックは `workflow_run` トリガーや、GitHub Actions を使わずに外部ホスティング側で走る **Vercel／Netlify のプレビュービルド** には適用されません。今回の攻撃者は、まさにその抜け穴を突く形で3段階の攻撃を展開しました。

## 何が起きたか

StepSecurity が公開 GitHub データから復元した攻撃は、3つの波（Wave 1〜3）で構成されています。いずれのペイロードも、収集したデータをコード内に埋め込んだ RSA 公開鍵で暗号化する仕組みでした。

- **Wave 1（12月18日・`google-gemini/gemini-cli`）**: PR #30935 はワークフロー定義には一切触れず、`package.json` のスクリプトを1行書き換えて検証用ファイルを追加し、作成から5秒後に自らクローズしました。しかし `workflow_run` 経由でベースリポジトリ側のジョブ（`Evals (ALWAYS_PASSING)`）が `GEMINI_API_KEY` を保持したまま PR 側のコードを実行。ジョブログには `[capture-secret] present=true len=39` と記録され、暗号化済みデータを含む 812 バイトの公開アーティファクトがアップロードされました。
- **Wave 2（12月19日・`Genesis-Embodied-AI/genesis-world`）**: `pyproject.toml` の Python ビルドバックエンドを差し替える PR を4件送信。`workflow_run` ジョブ内で意図的にビルドを失敗させ、`if: failure()` で実行されるアーティファクト収集ステップを逆手に取って 11.7 MB の公開アーティファクトへ出力させました。Wave 1・2 ともに外部サーバーへ通信せず、**被害リポジトリ自身のアーティファクト機能を持ち出し経路にした**ため、ランナーの通信制限（egress filtering）もすり抜けています。
- **Wave 3（12月19日・Vercel／Netlify プレビュービルドを狙う7プロジェクト）**: `supabase/supabase`（5件）、`excalidraw/excalidraw`、`trpc/trpc`、`mui/material-ui`（Netlify）、`chakra-ui/chakra-ui`、`nodejs/nodejs.org`、`strapi/documentation` に対し、ビルドコマンドやインストールコマンドを置き換えた PR を次々と作成・数十秒以内にクローズしました。これら7プロジェクトすべてで、PR 作成から **11〜40秒後** に Vercel または Netlify のプレビューデプロイが失敗しており、StepSecurity は「ペイロードがビルド環境で実行され、`ntfy[.]sh` への送信を試みたのちに意図的に終了した挙動と一致する（ただし公開データからは送信成否までは断定できない）」と分析しています。
- このほか `pull_request_target` を用いていた `njayp/ophis` と `imjasonh/gcp-metrics-action` も標的になりました（既定ブロックの影響で実行有無は不明）。なお StepSecurity によれば、12月20日時点でも `gemini-cli` と `genesis-world` の該当ワークフローには修正コミットが入っておらず、公開アーティファクトも期限切れ前でした。

## なぜ重要か

フロントエンドやフルスタック開発の現場では、**GitHub の公開リポジトリに Vercel や Netlify のプレビューデプロイを連携させる構成**がごく一般的です。今回の Wave 3 が突きつけたのは、「GitHub Actions の設定をどれだけ厳格にしても、リポジトリ内の設定ファイルや `package.json` のビルドコマンドを Fork PR から上書きできる状態なら、プレビュービルドの環境変数がそのまま露出する」という現実です（編集部の視点）。

StepSecurity は具体的な対策として次の項目を推奨しています。

1. **Vercel／Netlify のプロジェクト設定側でビルド／インストールコマンドを明示的に固定し、Fork からのビルド承認（fork build approval）を有効化する**。
2. プレビュービルドにクラウド認証情報や OIDC の信頼関係を与えない。
3. GitHub Actions では、秘密情報を持つ `workflow_run` ジョブでトリガー元 PR のコードをチェックアウトしない（`pull_request_target` の既定ブロックは `workflow_run` を守らない）。
4. テスト・評価ジョブから API キーを外し、もし Fork コードが秘密情報に触れ得た場合は即座にローテーションしてアーティファクトとログを削除する。

## 反応・論点

StepSecurity・OX Security・SafeDep の各社が12月20日に相次いで詳細な技術解説と IoC（侵害指標：コミットメール `massimotest2028@proton[.]me` やブランチ命名規則など）を公開し、OSS メンテナーへ設定点検を呼びかけました。X 上でも日本の開発者から「知らない人の PR を開いただけで CI の鍵が盗まれる手口が11プロジェクトで使われた。設定を確認してほしい」と注意喚起が広がっています。

## 参考リンク

- [StepSecurity: Twenty Pull Requests, Eleven Projects: How One Account Ran Code in gemini-cli's CI and in Vercel and Netlify Preview Builds](https://www.stepsecurity.io/blog/massimotest2028-pull-request-ci-attack)
- [OX Security: Fork Pull Requests Stole Build Secrets and AWS Credentials](https://www.ox.security/blog/fork-pull-requests-build-secrets-aws-credentials/)
- [SafeDep: Fork Pull Requests Stole Gemini CLI's API Key and Ran Code in Supabase, MUI and Six More](https://safedep.io/blog/fork-pull-request-secret-theft-gemini-cli-supabase)

**動画:** 確認できた関連動画はありません（動画なし）。
