---
title: "独自エンジンのブラウザ Ladybird、Windows 版アルファを公開――利用者の要望で予定を前倒し"
date: 2026-12-30
order: 5
teaser: "Ladybirdがバージョン2026.53.0からWindowsに対応しました。現時点ではx64のPCのみで、引き続きセキュリティを保証しないアルファ版です。"
cover: /images/2027-01-02/ladybird-windows-hero.png
cover_caption: "雨粒のついた窓ガラスにとまるテントウムシのイメージ（AI生成画像、画像: [SiliconANGLE](https://siliconangle.com/2026/12/30/ladybird-brings-its-from-scratch-browser-engine-to-windows-in-first-alpha/)）"
---

非営利のLadybird Browser Initiativeは2026年12月30日、Webブラウザ「Ladybird」のWindows版アルファを公開しました。バージョン2026.53.0からダウンロードできます。創設者のAndreas Kling氏は、本来はもっと後に公開する予定だったものの、多くの要望があったため優先したと述べています。

## 背景

Ladybirdは、既存のブラウザエンジンを派生させたものではなく、独自に開発したエンジンを使っています。SiliconANGLEによると、主要なブラウザのほとんどは、GoogleのBlink、AppleのWebKit、MozillaのGeckoのいずれかを採用しています。Ladybirdの開発は2019年にSerenityOS内のHTMLビューアーとして始まりました。

最初のアルファ版は2026年11月23日にmacOSとLinux向けに公開されました。このときKling氏は、Webサイトを作る開発者に、Ladybirdで自分のサイトを試して問題を報告するよう呼びかけています。

## 何が起きたか

Windows版はネイティブビルドで、macOSやLinuxと同じエンジンを搭載しています。

- ページの描画にはDirect3Dを使い、動画はGPUでデコードします。
- Webコンテンツはサンドボックス内で実行されます。
- スペルチェックやメディアコントロールなど、Windowsの機能と連携します。
- 新しいバージョンを自動でダウンロードしてインストールできます。
- 対象は当面、x64のPCのみです。SiliconANGLEはWindows 10以降としています。

Windows版は3つのプラットフォームの中で最も新しいため、macOSやLinuxにはない不具合がある可能性があるとしています。表示できないサイトはブラウザ内から報告でき、クラッシュ時にはレポートを確認して、送信するかどうかを利用者が決められます。アルファ版の最初の1カ月に寄せられた報告で、多くの問題を修正できたそうです。

## なぜ重要か

11月の発表によると、Ladybirdは自動テスト向けのWebDriverと、Firefox DevToolsのプロトコルに対応しています。（編集部の視点）Windowsが加わったことで、クロスブラウザ検証に独自エンジンを加えるハードルはさらに下がりました。すべてのサイトで正式サポートする段階ではありませんが、主要なページを開いて表示崩れを確認しておくと、新しいエンジンで標準への準拠状況を確かめる機会になります。アルファ版は安全性を保証していないと公式が明言しているため、重要なアカウントでのログインには使わないほうがよいでしょう。

## 反応・論点

Hacker Newsでは、Windows版の公開を待ち望んでいたという声が寄せられました。一人の利用者は、公開されたWindows版からコメントを書き込んでおり、これまでのところ問題はないと[書いています](https://news.ycombinator.com/item?id=51121208)。別の利用者は、初期のFirefoxやChromeを使っていたときの感覚を思い出すと[述べました](https://news.ycombinator.com/item?id=51121093)。

## 参考リンク

- [Ladybird: Ladybird is now available for Windows](https://ladybird.org/posts/windows-alpha/)
- [Ladybird: Ladybird is now in alpha](https://ladybird.org/posts/alpha/)
- [SiliconANGLE: Ladybird brings its from-scratch browser engine to Windows in first alpha](https://siliconangle.com/2026/12/30/ladybird-brings-its-from-scratch-browser-engine-to-windows-in-first-alpha/)

## 関連動画

[![YouTube: Ladybird alpha announcement（Ladybird）](/images/2027-01-02/yt-jRkKZS_evSM.jpg "Ladybird alpha announcement — Ladybird（YouTube, 2026年11月23日。macOS・Linux版アルファの発表動画）")](https://www.youtube.com/watch?v=jRkKZS_evSM)
