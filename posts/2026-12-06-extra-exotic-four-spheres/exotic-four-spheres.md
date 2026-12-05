---
title: OpenAI の AI が「滑らかな4次元ポアンカレ予想」は偽と主張――Khovanov ホモロジーでエキゾチック4球面を無限個構成
date: 2026-12-05
order: 1
teaser: OpenAI が、社内モデルが書いた6本の論文と Lean の形式証明を GitHub で公開し、「S⁴ と同相だが微分同相でない4次元球面」が無限にあると主張しました。Nature は「検証はまだ」と報じ、トポロジストが精査を始めています。
cover: /images/2026-12-06-extra-exotic-four-spheres/exotic-four-spheres-hero.jpg
cover_caption: Nature のニュース記事に使われたイメージ画像（画像: [Nature「OpenAI claims another maths breakthrough as Poincaré conjecture falls to AI」](https://www.nature.com/articles/d41586-026-03994-0)、vitacopS/Getty）
---

OpenAI は日本時間12月5日（米国時間4日）、未公開の社内 AI モデルが書いた6本の論文を GitHub の「openai/math」に追加し、**「滑らかな4次元ポアンカレ予想は偽である」**と主張しました。Lean による形式証明も付いていますが、Nature によると**独立した検証はまだ**です。

## 背景

ポアンカレ予想は「球面のように見える空間は本当に球面か」を問う問題です。連続変形で同じかを問う位相的な版は、4次元を Freedman 氏が1982年に、3次元を Perelman 氏が2003年に解決しました。一方、滑らかさまで込めて同じかを問う**滑らかな版**は、Milnor 氏が7次元でエキゾチック球面を見つけて以来、**4次元だけが未解決**でした（Nature）。

## 何が起きたか

- **公開**: PR #7 が日本時間5日10時03分にマージされ、論文は「family 381」にまとめられました。著者名は「OpenAI」です。研究者の Dan Roberts 氏は10時06分、X で「数学リポジトリにエキゾチックな更新をした」という趣旨を投稿しています。
- **主論文**: 「Exotic four-spheres detected by Khovanov homology」は、Khovanov ホモロジーから作る **skein lasagna module** を使い、S⁴ と同相だが微分同相でないホモトピー4球面を無限個構成したとしています。どのハンドル分解にも1-ハンドルと3-ハンドルが要り、内部をくり抜いたエキゾチックな4球体は標準の S⁴ に滑らかに埋め込めない、とも主張しています。
- **2つのルート**: 6本には、Khovanov ホモロジーを使う道と、非可換モノポールを使う道の2通りの構成があります（リポジトリの履歴）。
- **Lean の範囲**: 形式化されたのは「4次元の滑らかなポアンカレ予想の否定」の一点だけです。説明文書には「形式証明は付属論文の議論と異なる」とあります。PR 本文には「この PR の準備では Lean と Comparator は実行していない」と書かれています。

## なぜ重要か

（編集部の視点）Lean の証明が付いていても、**誰がビルドし、何を検査したか**で信頼度は変わります。「テストがある」ことと「CI が緑になった」ことは別、というコードレビューの感覚がそのまま当てはまります。README も、原稿は「生の研究データ」であり、未形式化の結果には問題がありうるとしています。

## 反応・論点

- ハンブルク大学の Paul Wedrich 氏は Nature に「細部を見始めたところ」と話しました。提案された証明は2つあり、一方は Lean で検証されたように見える、という理解です。
- スタンフォード大学の Ciprian Manolescu 氏は、新しいアイデアを含み、自身の研究にも一部基づいているとして「わくわくしている」と述べています（Nature）。
- Nature によると、Anthropic の Levent Alpöge 氏も同様の結果を得ていましたが、公開しませんでした。同氏は11月に「[Claude とリーマン予想を証明した](/posts/2026-11-21-extra-riemann-claude/riemann-claude/)」と発表した人物です。OpenAI は10月にも「[指数時間仮説は偽](/posts/2026-10-27-extra-openai-eth/openai-eth/)」と主張していました。

## 参考リンク

- [GitHub（openai/math）: Exotic four-spheres detected by Khovanov homology（論文 PDF）](https://github.com/openai/math/blob/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf)
- [GitHub（openai/math）: 論文 README](https://github.com/openai/math/blob/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/README.md)
- [GitHub（openai/math）: Add six manuscripts on exotic four-spheres and the accompanying Lean formalization（PR #7）](https://github.com/openai/math/pull/7)
- [GitHub（openai/math）: Exotic four-spheres and the smooth Poincaré conjecture（Lean の形式化範囲）](https://github.com/openai/math/blob/main/lean/docs/381.md)
- [GitHub（openai/math）: History](https://github.com/openai/math/blob/main/history.md)
- [Nature: OpenAI claims another maths breakthrough as Poincaré conjecture falls to AI](https://www.nature.com/articles/d41586-026-03994-0)
- [X: Dan Roberts の投稿](https://x.com/danintheory/status/2129019545725829150)

**動画:** 確認できた関連動画はありません（動画なし）。
