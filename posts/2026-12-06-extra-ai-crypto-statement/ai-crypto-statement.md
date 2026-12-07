---
title: 暗号の弱点を見つけたのは OpenAI と Anthropic の AI だった――共同声明で「差し迫った脅威ではない」、P=BQP のうわさは否定
date: 2026-12-05
order: 1
teaser: OpenAI と Anthropic は、未公開モデルのテスト中にそれぞれ暗号の数学的な弱点を見つけ、米政府に報告していたと発表しました。手法も時期も明かしていません。同じ頃、「OpenAI が P=BQP を証明した」といううわさが広がり、同社の研究者が否定しました。
cover: /images/2026-12-06-extra-ai-crypto-statement/ai-crypto-statement-hero.jpg
cover_caption: 共同声明の告知画像（画像: [OpenAI「Joint statement from OpenAI and Anthropic on recent advances in cryptography」](https://openai.com/index/joint-statement-recent-advances-cryptography/)）
---

OpenAI と Anthropic は米国時間12月5日（日本時間6日未明）、**未公開モデルのテスト中に、両社の研究者がそれぞれ暗号の弱点を見つけていた**とする共同声明を出しました。NSA が12月2日の勧告で挙げた「AI 企業による発見」はこれを指すといいます。両社は「NIST の耐量子暗号（PQC）標準には影響せず、差し迫った脅威ではない」としています。

## 背景

NSA は12月2日、AI 企業から暗号に関わる発見の開示があったとして、PQC への移行を急ぐよう勧告しました（[12月3日の号外](/posts/2026-12-03-extra-pqc-warning/nsa-pqc-ai-warning/)）。誰が何を見つけたのかは伏せられ、憶測が広がっていました。

## 何が起きたか

- **声明の中身**: 弱点は「根底にある数学」にあり、「ずっと存在していた」もの。両社は速やかに米政府へ報告し、公表の内容と時期を相談してきたといいます。新しい PQC 標準は「別の数学的原理に基づき、同じ弱点を持たない」とし、**Anthropic の格子暗号の論文とは無関係**だと明記しました。
- **移行の前倒し**: 自社システムの PQC 移行を、数年先から**2027年前半に前倒し**します。
- **伏せられたこと**: **手法も正確な発見時期も公表しません**。Shafi Goldwasser 氏が Fortune への寄稿で、正当な研究を遅らせても敵対者の発見は防げないと書いたことにも触れています。
- **P=BQP のうわさ**: Martin Shkreli 氏は日本時間5日4時54分、「OpenAI が P=BQP を米情報機関に開示した」と情報源を示さずに X へ投稿しました。P=BQP は、量子コンピューターで効率よく解ける問題は普通のコンピューターでも解けるという意味です。OpenAI の Dan Roberts 氏は8時33分に「その結果は持っていないと確認できる」、研究責任者の Mark Chen 氏は10時57分に「OpenAI は P=BQP を証明していない」と否定しました。Chen 氏は、うわさで米政府の移行指針がかき消されてはならないとも書いています。
- **市場**: CoinDesk によると、ビットコインは日本時間5日朝に約4万1700ドルまで下げました。FXStreet が引く CoinGlass のデータでは、24時間の暗号資産の清算は36.5億ドルで、うちビットコインが20億ドルでした。

## なぜ重要か

（編集部の視点）声明は、弱点が RSA なのか楕円曲線なのかを明かしていません。ただ、TLS 証明書、JWT の署名（RS256 は RSA、ES256 は P-256）、パスキー／WebAuthn、SSH 鍵は、ほぼこの2系統に頼っています。鍵交換は、Chrome 131 からハイブリッドの X25519MLKEM768 が使われるなど移行が進んでいます（Google）。残るのは**認証側**です。Cloudflare は2027年第2四半期までに耐量子の JWT・TLS・SSH に対応する計画です。RS256／ES256 をどこで使っているか、棚卸しを始めておきたいところです。

## 反応・論点

- Gizmodo は、SNS では声明を「vaguepost（思わせぶりな投稿）」と呼ぶ反応が多かったと伝えています。
- TechCrunch によると、社会学者の Zeynep Tufekci 氏は一連の騒ぎを「maybe の maybe の maybe の2乗」に基づく「偽の」パニックと評しました。
- The Decoder は、暗号学者の Nadim Kobeissi 氏らが Shkreli 氏を強く批判したと報じています。P=BQP が証明されても、それだけで実用的な攻撃ができるとは限らない、とも指摘しています。

## 参考リンク

- [OpenAI: Joint statement from OpenAI and Anthropic on recent advances in cryptography](https://openai.com/index/joint-statement-recent-advances-cryptography/)
- [Anthropic: Joint statement from Anthropic and OpenAI on recent advances in cryptography](https://www.anthropic.com/news/joint-statement-cryptography)
- [Fortune: In the age of AI and quantum computing, we need more cryptography, not less](https://fortune.com/2026/12/04/ai-quantum-computing-cryptography-goldwasser-anthropic-lattice/)
- [TechCrunch: OpenAI and Anthropic say newfound cryptography vulnerabilities 'aren't an immediate threat'](https://techcrunch.com/2026/12/05/openai-and-anthropic-say-newfound-cryptography-vulnerabilities-arent-an-immediate-threat/)
- [Gizmodo: OpenAI and Anthropic Joint Statement Teases Cryptography Weaknesses](https://gizmodo.com/openai-and-anthropic-are-vagueposting-about-cryptography-again-2000849464)
- [MLQ.ai: No, OpenAI has not proved P = BQP, one of its researchers says](https://mlq.ai/news/no-openai-has-not-proved-p-bqp-one-of-its-researchers-says/)
- [The Decoder: OpenAI denies Martin Shkreli's unsupported claim of a P=BQP proof that could threaten RSA and Bitcoin encryption](https://the-decoder.com/openai-denies-martin-shkrelis-unsupported-claim-of-a-pbqp-proof-that-could-threaten-rsa-and-bitcoin-encryption/)
- [OfficeChai: OpenAI's Mark Chen Denies Martin Shkreli's Claims That OpenAI Has Proved P=BQP](https://officechai.com/ai/openais-mark-chen-denies-martin-shkrelis-claims-that-openai-has-proved-pbqp/)
- [CoinDesk: Bitcoin falls below $42,000, leaving leveraged traders and bitcoin-backed borrowers exposed](https://www.coindesk.com/business/2026/12/04/bitcoin-falls-below-usd42-000-leaving-leveraged-traders-and-bitcoin-backed-borrowers-exposed)
- [FXStreet: Why is crypto falling today?](https://www.fxstreet.com/cryptocurrencies/news/bitcoin-drops-to-45k-as-openai-rumor-sparks-36b-liquidations-202612050111)
- [Cloudflare Blog: Cloudflare will be fully post-quantum in 2027](https://blog.cloudflare.com/project-quantum-leap)
- [Google Security Blog: A new path for Kyber on the web](https://security.googleblog.com/2024/09/a-new-path-for-kyber-on-web.html)
- [X: Martin Shkreli の投稿](https://x.com/MartinShkreli/status/2128941103760220336)
- [X: Dan Roberts の投稿](https://x.com/danintheory/status/2128996152158904401)
- [X: Mark Chen の投稿](https://x.com/markchen90/status/2129032404861907422)

**動画:** 確認できた関連動画はありません（動画なし）。
