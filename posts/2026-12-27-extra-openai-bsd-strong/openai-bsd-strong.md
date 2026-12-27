---
title: OpenAI が BSD 予想の「完全な形」の証明を主張――数体上のアーベル多様体まで、論文8本・計2,478ページ
date: 2026-12-27
order: 1
teaser: OpenAI が12月25日付で openai/math に論文8本（family 387）を追加し、すべての数体上のアーベル多様体について、L関数の s=1 での零点の位数が階数に等しく、先頭係数も BSD 予想の予測値に一致すると主張しました。Lean の形式化も付いていますが、査読や外部の検証はまだです。
cover: /images/2026-12-27-extra-openai-bsd-strong/openai-bsd-strong-hero.jpg
cover_caption: 公開された論文「The Birch and Swinnerton-Dyer conjecture for abelian varieties over number fields」（左、99ページ）と「The strong Birch and Swinnerton-Dyer conjecture for elliptic curves over ℚ」（右、192ページ）の1ページ目（画像: [GitHub openai/math](https://github.com/openai/math)）
---

OpenAI は日本時間27日16時10分、GitHub の「openai/math」に12月25日付の論文8本（family 387）と Lean の形式化を追加し、**すべての数体上のアーベル多様体について、バーチ・スウィンナートン＝ダイアー予想（BSD予想）の完全な形**を証明したと主張しました。**査読や外部の検証はまだです**。

## 背景

BSD予想はミレニアム懸賞問題の1つで、楕円曲線の有理点の群の「階数」と、L関数が s=1 で何重に零になるか（零点の位数）が一致する、と予想します。完全な形ではさらに、先頭係数を周期・レギュレーター・テイト–シャファレビッチ群の位数などで表す公式まで予測します（Quanta）。

12月19日付の第1弾（family 386、論文4本）は、Q 上のすべての楕円曲線で階数と零点の位数が等しいことなどを主張しましたが、その結果は「一般には先頭係数を決めない」と明記されていました。Quanta は、この Lean の形式証明を MIT の Andrew Sutherland 氏らが独立に検証したと報じています。

## 何が起きたか

- **公開**: PR #11 が日本時間27日16時10分にマージされ、OpenAI の Dan Roberts 氏が同時刻に X で「数学リポジトリに（遅ればせながらの）メリーな更新をした」と投稿しました。
- **8本の内訳**: 合計2,478ページ。「合成算術コホモロジー」の連作4本（441・546・641・315ページ）のほか、アルティン L関数の34ページ、Q 上の楕円曲線の強い BSD 予想の192ページ、数体上のアーベル多様体の BSD 予想の99ページ、等変 BSD 予想の210ページです。
- **主張の中身**: 主論文（99ページ）の README によると、数体 K 上のすべてのアーベル多様体 A について、L(A/K, s) の s=1 での位数は A(K) の階数 r に等しく、先頭係数は BSD の公式で与えられる、としています。証明は12月19日のテイト–シャファレビッチ群の有限性定理を使います。
- **残る課題**: 同じ README は、一般の場合の大域的な有理型接続と関数等式は未解決だとしています。
- **Lean**: 説明文書は Comparator の課題を11個挙げています。ただしアルティン捻りの形式的な主張は零点の位数だけで、捻った先頭係数は含みません。
- **修正**: 12月19日の有限性論文の命題18.3（479ページ）の証明に一文の修正。定理の主張は変わっていません。

## なぜ重要か

12月19日は階数までで、先頭係数は一般には未決定でした。今回は先頭係数まで含め、対象も数体上のアーベル多様体へ広げたと主張しています。ただ、Lean のファイルが付いていることと、外部でビルドして確かめられたことは別です。（編集部の視点）AI の成果物は「出力」と「検証」を分けて見るべきです。

## 反応・論点

- **数学者**: ロンドン大学クイーン・メアリー校の Abhishek Saha 氏は X で、この進展はかなり驚くべきだとし、モデルが2つの新しい理論を築いた、という趣旨を書いています。
- **検証待ち**: @VibeMathLab は、8本・約2,480ページで、現時点では主張にとどまり査読されておらず、新しい Lean の証明は OpenAI の外ではまだビルドされていない、と投稿しました。@fourweekmba も、外部の確認はまだ見つかっていないとしています。
- **懸賞金との関係**: @fourweekmba は、100万ドルの懸賞金が求めているのは前半（階数の部分）だけだ、と指摘しています。

## 参考リンク

- [GitHub（openai/math）: History](https://github.com/openai/math/blob/main/history.md)
- [GitHub（openai/math）: CONTENTS（family 387）](https://github.com/openai/math/blob/main/CONTENTS.md#family-387)
- [GitHub（openai/math）: The Birch and Swinnerton-Dyer conjecture for abelian varieties over number fields（README）](https://github.com/openai/math/blob/main/preprints/The-Birch-and-Swinnerton-Dyer-conjecture-for-abelian-varieties-over-number-fields-December-25-2026/README.md)
- [GitHub（openai/math）: Lean の形式化範囲（family 387）](https://github.com/openai/math/blob/main/lean/docs/387.md)
- [GitHub（openai/math）: Add December 25 mathematics manuscripts and Lean formalizations（PR #11）](https://github.com/openai/math/pull/11)
- [GitHub（openai/math）: Finiteness of Tate–Shafarevich groups（12月25日の修正）](https://github.com/openai/math/blob/main/preprints/Finiteness-of-Tate-Shafarevich-groups-of-abelian-varieties-over-number-fields-December-19-2026/README.md#correction-december-25-2026)
- [Quanta Magazine: OpenAI claims another Millennium Prize Problem](https://www.quantamagazine.org/updates/transformation/openai-claims-another-millennium-prize-problem/)
- [X: Dan Roberts の投稿](https://x.com/danintheory/status/2137083755848438014)
- [X: Abhishek Saha の投稿](https://x.com/ObhishekSaha/status/2137093613829976163)
- [X: @VibeMathLab の投稿](https://x.com/VibeMathLab/status/2137110408519700704)
- [X: @fourweekmba の投稿](https://x.com/fourweekmba/status/2137099542503768082)

関連する過去の号外: [Anthropic×リーマン予想（11月21日）](/posts/2026-11-21-extra-riemann-claude/)、[OpenAI 4次元ポアンカレ予想（12月6日）](/posts/2026-12-06-extra-exotic-four-spheres/)、[OpenAI abc予想・拡張リーマン予想（12月13日）](/posts/2026-12-13-extra-openai-abc-riemann/)

**動画:** 確認できた関連動画はありません（動画なし）。
