---
title: OpenAI、Agents API beta にコードレビュー・CI 診断・セキュリティ監査の組み込みエージェント 3 種を公開
date: 2026-12-25
order: 3
teaser: OpenAI が社内ツール由来のプロンプトとスキルを組み込んだ 3 種類のプリビルトエージェント（openai-code-review-v1 / openai-ci-v1 / openai-security-v1）を Agents API beta で提供開始。読み取り専用の GitHub 連携だけで PR 差分や GitHub Actions の失敗原因を解析できる。
cover: /images/2026-12-26/openai-prebuilt-agents-hero.png
cover_caption: OpenAI Developers の公式ドキュメント「Code review agent」のカバー画像
---

OpenAI は 2026 年 12 月 25 日、開発者向けの Agents API（beta）において、ソフトウェア開発ワークフロー向けの組み込み（prebuilt）エージェント 3 種を公開しました。用意されたのは、プルリクエストの不具合を検出する `openai-code-review-v1`、失敗した GitHub Actions の原因を特定する `openai-ci-v1`、セキュリティ上の退行を洗い出す `openai-security-v1` の 3 モデルで、いずれも OpenAI 社内のレビュー・調査ツールで使われているプロンプトやスキル、設定をベースにテンプレート化されています。

## 背景

CI の失敗調査や PR の一次レビュー、セキュリティチェックに LLM を組み込む試みは広がっているものの、実用レベルの精度を出すには「差分の前後のファイルをどう参照させるか」「過去の同一ワークフロー失敗と比較してノイズをどう減らすか」「トークンをプロンプトへ漏らさず安全に GitHub へ接続するか」といった周辺設計を各社が自前で作り込む必要がありました。OpenAI は自社内で運用してきた実践的な構成をそのまま API テンプレートとして切り出すことで、導入障壁を下げる狙いです。

## 何が起きたか

3 種類の組み込みエージェントは、いずれも実行サンドボックスを必要とせず（`environment: { type: "none" }`）、読み取り専用の GitHub ツール（`https://api.githubcopilot.com/mcp/readonly`）とモデル・指示がセットになっています。GitHub の fine-grained トークンは Agents API の Vault に一度保存し、セッション作成時に `vault_ids` で参照する仕組みのため、プロンプトやソースコードへ秘密情報を直書きせずに済みます。

- **Code review agent（`openai-code-review-v1`）**: PR の URL に加え、`merge_base`・`base_tip`・`head` の各コミット SHA と変更ファイル数を渡して実行します。マージ前にリグレッションや潜在バグを検出する用途向けです。
- **CI diagnosis agent（`openai-ci-v1`）**: リポジトリの `OWNER/REPO` と完了済みの GitHub Actions 実行 ID を渡すと、失敗・タイムアウトした各ジョブのログを取得し、最初の本質的なエラーを特定します。過去の実行履歴と照合して二次エラーと切り分け、次に確認すべき箇所を提案します。
- **Security review agent（`openai-security-v1`）**: マージベースとヘッドのソースを差分と比較し、「誰が変更コードに到達できるか」「新たに得られる権限は何か」「既存の防御策が引き続き機能するか」を検証します。該当コード箇所の引用と、根拠が不足している点の指摘まで行います。

また、いずれのエージェントも 1 セッション単位で設定を上書きでき、大きな PR 差分や複数ジョブの失敗をサブエージェントで並列調査させることも可能です。

## なぜ重要か

「コードを書くエージェント」が普及した結果、開発現場のボトルネックは確実に「PR レビューと CI 失敗の切り分け、セキュリティ確認」へ移っています（編集部の視点）。特にフロントエンドのリポジトリでは、E2E テストやビルドキャッシュ起因のフレーキーな CI 失敗を追う工数が馬鹿になりません。サンドボックス不要かつ読み取り専用権限だけで API から呼び出せるため、GitHub Actions のワークフロー末尾や PR コメント Bot へ段階的に組み込みやすい設計と言えます（編集部の視点）。

## 参考リンク

- [Code review agent | OpenAI API](https://developers.openai.com/api/docs/guides/agents-api/prebuilt-agents/code-review)
- [CI diagnosis agent | OpenAI API](https://developers.openai.com/api/docs/guides/agents-api/prebuilt-agents/ci-diagnosis)
- [Security review agent | OpenAI API](https://developers.openai.com/api/docs/guides/agents-api/prebuilt-agents/security-review)
