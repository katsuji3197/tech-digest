---
title: Debian 向け「anacron」に2025年12月から root 実行バックドア（CVE-2026-159651）――Google 研究者が発見、Ubuntu 26.10 にも標準搭載
date: 2026-12-25
order: 1
teaser: Google セキュリティ研究者が Debian パッケージの監査で anacron 2.3-46〜2.3-53 に仕込まれた root 権限実行バックドア（CVE-2026-159651）を発見。エラー文字列にハッシュを隠す手口で2025年12月から潜伏し、Ubuntu 26.10 デスクトップにも標準収録されていた。
cover: /images/2026-12-25-extra-anacron-backdoor-and-mynaportal/anacron-hero.png
cover_caption: "Debian プロジェクトの公式ロゴ（画像: Debian）"
---

Google セキュリティ研究者の Charlie Schaezlein 氏らのチームは、Linux の定期ジョブ実行ツール「**anacron**」の Debian 上流パッケージに、特定のペイロードを **root 権限** で実行するバックドア（**CVE-2026-159651**、CVSS 3.1 基本値 **7.0**）が2025年12月から仕込まれていたと公表した。現地時間2026年12月23日23時59分（日本時間12月24日16時59分）に Openwall の oss-security メーリングリストへ技術詳細を投稿し、同日に Debian セキュリティチームへも通報している。

## 背景

anacron は常時稼働していないデスクトップやノート PC でも日次・週次・月次の定期ジョブを漏れなく実行するための標準ユーティリティで、Debian 系ディストリビューションで広く使われている。今回のバックドアは、2025年12月に Debian の公式 Git リポジトリ（Salsa）へ投入されたコミット（`2ae4c0027845700e4ac8a9031c1804a0b318c8eb`）で混入した。コミット作成者自身が報告したバグ（Debian Bug #1120956）への対応として、設定ファイル `anacrontab` のハッシュ検証機能を追加する体裁をとっていた点が特徴的だ。

## 何が起きたか

影響を受けるのは **anacron 2.3-46 から 2.3-53** まで。**Debian 12 / 13** や **Ubuntu 26.04 LTS** はそれより古いバージョンを採用しているため影響を受けない一方、Apiiro の Shmulik Cohen 氏の追加調査によれば、**Ubuntu 26.10 デスクトップ** および **Ubuntu 27.04 daily デスクトップ** には影響版の **2.3-50ubuntu1** が標準インストールされており、Raspbian testing にも影響版 **2.3-53**（armhf）が含まれていた。Debian セキュリティチームは2026年12月24日、該当機能ごと差し戻した修正版 **2.3-53.1** を公開している。

手口は極めて巧妙だ。`readtab.c` に追加されたエラーメッセージ配列 `err_msgs[]` のサンプル出力例に Base64 文字列を紛れ込ませ、`/tmp/anacron-XXXXXXX`（7文字の英数字・4096バイト）というファイルが存在した場合にだけ、その文字列から特定の SHA-256 ハッシュ（`d7f2db3b224f3a5fe4365534d3c64bbf893f5329beabd698d3c65fb93964d01d`）を復号して照合する。一致した場合、そのファイルの中身をメーラーコマンドとして `execl` で **root 権限実行** し、さらに `main.c` の `fake_jobs()` と `explain_intentions()` を改変してログ出力からもバックドア用ジョブを隠していた。

一致する実際の 4KB ペイロード自体は見つかっていないが、Google チームは追加コードを読み込むステージャーである可能性が高いとみている。なお Shmulik Cohen 氏は2026年12月24日（日本時間12月25日7時38分）の続報で、照合後に anacron がメールヘッダや `Message-ID` 行を同じファイルへ追記するためサイズが約 4300 バイトへ変化することを実証し、4096 バイト固定の検査だけでは発火後を見落とすと注意喚起した。

## なぜ重要か

（編集部の視点）フロントエンドや Web 開発の現場でも、開発用ノート PC に Ubuntu 26.10 を入れていたり、CI やコンテナ基盤で Debian testing / unstable 系のイメージを使っていたりするケースは珍しくない。2024年の XZ Utils 事件に続き、「自ら立てたバグ報告に対する妥当そうなセキュリティ機能追加」という文脈で1年間も上流コードに潜伏した点は、OSS パッケージのコードレビュー体制の限界を改めて突きつけている。影響環境に心当たりがある開発者は、まず `dpkg -l anacron` でバージョンを確認し、該当する場合は速やかに修正版へ更新すべきだ。

## 反応・論点

oss-security のスレッド上では、特定の単一ハッシュにしか反応しない設計と1年越しで配布網へ浸透させる時間軸から、「特定の目的を持った長期的な工作（情報機関クラスの関与を推測する声）」とみるコメントが出ている。また、Shmulik Cohen 氏が示した `grep -laF 'Message-ID:1_LbOyJPOl_kNlU008ZLv4k_Uym-q9aY08ZfuTlk0B0=' /tmp/anacron-*` による痕跡確認も共有されたが、攻撃者自身がファイルを削除できるため「未検出＝安全」とは言い切れない点が論点となっている。

## 参考リンク

- [Openwall oss-security — backdoor in upstream anacron since Dec 2025（Google Security 発表）](https://www.openwall.com/lists/oss-security/2026/12/24/12)
- [Openwall oss-security — Re: backdoor in upstream anacron since Dec 2025（Apiiro 続報・Ubuntu 影響範囲）](https://openwall.com/lists/oss-security/2026/12/24/24)
- [ThreatTicker — Root backdoor found in anacron: Ubuntu 26.10 ships it, Debian 12 and 13 are not affected](https://threatticker.com/news/root-backdoor-found-in-anacron-ubuntu-26-10-ships-it-debian-12-and-13-are-not)
- [CVEfeed — CVE-2026-159651](https://cvefeed.io/vuln/detail/CVE-2026-159651)
