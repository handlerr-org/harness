# Tailwind・UI

## 設定

- Tailwind の設定は CSS に書く（`src/app/globals.css`）。`tailwind.config.js` は作らない。
- 色・角丸・フォントなどのデザイントークンは CSS 変数で定義する。`:root` と `.dark` に値を書き、`@theme inline` でユーティリティ（`bg-primary` など）につなぐ。shadcn/ui が作る形と同じ。

```css
@import "tailwindcss";

@custom-variant dark (&:is(.dark *));

:root {
  --primary: oklch(0.55 0.2 260);
}

.dark {
  --primary: oklch(0.7 0.15 260);
}

@theme inline {
  --color-primary: var(--primary);
}
```

- 色を足すときは、まずトークンを足してから使う。コンポーネントに色の値を直接書かない。

## クラスの書き方

- スタイルはユーティリティクラスで書く。CSS ファイルや CSS Modules を部品ごとに作らない。
- 条件で変わるクラスや、外から渡されたクラスとの結合は `cn()`（`src/lib/utils.ts`、clsx と tailwind-merge）を使う。文字列の連結で組み立てない。
- 任意値（`w-[123px]` など）は、トークンにない値がどうしても要るときだけ使う。2 回使うならトークンにする。
- `@apply` は使わない。同じクラスの組み合わせを繰り返すなら、コンポーネントにする。
- クラス名を文字列の一部から組み立てない（`` `text-${color}-500` ``）。Tailwind が検出できず、CSS が生成されない。

## レスポンシブとダークモード

- モバイルファーストで書く。プレフィックスなしのクラスをスマートフォン向けにし、`md:`・`lg:` で広い画面に合わせる。
- ダークモードは `.dark` クラスで切り替える。色はトークンで書いていれば、部品ごとに `dark:` を書かなくてよい。

## UI 部品

- ボタン・ダイアログ・フォーム部品などのプリミティブは shadcn/ui を使う。CLI で `src/components/ui/` に追加し、プロダクトに合わせて直してよい。
- アイコンは shadcn/ui の設定に合わせて lucide-react を使う。
- 見た目のバリエーション（サイズ、種類）は `class-variance-authority` の `variants` で表す。props で分岐するクラスを手で並べない。
- 操作できる要素には、キーボードで操作できることとフォーカスが見えることを保つ。shadcn/ui の部品の `focus-visible` のスタイルを消さない。
