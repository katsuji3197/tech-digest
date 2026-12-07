---
title: NSA が耐量子暗号への「即時移行」を勧告、テック大手8社も共同声明――Cloudflare CEO「RSA と楕円曲線を使うものはすべて対象と考えて」
date: 2026-12-03
order: 1
teaser: NSA は、フロンティア AI 企業から「いま使われている一部の暗号の安全性に影響する発見」の報告を受けたとして、耐量子暗号への移行を急ぐよう勧告しました。米政府は「差し迫った広範な脅威ではない」としていますが、Cloudflare の CEO は「もう訓練ではない」と書いています。
cover: /images/2026-12-03-extra-pqc-warning/cloudflare-post.jpg
cover_caption: Cloudflare が X に投稿した共同声明の画像（画像: [Cloudflare on X](https://x.com/Cloudflare/status/2128329287031800088)）
---

米国家安全保障局（NSA）は米国時間12月2日、国家安全保障システムの所有者・運用者・ベンダーに対し、**耐量子暗号（PQC）への移行を「直ちに加速する」よう勧告**しました。異例なのはその理由で、量子コンピューターへの備えに加えて、**フロンティア AI 企業が「現在使われている一部の暗号システムの安全性に影響する最近の発見」を米政府に責任ある形で開示した**ことを挙げています（NSA）。同じ日に Amazon、Anthropic、Apple、Cloudflare、Google、Microsoft、OpenAI、Oracle の8社が、この方針を支持する共同声明を出しました（Anthropic、OpenAI）。

## 背景

NIST は ML-KEM（鍵交換）や ML-DSA（署名）などの PQC 標準を定めており、米国では国家安全保障システムの新規調達で2027年1月1日から耐量子アルゴリズムが必須になります（CyberScoop）。その直前の11月30日、Anthropic は未公開の Claude モデルが ML-KEM と ML-DSA の土台となる格子問題に対する**理論上の量子攻撃**を見つけたと発表しました。ただし必要な計算量は桁外れで、専門家は「実用的な脅威ではない」と評価しています（CIRG、Ars Technica）。Cloudflare も12月1日に「PQC はまだ安全」というブログを出していました。

## 何が起きたか

- **NSA の勧告**: 勧告文書「Immediate Actions to Push Toward Post-Quantum（PP-26-4956）」は、暗号の利用箇所の棚卸し（TLS、IPsec、SSH、証明書、コード署名、Wi-Fi、ID 認証情報など）、TLS 1.3 への移行と PQ 設定の有効化、PKI や信頼の起点・コード署名の更新、更新できない機器の対策や置き換えを求めています（NSA、PQC Handbook）。CNSA 2.0 の期限自体は変えていません。
- **共同声明**: 8社は「米政府のガイダンスを強く支持し、移行をできるだけ早く進める」とし、インターネット全体での移行を支援するとしました。
- **米政府の補足**: NSA、CISA、国家サイバー長官室は別の声明で、今回の進展は使用中の暗号に対する「差し迫った広範な脅威ではない」としています（CyberScoop、Axios）。
- **Cloudflare CEO の投稿**: Matthew Prince 氏は日本時間3日12時25分、「無視しないで。過小評価しないで。私たちは何かについて説明を受けた。大ごとだ。詳細はまだ言えない」という趣旨を投稿しました。どのシステムが対象かと聞かれると「**RSA か楕円曲線暗号を使うものはすべて**と考えて」と答えています（Axios）。OfficeChai によると、Prince 氏は今回の件が Anthropic の格子暗号の研究とは別だと述べ、「RSA-2048 は破られたのか」という質問には「それより悪いこともある」と返信しましたが、この返信はのちに削除されました。その後「破滅ではない。研究者は責任ある行動をとっており、手法が公開されるまで時間はある。だが、もう訓練ではない」と投稿しています。


X では、Prince 氏の投稿が日本時間18時20分ごろの時点で約477万回表示、いいね約1.9万、引用約3,000件に達しています。「Cloudflare」を含む投稿は、平常の1時間あたり約90件から、15時台には約1,380件まで増えました（X の投稿数カウント）。

## なぜ重要か

（編集部の視点）これまで PQC は「いつか来る量子コンピューター」への備えで、急ぐ理由が見えにくいテーマでした。今回は**脅威の理由が AI に変わり、期限の感覚が一気に縮んだ**のが大きな違いです。ブラウザと CDN の間の TLS はホスティング側が対応を進めていますが（Cloudflare は人間のトラフィックの73%がすでに PQ 暗号化されているとしています）、アプリ側には自分たちで持っている暗号がたくさんあります。JWT の署名アルゴリズム、パスキーや WebAuthn の鍵、デプロイ用の SSH 鍵、自前の証明書やコード署名などです。NSA の勧告の一つ目が「棚卸し」なのは、Web アプリのチームにもそのまま当てはまります。どこで RSA や楕円曲線を使っているかを一覧にしておくだけでも、次の発表に素早く動けます。

## 反応・論点

- Axios は、AI 研究グループ Nightingale のメモを引き、公開鍵暗号の前提が崩れれば「すべての攻撃者に動く大型量子コンピューターを渡すようなもの」になると伝えています。
- 英 NCSC のリチャード・ホーン長官は移行を急ぐ必要性を認めつつ、多くの利用者には「落ち着いた PQC 移行」を勧めています（CyberScoop）。
- Anthropic の格子暗号の論文については、Google の PQC 専門家 Sophie Schmieg 氏が「総当たりのほうがはるかに速い」とし、報道の過熱を批判しています（Ars Technica）。今回 NSA が言う「発見」が何なのかは公表されていません。
- なお、Cloudflare が X に載せた声明文では署名企業に SpaceX も含まれていますが、Anthropic と OpenAI の掲載版は8社です。

## 参考リンク

- [NSA: NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)
- [Anthropic: Joint statement on transition to post-quantum cryptography](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)
- [OpenAI: Joint statement on transition to post-quantum cryptography](https://openai.com/index/joint-statement-post-quantum-cryptography/)
- [Axios: Tech giants join U.S. in urgent encryption warning](https://www.axios.com/2026/12/03/tech-giants-join-us-in-urgent-encryption-warning)
- [CyberScoop: NSA urges faster move to quantum-resistant encryption](https://cyberscoop.com/nsa-post-quantum-cryptography-advisory/)
- [PQC Handbook: NSA urges immediate post-quantum steps for NSS](https://pqchandbook.com/news/2026/nsa-immediate-actions/)
- [OfficeChai: "There Are Things Worse" Than Cracking RSA-2048…: Cloudflare CEO Matthew Prince](https://officechai.com/ai/there-are-things-worse-than-cracking-rsa-2048-dont-underestimate-us-government-guidance-to-move-to-post-quantum-cryptography-cloudflare-ceo-matthew-prince/)
- [Cloudflare Blog: Post-quantum cryptography is still safe](https://blog.cloudflare.com/pq-is-still-safe/)
- [Ars Technica: Forget the hyperbole. Here's what Anthropic's encryption paper really means.](https://arstechnica.com/security/2026/12/forget-the-hyperbole-heres-what-anthropics-encryption-paper-really-means/)
- [X: Matthew Prince の投稿](https://x.com/eastdakota/status/2128329678633287903)

**動画:** 確認できた関連動画はありません（動画なし）。
