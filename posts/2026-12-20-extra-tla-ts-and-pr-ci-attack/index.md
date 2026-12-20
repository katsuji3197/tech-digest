---
title: 【号外】TypeScript の形式検証ツール「TLA-ts」が話題沸騰／Fork PR から CI と Vercel・Netlify プレビュービルドを狙う攻撃
date: 2026-12-20
type: extra
summary: Million.js・React Scan 作者が公開した TypeScript 向け形式検証ツール「TLA-ts」と、gemini-cli や Supabase・MUI・tRPC など11リポジトリの CI／Vercel・Netlify プレビュービルドを狙った Fork PR 攻撃の2本をお届けします。
---

TypeScript 開発者とフロントエンド運用の両面で、今すぐ押さえておきたい話題が2件重なりました。1本目は、TypeScript コードをそのまま TLA+ に変換してモデル検査できる OSS ツール「TLA-ts」。2本目は、Fork PR を開くだけで GitHub Actions の `workflow_run` や Vercel・Netlify のプレビュービルドから秘密情報を狙う攻撃キャンペーンの詳細レポートです。
