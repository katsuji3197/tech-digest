---
title: React Native 0.89 公開――新規 iOS プロジェクトは CocoaPods をやめ Swift Package Manager が既定に、レイアウトもネイティブドライバーでアニメーション
date: 2026-12-09
order: 3
teaser: React Native 0.89 は、新しいアプリの iOS 依存管理を Swift Package Manager に切り替えました。あわせて Shared Animation Backend が既定で有効になり、width や margin などのレイアウトもネイティブ側で動かせます。structuredClone などの Web 標準 API や、Suspense を可視化する React DevTools 8 も入りました。
cover: /images/2026-12-12/react-native-0-89-hero.png
cover_caption: React Native 公式サイトの共有用画像（React のロゴ）（画像: [React Native](https://reactnative.dev/blog/2026/12/09/react-native-0.89)）
---

React Native チームは12月9日、**React Native 0.89** を公開しました。Community CLI で作る新しいアプリは、macOS で **Swift Package Manager（SwiftPM）** を既定で使い、`pod install` を実行しなくなります。公式アカウント @reactnative の告知投稿（日本時間10日4時台）は約7.5万回表示され、900件超の「いいね」を集めました。今回のリリースには134人から903件のコミットが入っています。

## 背景

iOS のネイティブ依存は長く CocoaPods で管理されてきました。SwiftPM 対応は0.87で実験的に入り、今回、新規プロジェクトの既定になりました。アニメーションの土台を共通化する Shared Animation Backend も0.85で導入されたもので、0.89で既定の有効化に進みます。古いアーキテクチャ（Legacy Architecture）の API 削除も続いています。

## 何が起きたか

- **SwiftPM が既定**: `init` は `pod install` の代わりに `react-native spm add --deintegrate` を実行します。CocoaPods も引き続き使え、新規作成時に `--skip-spm` を付ければ従来どおりです。既存アプリは自分で移行するまで CocoaPods のままです。
- **Shared Animation Backend が既定に**: Animated のネイティブドライバーで、幅・高さ、位置、flex、margin、padding、border の幅、gap といったレイアウトのプロパティを動かせます。これまでは `useNativeDriver: false` にして JS スレッドから更新する必要がありました。Text の中身もアニメーションできます。
- **Web と同じ API**: `structuredClone` と `DOMException` がグローバルで使えます。`JSON.parse(JSON.stringify(...))` のような回避策は不要になります。
- **新しいフック**: アプリの状態（active や background など）で描画を変える `useAppState()` が入りました。
- **DevTools**: Performance パネルにフレームのトラックとスクリーンショット、Network パネルに WebSocket が加わり、React DevTools 8 では `<Suspense>` の境界と表示順を見られる Suspense パネルが使えます。
- **Metro 0.88**: Watchman なしでの開発サーバーの起動が Linux と Windows で約2.5〜3倍速くなりました。
- **iPhone Duo**: `ScrollView` と `FlatList` が横方向のセーフエリアにも対応し、多くのリストで入れ子の `SafeAreaView` が不要になります。

公式ブログにある、レイアウトをネイティブドライバーで動かす例です。

```tsx
const height = useAnimatedValue(100);
Animated.timing(height, {
  toValue: 300,
  duration: 300,
  useNativeDriver: true, // now supported for layout props
}).start();
return <Animated.View style={{height}} />;
```

## なぜ重要か

（編集部の視点）Web と RN の両方を見ているチームには、`structuredClone` や React DevTools 8 の Suspense パネルのように「Web と同じ道具が同じ名前で使える」変化が地味に効きます。共有コードの分岐が減り、Suspense を使った読み込みの順序も同じ感覚で調べられます。一方で、iOS のビルド周りは大きく変わります。`RCTNativeAnimatedModule` を参照するライブラリは移行が必要で、Android の `targetSdk` も37になりました。アップグレード前に、使っているネイティブライブラリの対応状況を確かめておくのが安全です。

## 反応・論点

- 0.89の謝辞に名前が載った Gregory Moskaliuk 氏（タッチイベントや TurboModule、テキストレイアウトの高速化を担当）は、次の性能改善にもう取り組んでいると X に投稿しました。
- X では「新しく clone したときに `pod install` が失敗するのは iOS 開発で一番よくある苦痛だった」と歓迎する声の一方、既存アプリを移すならまずネイティブライブラリの SwiftPM 対応を確かめるべきだという指摘も出ています。

## 参考リンク

- [React Native: React Native 0.89 - Swift Package Manager by Default, iPhone Duo Improvements, structuredClone and Shared Animation Backend by Default](https://reactnative.dev/blog/2026/12/09/react-native-0.89)
- [GitHub: react-native v0.89.0](https://github.com/react/react-native/releases/tag/v0.89.0)
- [X: React Native（@reactnative）「React Native 0.89 is now available!」](https://x.com/reactnative/status/2130740878931378232)
- [X: Gregory Moskaliuk（@G_Moskaliuk）の投稿](https://x.com/G_Moskaliuk/status/2130752005690020296)
- [X: Astroboi（@Astrob0i91）の投稿](https://x.com/Astrob0i91/status/2131047477683835141)
- [X: Manikandan（@mapa1293）の投稿](https://x.com/mapa1293/status/2130909124099797399)

**動画:** 確認できた関連動画はありません（動画なし）。
