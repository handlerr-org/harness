# 設定・ツール

## パッケージマネージャーとコマンド

- pnpm を使う。版は `package.json` の `packageManager` で固定する。
- よく使うコマンド（起動・テスト・lint など）は `Makefile` を入口にする。人も AI エージェントも CI も同じコマンドを使うため。

## TypeScript

`tsconfig.json` は `create-next-app` が作るものに、次を足す。

```jsonc
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "paths": { "@/*": ["./src/*"] },
  },
}
```

- `any` と型アサーション（`as`）は使わない。外から来る値（リクエスト、フォーム、外部 API、環境変数）は zod で検証して型を付ける。
- 型チェックは `tsc --noEmit` で行う。`next build` だけに任せない。

## `next.config.ts`

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  reactCompiler: true,
  typedRoutes: true,
};

export default nextConfig;
```

- `cacheComponents`: キャッシュを `"use cache"` で明示する（[React の書き方](react/guide.md#キャッシュ)）。
- `reactCompiler`: メモ化をコンパイラに任せる。`babel-plugin-react-compiler` を devDependencies に入れる。
- `typedRoutes`: `<Link href>` と `router.push` のパスを型で確かめる。
- next-intl を使うときは `createNextIntlPlugin()` でこの設定を包む。

## フォーマットと lint

- フォーマットは oxfmt、lint は oxlint を使う。`next build` は lint をしないので、lint は別に実行する。
- oxlint は警告も失敗にする（`--deny-warnings`）。React・Next.js・import のプラグインを有効にする。
- husky で、コミット時にコミットするファイルをフォーマットして lint と型チェックを行い、push 時にフォーマット漏れ・lint・型チェックを確かめる。CI でも同じことを確かめ、CI ではファイルを直さない。

## 環境変数

- `src/env.ts` で、環境変数を zod のスキーマで検証してから使う。`process.env` を直接読むのはこのファイルだけにする。
- ブラウザに渡す値だけに `NEXT_PUBLIC_` を付ける。秘密の値に付けない。
- 必要な変数は `.env.example` に値なしで並べる。`.env*.local` はコミットしない。

## API

API の仕様は OpenAPI（Swagger）で書き、API を呼ぶコードは Orval で生成する。仕様を正とし、画面と API の型を手で合わせないため。

- 仕様はルートの `openapi.yaml` に置く。API を変えるときは、先に仕様を直す。
- Orval の設定（`orval.config.ts`）では、次の 2 つを `src/lib/api/generated/` に生成する。
  - `client: "swr"`: SWR のフック、サーバーから呼べる関数、型
  - `client: "zod"`: リクエストとレスポンスの zod スキーマ
- 通信は `fetch` で行う（Orval の `httpClient: "fetch"`）。axios は使わない。Server Component で同じ取得が自動で 1 回にまとめられ、Next.js のキャッシュも効くため。依存も増えない。
- 実際の通信は `mutator` で `src/lib/api/fetcher.ts` に集める。ベース URL、認証のヘッダー、エラーの形をここでそろえる。`response.ok` でないときは、そろえた形のエラーを投げる。タイムアウトは `AbortSignal.timeout()` で付ける。
- 生成したコードは手で直さず、コミットする。仕様を直したら生成し直し、同じコミットに含める。CI でも生成し直して差分が出ないことを確かめる。
- 生成したコードはフォーマットと lint の対象から外す。
- API の仕様は Swagger UI などで読めるようにしておく。

## テスト

ユニットテストは Vitest、E2E は Playwright を使う。置き場所と書き方は [テスト](testing.md) に書いてある。

## フォームとクライアントでの取得

- フォームは React Hook Form と `@hookform/resolvers` の zod リゾルバーを使う。shadcn/ui の `Form` 部品と組み合わせる。
- クライアントでの取得と更新は SWR を使う。フックは Orval が生成したものを使う。

使い方は [React の書き方](react/guide.md) に書いてある。

## i18n

- 多言語にするときだけ入れる。1 言語のプロダクトでは、画面の文字列をコンポーネントに直接書いてよい。
- 入れるときは next-intl を使う。翻訳はルートの `messages/<言語>.json`、設定は `src/i18n/` に置く。

## CI

PR ごとに、フォーマット漏れ・lint・型チェック・ユニットテスト・ビルドを確かめる。E2E は時間がかかるなら、マージ前に必須にするかをプロダクトで決める。
