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

## テスト

| 種類     | ツール     | 対象                                                       |
| -------- | ---------- | ---------------------------------------------------------- |
| ユニット | Vitest     | `lib/`・`schema.ts`・`actions.ts` の処理、Client Component |
| E2E      | Playwright | 主要な画面の流れ（ログイン、購入など）                     |

- async な Server Component はユニットテストせず、E2E で確かめる。
- バグを直すときは、先にそのバグを再現するテストを書く。

## i18n

- 複数の言語に対応するときは next-intl を使う。翻訳はルートの `messages/<言語>.json`、設定は `src/i18n/` に置く。
- 画面に出す文字列は、1 言語だけのうちから翻訳ファイルに置く。あとから多言語にするときに、コードを探し回らないため。

## CI

PR ごとに、フォーマット漏れ・lint・型チェック・ユニットテスト・ビルドを確かめる。E2E は時間がかかるなら、マージ前に必須にするかをプロダクトで決める。
