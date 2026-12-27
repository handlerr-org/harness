# harness

各プロダクトに git submodule として入れて使う、共通の開発基盤。このファイルは harness を直すときのルールを書く。各プロダクトへの入れ方はルートの `README.md`、各ディレクトリの使い方はそのディレクトリの `README.md` に書く。

## 作業ルール

- デフォルトブランチは `main`。作業ブランチは最新の `main` から切る。`main` へは直接 push できない。
- 変更は PR で取り込み、スカッシュマージする。
- コミットメッセージ・PR のタイトルと本文は日本語で書く。
- Issue は作らない。変更は PR だけで取り込み、PR 本文は `.github/pull_request_template.md` に沿って書く。
- 目的ごとにディレクトリを分ける。その目的で使うスクリプトや Makefile 断片も同じディレクトリに置き、`scripts/`・`make/` のような種類ごとのディレクトリは作らない。
- 各目的のスクリプトは TypeScript で書き、`package.json` の `scripts` に `<目的>:<動作>` の名前で登録して pnpm で実行する。ビルドせず Node.js（版は `package.json` の `engines`）でそのまま実行できる書き方（型注釈を消すだけで動く構文）にする。
- 各プロダクトが harness で `pnpm install` をしなくても動くよう、スクリプトは Node.js の標準モジュールだけを使う。`typescript` などの devDependencies は型チェック（`pnpm typecheck`）のためだけに入れる。
- ハーネスは特定の AI エージェント（Claude Code、Codex、Cursor など）に依らない Markdown で書き、人が読んでも分かるようにする。ツール固有の設定や書式を前提にしない。
- 使い方は、その目的のディレクトリの `README.md` に書く。ルートの `README.md` には各プロダクトへの入れ方だけを書き、ディレクトリの一覧は書かない。
- README には、ファイルを見れば分かること（ファイル名の一覧、版、スクリプト名、ラベル名など）を書き写さない。どのファイルを見ればよいかを書く。
- ルールはこの `AGENTS.md` に書く。`CLAUDE.md` は Claude Code に `AGENTS.md` を読ませるためだけのファイルなので、中身を書き足さない。
- 整形は oxfmt（`pnpm format`）、lint は oxlint（`pnpm lint`、警告も失敗にする）で行う。Markdown だけでなく、TypeScript のスクリプトも対象にする。CI は Markdown（`.github/workflows/markdown.yml`）と TypeScript（`.github/workflows/typescript.yml`）に分け、変更があったほうだけ動く。どちらも整形して差分が出たら失敗し、TypeScript は lint か型チェック（`pnpm typecheck`）で問題があっても失敗する。CI ではファイルを直さない。手元では husky のフックで確かめる（pre-commit でコミットするファイルを整形してコミットに含め、lint を実行する。pre-push で整形されていないファイルがあるか、lint で問題があれば止める）。フックは `pnpm install` で有効になる。
- このリポジトリは Public。秘密情報や、外に出せない社内情報を置かない。
- 各プロダクトは submodule の版を固定して使う。スクリプトの引数や出力を変えるときは、使っているプロダクトが壊れないようにする。
