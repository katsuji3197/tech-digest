---
title: OpenAI が Mac を声で操作する「Skydive」を公開――画面をライブ映像で見続け、OSWorld の作業は約11分から約2分に
date: 2026-12-15
order: 2
teaser: OpenAI が ChatGPT の macOS アプリに、話しかけるか入力するだけでアプリを操作する「Skydive」を追加しました。スクリーンショットを撮り直す方式をやめてデスクトップのライブ映像を見続けることで、従来のコンピューター操作機能より10倍以上速いとしています。まずは Pro（EEA・英国・スイスを除く）と Business Premium が対象です。
cover: /images/2026-12-15-extra-vite-rce-skydive/openai-skydive-hero.png
cover_caption: OpenAI の発表ページ「Meet Skydive」のアイキャッチ画像（画像: [OpenAI](https://openai.com/index/meet-skydive/)）
---

OpenAI は米国時間14日（日本時間15日未明）、ChatGPT の macOS アプリで使える新機能 **「Skydive」** を発表しました。声かテキストで頼むと、AI が画面を見ながらリアルタイムでクリックや入力、アプリ間の移動をこなします。既存のコンピューター操作（computer use）機能より**10倍以上速い**としています。

## 背景

これまでの computer use は、スクリーンショットを撮ってモデルに送り、操作し、また撮り直すターン制でした。Mashable によると、Skydive は OpenAI が2025年に買収した Software Applications Incorporated の取り組みの集大成で、モデルは新しくなく既存の GPT-6.1 Terra を使います。

## 何が起きたか

- **仕組み**: デスクトップ全体を**ライブ映像としてモデルに送り続け**、声も音声トークンとしてそのまま入力します。依頼を言い終える前に作業を始めることもあり、画面上に注釈やテキストを重ねてクリック位置を丸で示すこともできます。
- **速さ**: 画面を見てクリックするまでの反応時間は既存機能比で Default が17倍、Fastest が26倍。ベンチマーク OSWorld 2.1 では精度は同程度のまま、1タスクあたり**約11分から約2分**に縮みました。
- **対象**: EEA・英国・スイス以外の Pro と、世界の Business Premium に順次提供。Windows 版は「近く」としています。
- **利用枠**: ChatGPT・Codex と枠を共有し、聞いている間も消費します。全量を使った場合の目安は Pro 100 で週5時間、Pro 500 で週25時間（Fastest は2.7時間）です。
- **安全策**: macOS の画面収録とアクセシビリティの許可が必要です。Stop ボタンか Esc 2回で止められ、メッセージ送信やファイルの完全削除の前には確認を求めます。画面の映像や音声は保存しないとしています。

## なぜ重要か

Skydive は、アプリ側が API を用意しなくても**人間と同じ画面を見て操作する**エージェントです。ボタンに分かりやすいラベルがあり、状態が見た目で区別でき、操作結果がすぐ画面に出る UI は、人にも AI にも扱いやすいはずです。アイコンだけのボタンやホバーしないと出ない操作は、エージェントにとってもつまずきの種になりそうです（編集部の視点）。

OpenAI は、ページやアプリの応答が遅ければ Skydive も待つしかないと認めています。表示の速さはエージェント時代にも体験の差になります。E2E テストに「エージェントによる操作」を加えるか、確認ダイアログや取り消し操作を見直す時期に来ています（編集部の視点）。

## 反応・論点

Mashable は、OSWorld の精度が「同程度」とされスコアも公表されていない点から、正確さが上がったのではなく速く終わるようになったのだと指摘しました。ターン制の切れ目で行っていた安全チェックができなくなるため、OpenAI が安全の仕組みを作り直したことも伝えています。

## 参考リンク

- [OpenAI: Meet Skydive](https://openai.com/index/meet-skydive/)
- [OpenAI Help Center: Using Skydive on your Mac](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac)
- [OpenAI Developer Community: Meet Skydive: Use your computer at the speed of thought](https://community.openai.com/t/meet-skydive-use-your-computer-at-the-speed-of-thought/1431315)
- [Mashable: OpenAI launches Skydive, a much faster way for ChatGPT to use your Mac](https://mashable.com/tech/openai-launches-skydive-faster-way-to-use-chatgpt)
- [9to5Mac: OpenAI launches Skydive, a new way to control your Mac by voice with ChatGPT](https://9to5mac.com/2026/12/14/openai-launches-skydive-a-new-way-to-control-your-mac-by-voice-with-chatgpt/)
- [THE DECODER: OpenAI launches Skydive to let ChatGPT control computers via live video](https://the-decoder.com/openai-launches-skydive-to-let-chatgpt-control-computers-via-live-video/)
- [SiliconANGLE: OpenAI launches Skydive, a faster real-time way for ChatGPT to operate a Mac](https://siliconangle.com/2026/12/14/openai-launches-skydive-a-faster-real-time-way-for-chatgpt-to-operate-a-mac/)

## 関連動画

[![YouTube: Meet Skydive in ChatGPT（OpenAI）](/images/2026-12-15-extra-vite-rce-skydive/yt-PTuBIC_1tmc.jpg "Meet Skydive in ChatGPT — OpenAI（YouTube, 2026年12月14日）")](https://www.youtube.com/watch?v=PTuBIC_1tmc)
