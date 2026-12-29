# ディレクトリ構成

機能ごとにまとめて置き、ルーティングと機能の中身を分ける。ある機能を直すときに見る場所が 1 か所で済むようにするため。

```txt
.
├── openapi.yaml           # API の仕様（OpenAPI）
├── orval.config.ts        # API クライアントの生成の設定
├── messages/              # 翻訳ファイル（多言語にするときだけ）
├── public/                # そのまま配信する静的ファイル
├── src/
│   ├── app/               # ルーティングだけ
│   ├── features/
│   │   └── <機能>/        # 機能の中身
│   ├── components/
│   │   └── ui/            # shadcn/ui のプリミティブ
│   ├── hooks/             # 機能をまたいで使う Client 用フック
│   ├── lib/
│   │   └── api/
│   │       ├── fetcher.ts # API を呼ぶ共通の処理（ベース URL、認証、エラー）
│   │       └── generated/ # Orval が生成した SWR フック・関数・型・zod スキーマ
│   ├── i18n/              # next-intl の設定（多言語にするときだけ）
│   ├── env.ts             # 環境変数の検証
│   └── proxy.ts           # リクエストの前処理（必要なときだけ）
└── tests/
    └── e2e/               # Playwright
```

## `src/app/`

- ルーティングのファイル（`page.tsx`・`layout.tsx`・`loading.tsx`・`error.tsx`・`route.ts` など）だけを置く。
- `page.tsx` は、`features/` のページのコンポーネントを default として再 export する 1 行だけにする。データ取得や画面の中身は `features/` に書く。

```tsx
// src/app/articles/[slug]/page.tsx
export { ArticlePage as default } from "@/features/articles/components/article-page";
```

```tsx
// src/features/articles/components/article-page.tsx
export async function ArticlePage({ params }: PageProps<"/articles/[slug]">) {
  const { slug } = await params;
  const article = await getArticle(slug);
  return <ArticleScreen initialArticle={article} />;
}
```

- `metadata` や `generateMetadata`・`generateStaticParams` も、同じように `features/` で書いて 1 行で再 export する（`export { generateMetadata } from "..."`）。
- URL に出さないまとまりは Route Group（`(marketing)` など）で分ける。

## `src/features/<機能>/`

1 つの機能（`auth`・`billing`・`articles` など）に関わるものをまとめて置く。

| 置くもの                  | ファイル        |
| ------------------------- | --------------- |
| 画面のフック              | `use-<画面>.ts` |
| 画面の区画と部品          | `components/`   |
| フォームのスキーマ（zod） | `schema.ts`     |
| その機能だけで使う処理    | `lib/`          |

- ファイルが少ないうちは分けなくてよい。増えたら上の名前で分ける。
- API を呼ぶ処理は `features/` に書かず、Orval が生成したものを使う（[設定・ツール](config.md#api)）。
- サーバーだけで動くファイルの先頭には `import "server-only";` を書き、Client Component から読み込めないようにする。
- 機能から別の機能の中身を直接 import しない。2 つ以上の機能で使うものは `components/`・`hooks/`・`lib/` に移す。

## `src/components/` と `src/hooks/`

- `components/ui/` は shadcn/ui の CLI で追加する部品の置き場。追加したあとに手で直してよい。
- `components/` の直下には、機能をまたいで使う部品（ヘッダー、フッターなど）を置く。
- 特定の機能でしか使わないものは、ここに置かず `features/<機能>/` に置く。

## `src/lib/`

- React や Next.js に依らない処理（日付・金額のフォーマット、`cn()` など）と、外部のクライアントを置く。
- API のクライアントは `lib/api/` に置く。`generated/` は Orval が作るので手で直さない。

画面のフック・区画・部品の分け方は [React の書き方](react/guide.md#画面の分け方) に書いてある。

## 名前の付け方

- ディレクトリとファイルは kebab-case（`user-menu.tsx`）。フックのファイルは `use-` で始め、中のフックの名前と対応させる（`use-user-menu.ts` に `useUserMenu`）。
- コンポーネントは PascalCase（`UserMenu`）、それ以外の関数と変数は camelCase。
- テストは対象のファイル名に `.test` を付けて同じ場所に置く（`use-user-menu.test.ts`）。E2E だけ `tests/e2e/` に置く。詳しくは [テスト](testing.md)。
- パスは `@/` から書き（`@/features/auth/actions`）、`../` で 2 階層以上さかのぼらない。

名前を自分で決められないファイルは、決められた名前のまま使う。

- Next.js が名前を決めているファイル（`page.tsx`・`layout.tsx`・`proxy.ts` など）
- 自動で生成されるコード
- shadcn/ui の CLI で追加した `src/components/ui/` のファイル
- フォントなど、配布元の名前のまま置く静的ファイル
