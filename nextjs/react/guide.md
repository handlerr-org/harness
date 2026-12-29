# React の書き方

## Server Component と Client Component

- コンポーネントは Server Component を基本にする。`"use client"` は、状態・イベント・ブラウザの API を使う部品にだけ付ける。
- `"use client"` は木の末端に近い小さな部品に付ける。ページやレイアウトに付けると、その下がすべてブラウザに送られる。
- Client Component の中に Server Component を入れたいときは、`children` などの props で渡す。
- Server から Client に渡す props は、シリアライズできる値（文字列、数値、プレーンなオブジェクトなど）にする。関数やクラスのインスタンスは渡せない。

## データ取得

- データは Server Component（または `features/<機能>/queries.ts` の関数）で取得する。`useEffect` と `fetch` の組み合わせで取得しない。
- 同じリクエストの中で同じデータを何度も取得するときは、React の `cache()` で包んで 1 回にまとめる。
- 独立した取得は `Promise.all` で並べて実行し、順番に待たない。
- 取得した値は、必要な部分だけを props で Client Component に渡す。DB の行をそのまま渡さない。

## 待ち状態と失敗

- 遅い部分は `<Suspense>` で囲み、その部分だけ後から表示する。ページ全体を待たせない。
- ルート単位の待ち状態は `loading.tsx`、失敗は `error.tsx`、見つからないときは `not-found.tsx`（`notFound()` で表示）を使う。

## キャッシュ

`cacheComponents` を有効にしている前提で書く。

- データ取得は、何も書かなければリクエストごとに実行される。キャッシュしたい関数やコンポーネントにだけ `"use cache"` を付ける。
- キャッシュする期間は `cacheLife()`、消すときのための名前は `cacheTag()` で付ける。
- キャッシュしないデータ（`cookies()` や `headers()` を使うものなど）を読む部分は `<Suspense>` で囲む。囲まないとビルドでエラーになる。
- 更新したあとは、Server Action の中で `updateTag()` を呼んで関係するキャッシュを消す。

## 更新（Server Actions）

- データの更新は Server Actions（`features/<機能>/actions.ts`、先頭に `"use server"`）で行う。画面から使うだけの API Route は作らない。
- Server Action は外から直接呼べる公開の入口として扱う。毎回、最初に認証・認可と、zod での入力の検証を行う。
- 戻り値は `{ ok: true, data }` か `{ ok: false, error }` の形にそろえ、想定内の失敗は throw しない。
- フォームは `<form action={...}>` と `useActionState` で書き、送信中の表示は `useFormStatus` か `useActionState` の pending を使う。
- API Route（`route.ts`）は、Webhook や外部から呼ばれる API だけに使う。

## 状態

状態は、次の順で置き場所を選ぶ。

1. URL（パス、クエリ）: 絞り込み・ページ番号・タブなど、共有やリロードで残したいもの
2. サーバー: DB にあるデータ。取得し直せば最新になるので、クライアントに写して持たない
3. ローカルの state（`useState`・`useReducer`）: 開閉やフォームの入力中など、その部品の中で閉じるもの
4. Context: 離れた部品で共有したいときだけ

グローバルなストア（Zustand など）は、上のどれでも足りないことが分かってから入れる。

## コンポーネントの書き方

- 関数コンポーネントで書き、props の型は `type Props = { ... }` で同じファイルに書く。
- default export は Next.js が求めるファイル（`page.tsx`・`layout.tsx` など）だけにし、ほかは named export にする。
- メモ化は React Compiler に任せ、`useMemo`・`useCallback`・`memo` は手で書かない。計測して遅いと分かったときだけ使う。
- `useEffect` は外部のもの（ブラウザの API、購読など）と同期するときだけ使う。props から計算できる値は描画中に計算する。
- 画像は `next/image`、リンクは `next/link`、フォントは `next/font` を使う。
- ボタンやリンクの役割に合った要素を使い（`<div onClick>` にしない）、画像には `alt` を付ける。
