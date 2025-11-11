# 🎨 View Transitions API デモアプリ

View Transitions APIを学ぶための初心者向けデモアプリケーションです。

## 📖 概要

このデモアプリは、[MDNのView Transitions入門ガイド](https://developer.mozilla.org/en-US/docs/Web/API/View_Transitions_API)に基づいて作成された、実践的なサンプル集です。View Transitions APIを使用することで、ネイティブアプリのような滑らかなアニメーションをウェブアプリケーションに追加できます。

## 🎯 含まれているデモ

### 1. 基本的なトランジション
- `document.startViewTransition()` の最もシンプルな使用例
- ボタンクリックで背景色とテキストがスムーズに変化
- View Transitions APIの基本的な動作を理解できます

### 2. 名前付きトランジション
- `view-transition-name` CSSプロパティを使用した例
- 特定の要素だけをアニメーション化
- アバターと名前がスムーズに変形し、他の要素はクロスフェード

### 3. カード展開
- 実際のアプリケーションでよく使われるパターン
- 小さなカードから詳細ビューへの展開アニメーション
- 動的な `view-transition-name` の設定方法を示す

### 4. リスト並び替え
- 複数要素に一意の `view-transition-name` を設定
- リストの順序変更時に要素が新しい位置へスムーズに移動
- シャッフルと元に戻す機能を実装

## 🚀 使い方

### ローカルで実行

1. このリポジトリをクローン:
```bash
git clone <repository-url>
cd css-view-transition-demo
```

2. `index.html` をブラウザで開く:
```bash
# シンプルなHTTPサーバーを起動（推奨）
python3 -m http.server 8000
# または
npx serve
```

3. ブラウザで `http://localhost:8000` を開く

### 直接開く
`index.html` を直接ブラウザにドラッグ&ドロップしても動作します。

## 🌐 ブラウザサポート

View Transitions APIは以下のブラウザでサポートされています:

- ✅ Chrome 111+ (2023年3月〜)
- ✅ Edge 111+ (2023年3月〜)
- ✅ Opera 97+ (2023年4月〜)
- ❌ Firefox (まだサポートされていません)
- ❌ Safari (まだサポートされていません)

サポートされていないブラウザでは、アニメーションなしで通常の状態変更が実行されます。

## 📚 主要な概念

### `document.startViewTransition()`

View Transitionを開始する基本的なAPI:

```javascript
document.startViewTransition(() => {
  // DOMの状態を更新
  element.textContent = '新しいテキスト';
  element.style.background = '新しい色';
});
```

### `view-transition-name`

特定の要素をアニメーション化するためのCSSプロパティ:

```css
.my-element {
  view-transition-name: my-unique-name;
}
```

### カスタマイズ

View Transitionのアニメーションをカスタマイズ:

```css
::view-transition-old(my-unique-name),
::view-transition-new(my-unique-name) {
  animation-duration: 0.5s;
  animation-timing-function: ease-in-out;
}
```

## 🔧 技術スタック

- **HTML5** - セマンティックなマークアップ
- **CSS3** - モダンなスタイリングとView Transition疑似要素
- **Vanilla JavaScript** - フレームワーク不要のシンプルな実装
- **View Transitions API** - ブラウザネイティブのアニメーションAPI

## 📖 学習リソース

- [MDN - View Transitions API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transitions_API)
- [MDN - View Transitions 初心者ガイド](https://developer.mozilla.org/en-US/blog/view-transitions-beginner-guide/)
- [Chrome Developers - Smooth transitions with View Transitions API](https://developer.chrome.com/docs/web-platform/view-transitions/)

## 💡 実践的なヒント

1. **フォールバック処理**: View Transitionsをサポートしていないブラウザでも動作するように、常にフォールバックを実装しましょう

```javascript
function withViewTransition(updateCallback) {
  if (!document.startViewTransition) {
    updateCallback();
    return;
  }
  document.startViewTransition(updateCallback);
}
```

2. **一意の名前**: `view-transition-name` は各要素で一意である必要があります

3. **パフォーマンス**: 過度なアニメーションは避け、ユーザー体験を向上させる場所でのみ使用しましょう

4. **アクセシビリティ**: `prefers-reduced-motion` メディアクエリを考慮し、アニメーションを無効化するオプションを提供しましょう

## 🤝 貢献

改善提案やバグ報告は、Issueやプルリクエストでお気軽にどうぞ！

## 📄 ライセンス

MIT License

## 🎓 次のステップ

このデモを理解したら、以下にチャレンジしてみましょう:

1. 独自のアニメーションパターンを追加
2. 実際のプロジェクトにView Transitionsを統合
3. React、Vue、Svelteなどのフレームワークと組み合わせる
4. ページ間遷移（MPA: Multi-Page Application）でView Transitionsを使用

---

作成者: Claude Code
最終更新: 2025年11月
