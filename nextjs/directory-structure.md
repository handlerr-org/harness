# ディレクトリ構成

機能ごとにまとめて置き、ルーティングと機能の中身を分ける。ある機能を直すときに見る場所が 1 か所で済むようにするため。

```txt
.
├── messages/              # 翻訳ファイル（言語ごとの JSON）
├── public/                # そのまま配信する静的ファイル
├── src/
│   ├── app/               # ルーティングだけ
│   ├── features/
│   │   └── <機能>/        # 機能の中身
│   ├── components/
│   │   └── ui/            # shadcn/ui のプリミティブ
│   ├── hooks/             # 機能をまたいで使う Client 用フック
│   ├── lib/               # フレームワークに依らない処理と外部クライアント
│   ├── i18n/              # next-intl の設定
│   ├── env.ts             # 環境変数の検証
│   └── proxy.ts           # リクエストの前処理（必要なときだけ）
└── tests/
    └── e2e/               # Playwright
```

## `src/app/`

- ルーティングのファイル（`page.tsx`・`layout.tsx`・`loading.tsx`・`error.tsx`・`route.ts` など）だけを置く。
- `page.tsx` は、パラメータを受け取って `features/` の部品を組み合わせるだけにする。データ取得や画面の中身は `features/` に書く。
- URL に出さないまとまりは Route Group（`(marketing)` など）で分ける。

## `src/features/<機能>/`

1 つの機能（`auth`・`billing`・`articles` など）に関わるものをまとめて置く。

| 置くもの                        | ファイル        |
| ------------------------------- | --------------- |
| 画面のフック                    | `use-<画面>.ts` |
| 画面の区画と部品                | `components/`   |
| データ取得（Server だけで動く） | `queries.ts`    |
| 更新（Server Actions）          | `actions.ts`    |
| 入力と出力のスキーマ（zod）     | `schema.ts`     |
| その機能だけで使う処理          | `lib/`          |

- ファイルが少ないうちは分けなくてよい。増えたら上の名前で分ける。
- サーバーだけで動くファイル（`queries.ts` など）の先頭には `import "server-only";` を書き、Client Component から読み込めないようにする。
- 機能から別の機能の中身を直接 import しない。2 つ以上の機能で使うものは `components/`・`hooks/`・`lib/` に移す。

## `src/components/` と `src/hooks/`

- `components/ui/` は shadcn/ui の CLI で追加する部品の置き場。追加したあとに手で直してよい。
- `components/` の直下には、機能をまたいで使う部品（ヘッダー、フッターなど）を置く。
- 特定の機能でしか使わないものは、ここに置かず `features/<機能>/` に置く。

## `src/lib/`

- React や Next.js に依らない処理（日付・金額のフォーマット、`cn()` など）と、DB や外部 API のクライアントを置く。
- 外部クライアントは 1 つのファイルで作り、ほかの場所では作らない。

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
