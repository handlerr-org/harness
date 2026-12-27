# harness

各プロダクトに git submodule として入れて使う、共通の開発基盤。このファイルは harness を直すときのルールを書く。構成と各プロダクトでの使い方は `README.md` に書く。

## 作業ルール

- デフォルトブランチは `main`。作業ブランチは最新の `main` から切る。`main` へは直接 push できない。
- 変更は PR で取り込み、スカッシュマージする。
- コミットメッセージ・PR のタイトルと本文は日本語で書く。
- 作業は Issue から始め、種別ラベル（`feature` / `bug` / `improvement` / `chore`）を 1 つ付ける。PR 本文に `Fixes #<番号>` を書く。harness には本番がないので、マージで Issue を閉じてよい（各プロダクトに配る PR テンプレートは `Refs` を使う。理由は `README.md`）。
- 目的ごとにディレクトリを分ける。その目的で使うスクリプトや Makefile 断片も同じディレクトリに置き、`scripts/`・`make/` のような種類ごとのディレクトリは作らない。
- スクリプトは TypeScript で書き、`package.json` の `scripts` に `<目的>:<動作>` の名前で登録して pnpm で実行する。ビルドせず Node.js（24 以上）でそのまま実行できる書き方（型注釈を消すだけで動く構文）にする。
- 各プロダクトが harness で `pnpm install` をしなくても動くよう、スクリプトは Node.js の標準モジュールだけを使う。`typescript` などの devDependencies は型チェック（`pnpm typecheck`）のためだけに入れる。
- ハーネスは特定の AI エージェント（Claude Code、Codex、Cursor など）に依らない Markdown で書き、人が読んでも分かるようにする。ツール固有の設定や書式を前提にしない。
- このリポジトリは Public。秘密情報や、外に出せない社内情報を置かない。
- 各プロダクトは submodule の版を固定して使う。スクリプトの引数や出力を変えるときは、使っているプロダクトが壊れないようにする。
