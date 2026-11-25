---
title: 1Password、社員の GitHub アカウント乗っ取りからバックエンドに悪性コード――顧客の氏名・メール・招待トークンなどが流出
date: 2026-11-25
order: 1
teaser: 攻撃者は社員の業務用 GitHub アカウントでソースコードと CI/CD に入り込み、バックエンドに悪性コードを push して一部顧客のアカウント記録をダウンロードしました。保管庫と鍵は無事で、パスワードの変更は不要としていますが、フィッシングへの警戒を呼びかけています。
cover: /images/2026-11-26-extra-1password-breach/1password-hero.jpg
cover_caption: BleepingComputer の記事のアイキャッチ画像（画像: [BleepingComputer](https://www.bleepingcomputer.com/news/security/1password-customer-data-stolen-after-employee-github-account-breach/)）
---

パスワード管理サービスの **1Password** は米国時間11月25日、バックエンドシステムへの不正アクセスを公式ブログで公表しました。攻撃者は **社員の業務用 GitHub アカウント** を乗っ取り、ソースコードと CI/CD に入り込んだうえで、バックエンドのサービスに **悪性コードを push** し、一部顧客のアカウント情報をダウンロードしました。保管庫（Vault）の中身とそれを守る鍵は「一度も攻撃者の手の届く状態になかった」としています（1Password Blog）。

## 背景

1Password は、利用者のアカウントパスワードと Secret Key を会社側が持たない設計（いわゆるゼロ知識型）をとっています。TechCrunch によれば同社は数百万の顧客と20万社以上の企業利用をうたっており、開発チームの認証情報や API キーの管理に使っている組織も多いサービスです（TechCrunch）。

## 何が起きたか

- **発覚**: 2026年11月19日、社員の業務用 GitHub アカウントに攻撃者が入った兆候を受けて調査を開始（1Password Blog）。
- **侵入の経路**: 攻撃者はそのアカウントで非公開リポジトリのソースコードにアクセスし、**バックエンドのサービスに悪性コードを push** しました。このコードが顧客の管理用データをダウンロードしています。あわせてソースコードのコピーと **CI/CD システムへのアクセス** もありました。CI/CD にはインフラ用のシークレットがあるため、漏れた可能性のある認証情報をすべてローテーションしたとしています（1Password Blog）。
- **流出したもの（一部の利用者）**: 氏名とメールアドレス、アカウント／ユーザー ID、アカウント作成日時と最終サインイン日時、公開鍵、SRP（Secure Remote Password）プロトコルのパラメータ、**招待・プロビジョニング・アカウント復旧メールのリンクに含まれるトークン**、その他の非秘密のメタデータ（1Password Blog）。
- **流出していないもの**: 保管庫とその中のアイテム、保管庫を守る鍵、アカウント復旧キー、アプリとブラウザ拡張。アカウントパスワードと Secret Key はそもそも同社が保存していません（1Password Blog）。同社は X で「**リリース済みの 1Password 製品のどのバージョンも影響を受けていない**」とも答えています（X: @1Password）。
- **トークンについて**: 招待・復旧用のトークンは、SSO サインインか登録メールに届く6桁コードと組み合わせないと使えず、単体ではアカウントに入れないと説明。該当する少数の利用者には個別に通知し、念のためコードを **6桁の数字から10文字の英数字に延長** しました（1Password Blog）。SCIM Bridge や Hosted Provisioning の招待がこれにあたります。
- **対応**: 該当 GitHub アカウントの無効化と盗まれたトークンの失効、攻撃者が作ったアクセスの削除、影響を受けたサービスをクリーンな版に戻す、GitHub・CI/CD・端末の管理強化と検知の追加、外部のセキュリティ専門家による検証。アカウント乗っ取りの形跡は見つかっていないとしています（1Password Blog）。
- **利用者がすべきこと**: アカウント側で変更する必要はなし。1Password・招待・アカウント復旧を名乗る心当たりのないメール、SMS、電話に注意し、パスワードと Secret Key は自分で開いた公式アプリかサイトでだけ入力する（1Password Blog）。

報道は日本時間26日3時49分の TechCrunch、6時33分の BleepingComputer と続き、X では「1Password」を含む投稿が、日本時間25日夕方までの1時間あたり10〜20件ほどから、26日6〜8時には1時間1,500件以上に跳ね上がりました（X の投稿数カウント）。

## なぜ重要か

保管庫が無事だったのは、会社が秘密を持たない設計が効いたからです。一方で、**入口は社員1人の GitHub アカウントで、そこから CI/CD を通って本番のバックエンドにコードが入った** という経路は、多くの開発チームにそのまま当てはまります。main への push や CI からの自動デプロイを使っているなら、①個人アカウントの 2FA とトークンの権限・期限、②ブランチ保護とレビュー必須の設定が管理者やボットにも効いているか、③CI/CD に置いたシークレットの範囲、④本番に出たコードがレビュー済みのコミットから来たかを後から追えるか、を見直す価値があります（編集部の視点）。

また、流出した氏名とメールは「1Password を使っている人」の一覧として、フィッシングの標的リストになりえます（BleepingComputer）。チームで 1Password Business を使っている場合は、招待や復旧を装うメールへの注意をメンバーに共有しておくとよさそうです（編集部の視点）。

## 反応・論点

- TechCrunch は、攻撃者がどうやって社員のアカウントに入ったのか、何人分の情報が取られたのか、攻撃者から要求があったのかは明らかになっていないと指摘しています（TechCrunch）。
- BleepingComputer は、「アカウントを守るため」「パスワードを再設定して」といった、今回の件を口実にしたメールに特に注意するよう呼びかけています（BleepingComputer）。
- 1Password は X で利用者の質問に個別に答えており、「ローテーションしたのは自社システムの認証情報で、利用者のパスワード変更は不要」「独立した専門家と全容を調べている最中で、確認でき次第さらに共有する」という趣旨を返しています（X: @1Password）。

## 参考リンク

- [1Password Blog: Update on a security incident involving 1Password’s backend systems.](https://1password.com/blog/update-on-nov-2026-security-incident)
- [TechCrunch: 1Password said hackers broke into its internal systems, but customer passwords are safe](https://techcrunch.com/2026/11/25/1password-said-hackers-broke-into-its-internal-systems-but-customer-passwords-are-safe/)
- [BleepingComputer: 1Password customer data stolen after employee GitHub account breach](https://www.bleepingcomputer.com/news/security/1password-customer-data-stolen-after-employee-github-account-breach/)
- [SiliconANGLE: Attacker used 1Password employee's GitHub account to copy customer records](https://siliconangle.com/2026/11/25/attacker-used-1password-employees-github-account-to-copy-customer-records/)
- [X: @1Password の返信（リリース済み製品への影響なし）](https://x.com/1Password/status/2125693221627891747)

**動画:** 確認できた関連動画はありません（動画なし）。
