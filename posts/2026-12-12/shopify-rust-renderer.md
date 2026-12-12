---
title: Shopify がストアの描画エンジンを90日で Rust に書き換え――AI エージェントが約2万件の PR、ブラックフライデーに1日800億リクエストを処理
date: 2026-12-08
order: 1
teaser: 米国 EC の14％超を支える Shopify の Storefront Renderer が、Ruby から Rust に置き換わりました。AI エージェントの群れに書かせ、旧実装と「同じバイトを返すか」を3万4,000件超の仕様で確かめ続けた結果、CPU は半分以下、中央値の応答時間は48％短くなりました。
cover: /images/2026-12-12/shopify-rust-renderer-hero.jpg
cover_caption: Shopify Engineering ブログ「Making the internet faster: Shopify’s 90-day Storefront Renderer rewrite in Rust」の OG 画像。「90 days」の文字と Rust のマスコット Ferris（画像: [Shopify Engineering](https://shopify.engineering/rust)）
---

Shopify は米国時間12月8日（日本時間9日）、ストアのページを組み立てる **Storefront Renderer** を Ruby から **Rust** に書き直したと、エンジニアリングブログで明らかにしました。夏に始めて約90日、AI エージェントの群れが **約2万件のプルリクエスト** を出し、ブラックフライデー当日（11月27日）には **800億リクエスト** をさばいたといいます。告知の X 投稿は約42万回表示され、CEO の Tobi Lütke 氏は「キャリアで見た中で一番クレイジーなプロジェクト」と書きました。

## 背景

Storefront Renderer は、Liquid で書かれたテーマとショップのデータから、買い物客が見るページを作るアプリです。Shopify によると全 Web サイトの5.5％、**米国 EC の14％超** を支えています。Liquid の VM はすでに Ruby プロセス内の Rust でしたが、テンプレートがショップのデータを読むたびに Ruby との境界をまたぐ必要がありました。CPU 時間のほぼ半分が Ruby のオブジェクトモデルとロック待ちに消え、GC の調整などで遅延を20％超減らしたあとは改善が頭打ちだったとしています。

## 何が起きたか

- **「正しさ」の定義**: 新しい実装は、同じリクエストと同じデータに対して **Ruby 版と同じバイト列** を返すこととしました。20年分のテーマが、ドキュメントにない Liquid の癖にまで依存しているためです。
- **仕様（spec）の工場**: 各リクエストと応答を言語に依存しない JSON で記述し、Ruby の結合テストを構文解析して約半分を取り込み、残りは本番トラフィックとの差分から作りました。1週目に20件だった合格数は、ブラックフライデー前に **3万4,000件超** になりました。
- **エージェントの分業**: 失敗中の仕様をエージェントが実装して PR を出し、別のエージェントがレビュー。担当の重複は「Usenet」と名付けた掲示板で調整しました。5週目には1日数百件の PR がマージされ、中央値で約1時間でマージされたといいます。
- **段階的な切り替え**: Envoy のルーティングで店ごと・セッションごとに Rust へ移し、いつでも Ruby に戻せる状態を保ちました。Ruby が応答する裏で5,000万件超のリクエストを Rust に複製して試しています。
- **結果**: CPU は半分以下、メモリは約半分、中央値の応答時間は48％減。一部の大規模ストアでは、ブラウザの **FCP と LCP が最大3倍速く** なりました。ブラックフライデーからサイバーマンデーの5日間で約3,500億リクエストを処理し、障害はなかったとしています。

## なぜ重要か

（編集部の視点）フロントエンドから見て大事なのは、「サーバー側の書き換えが Core Web Vitals を直接動かした」という点です。画像や JS を削る前に、HTML を返すまでの時間に大きな余地があったことになります。また、「同じバイトを返す」仕様とエージェントの組み合わせは、ほかのチームでも使える型です。大規模な移行では、コードを書く速さより、**差分を見つけて仕様に落とす仕組み** を先に作れるかどうかが勝負になりそうです。

## 反応・論点

- Lütke 氏は、始めて数週間で書き直しが BFCM の全トラフィックをさばいたことに「こんなことができると賭ける気にはなれなかった」と投稿しました。
- 今週は Amazon の話題も広がりました。AWS 幹部の Dave Treadwell 氏が re:Invent の会場で The Information の取材に応じ、AI で Java のサービスを Rust に書き換えており、言語の切り替えだけでメモリを10〜30％減らせ、一部のサービスでは DRAM と CPU の使用が最大90％減ったと語ったと報じられています。今後1〜2年で大半のサービスが書き換わる見通しだといいます。
- Data Phoenix は、800億という数字の数え方や Ruby 版との比較は示されておらず、独立した確認はないと指摘しています。

## 参考リンク

- [Shopify Engineering: Making the internet faster: Shopify’s 90-day Storefront Renderer rewrite in Rust](https://shopify.engineering/rust)
- [X: Shopify Engineering（@ShopifyEng）の告知投稿](https://x.com/ShopifyEng/status/2130331469528858759)
- [X: tobi lutke（@tobi）の投稿](https://x.com/tobi/status/2130385079163838547)
- [Data Phoenix: Shopify says its Rust renderer handled 80 billion Black Friday requests](https://dataphoenix.info/news/shopify-rust-storefront-renderer-disclosure)
- [Digital Today: Amazon rewrites Java software in Rust amid memory shortages](https://www.digitaltoday.co.kr/en/view/137233/amazon-rewrites-java-software-in-rust-amid-memory-shortages)

**動画:** 確認できた関連動画はありません（動画なし）。
