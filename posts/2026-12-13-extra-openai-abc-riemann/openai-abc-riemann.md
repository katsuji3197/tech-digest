---
title: OpenAI の AI が abc 予想と拡張リーマン予想の「証明」を公開――整数論の論文12本、外部の検証はこれから
date: 2026-12-13
order: 1
teaser: OpenAI が社内モデルの書いた12本の論文を GitHub の openai/math に追加し、abc 予想、拡張リーマン予想、シャヌエル予想などを証明したと主張しました。Lean の形式化も付いていますが、外部の数学者による検証はまだ公表されていません。
cover: /images/2026-12-13-extra-openai-abc-riemann/openai-abc-riemann-hero.jpg
cover_caption: 公開された論文「The abc conjecture」（左、82ページ）と「The extended Riemann hypothesis for Dedekind zeta functions」（右、145ページ）の1ページ目（画像: [GitHub openai/math](https://github.com/openai/math)）
---

OpenAI は日本時間13日未明、未公開の社内 AI モデルが書いた12本の論文を GitHub の「openai/math」に追加し、**abc 予想**、リーマン予想を含む**拡張リーマン予想**、**シャヌエル予想**などの証明を主張しました。Lean による形式化も付いていますが、**外部の数学者による検証結果はまだ公表されていません**。

## 背景

openai/math は、OpenAI が社内モデルに未解決問題を解かせた成果を置くリポジトリです。README によると原稿は748本あり、主要な結果のうち Lean で形式化されたのは約42%です。README は原稿を「洗練された論文ではなく、生の研究データ」と位置づけています。10月には符号の誤りで3本を撤回したこともあります（history.md）。

abc 予想は、互いに素な正の整数 a + b = c について、c が abc の素因数の積 rad(abc) よりずっと大きくなることはまれだ、という予想です。2012年に望月新一氏が宇宙際タイヒミュラー（IUT）理論による証明を発表しましたが、多くの整数論研究者は今も受け入れていません（New Scientist）。

## 何が起きたか

- **公開**: PR #8 が日本時間13日2時28分にマージされました。OpenAI の Dan Roberts 氏が1分後に X で「数学リポジトリに超越的な（transcendent）更新をした」と投稿し、Sam Altman 氏もこれを引用しました（CellCog）。
- **12本の内訳**: 超越数論の8本（family 382）、ディオファントス問題の3本（383）、拡張リーマン予想の1本（384）です。
- **abc 予想**: 82ページの論文は、どの ε > 0 でも c ≤ max{tow₆(10¹⁵N), rad(abc)^(1+ε)}（N = 1 + ⌈1/ε⌉、tow₆ は2の累乗を6段重ねる関数）が成り立つと主張します。有理数の ε なら最良の定数を計算できるとし、あらゆる数体での abc 予想も主張しています。
- **拡張リーマン予想**: 145ページの論文は、すべての数体 K について、ζ_K(s) の 0 < Re s < 1 にある零点は実部がすべて 1/2 だと主張します。K = Q の場合が古典的なリーマン予想です。手法は、有限体上の曲線で使われてきた Stepanov の方法を、行列式の代わりにテンソルで組み立て直したものだといいます（OfficeChai）。
- **出発点**: 一連の結果は、11月24日に公開した「テンソルのユークリッド幾何」から発展した「算術的テンソル幾何」に基づくとしています。シャヌエル予想が正しければ、**e と π は代数的に独立**です。
- **Lean の範囲**: 形式化の説明文書は、Lean が abc 予想の明示的な上界、拡張リーマン予想、古典的なリーマン予想を証明しているとしています。PR では Comparator の課題が27個追加されましたが、PR 本文には「この PR の準備では Lean と Comparator は実行していない」とあります。

## なぜ重要か

（編集部の視点）リーマン予想も abc 予想も数学の頂点にある問題で、正しければ歴史的な成果です。ただ、今回も「主張」と「検証済み」の間には距離があります。形式証明が付いていても、何を形式化したかと、誰がビルドして確かめたかで信頼度は変わります。AI エージェントの成果物をレビューするときに、生成物と検証の結果を分けて扱うのと同じ考え方です。

## 反応・論点

- **Anthropic との競合**: history.md によると、Anthropic の Levent Alpöge 氏は12月7日、同僚と Claude を使ってこれらの問題の一部（family 383 と 384）で結果を得たと発表し、Lean の問題文を公開していました。OpenAI は「自分たちのアプローチを共有したかった」としています。README は、功績や先行関係の判断は数学界に全面的に委ねるとしています。
- **検証はこれから**: CellCog は、公開時点で外部の数学者や Lean グループによる検証は見当たらないと報じています。
- **国内の反応**: X では @MasakiOshikawa 氏が「数学の進歩が超加速している」と投稿しました。数学者を名乗る @rintaro11750504 氏は、AI が理論まで作るなら数学者の仕事は「AI数学のコミュニケーター」ぐらいしかない、という趣旨を書いています。

## 参考リンク

- [GitHub（openai/math）: The abc conjecture（論文 PDF）](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf)
- [GitHub（openai/math）: The extended Riemann hypothesis for Dedekind zeta functions（論文 PDF）](https://github.com/openai/math/blob/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)
- [GitHub（openai/math）: Add December 12 mathematics manuscripts and Lean formalizations（PR #8）](https://github.com/openai/math/pull/8)
- [GitHub（openai/math）: History](https://github.com/openai/math/blob/main/history.md)
- [GitHub（openai/math）: Diophantine problems（Lean の形式化範囲）](https://github.com/openai/math/blob/main/lean/docs/383.md)
- [GitHub（openai/math）: The extended Riemann hypothesis for Dedekind zeta functions（Lean の形式化範囲）](https://github.com/openai/math/blob/main/lean/docs/384.md)
- [CellCog: OpenAI Claims Proofs of abc and Riemann: What's Checked](https://cellcog.ai/blog/openai-abc-riemann-proofs/)
- [OfficeChai: OpenAI Releases Its Own Proofs Of The Riemann Hypothesis And abc Conjecture, Days After Claude-Assisted Claims](https://officechai.com/ai/openai-releases-its-own-proofs-of-the-riemann-hypothesis-and-abc-conjecture-days-after-claude-assisted-claims/)
- [New Scientist: The bizarre story of a maths proof that is only true in Japan](https://www.newscientist.com/article/2482461-the-bizarre-story-of-a-maths-proof-that-is-only-true-in-japan/)
- [X: Dan Roberts の投稿](https://x.com/danintheory/status/2131803672946630736)
- [X: @MasakiOshikawa の投稿](https://x.com/MasakiOshikawa/status/2131816824774054230)
- [X: @rintaro11750504 の投稿](https://x.com/rintaro11750504/status/2131872394231119939)

**動画:** 確認できた関連動画はありません（動画なし）。
