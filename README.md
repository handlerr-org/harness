# harness

Handlerr の各プロダクトで共通に使う開発基盤。各プロダクトに git submodule として入れて使う。

入っているもの:

- ハーネス: 要件定義・認証・各技術の作り方などを、AI エージェントにも人にも読める Markdown で書いたもの
- 共通のスクリプトと Makefile 断片
- Issue / PR テンプレート

ルート直下のディレクトリは目的ごとに分かれている。

| 知りたいこと                     | 見る場所                             |
| -------------------------------- | ------------------------------------ |
| プロダクトへの入れ方・更新の仕方 | この README の「プロダクトで使う」   |
| 各ディレクトリの使い方           | そのディレクトリの `README.md`       |
| harness の開発の仕方             | この README の「harness を開発する」 |
| harness を直すときに守ること     | `AGENTS.md`                          |

## プロダクトで使う

### 1. submodule として入れる

プロダクトのリポジトリで実行し、PR で取り込む。

```sh
git submodule add git@github.com:handlerr-org/harness.git harness
git commit -m "chore: harness を submodule として追加"
```

ほかの人は、clone するときに `git clone --recurse-submodules` を使う。clone 済みなら `git submodule update --init` を実行する。

### 2. CI で harness も取得する

checkout に `submodules: true` を足す。harness は Public なので、トークンは要らない。

```yaml
- uses: actions/checkout@v4
  with:
    submodules: true
```

harness のスクリプトを使うジョブでは、Node.js と pnpm も用意する。

### 3. 更新 PR を Dependabot で受け取る

submodule は特定のコミットに固定される。harness の `main` が進んだら Dependabot が更新 PR を出すように、プロダクトの `.github/dependabot.yml` に次を足す（すでにあれば `updates` に追加する）。

```yaml
version: 2
updates:
  - package-ecosystem: "gitsubmodule"
    directory: "/"
    schedule:
      interval: "daily"
```

更新 PR は CI が通るのを確かめてからマージする。更新で使い方が変わることがあるので、変わったディレクトリの `README.md` も確かめる。今すぐ手で上げたいときは `git submodule update --remote harness` を実行し、PR で取り込む。

### 4. 使いたい目的のディレクトリを読む

使い方は目的ごとのディレクトリの `README.md` に書いてある。スクリプトを使う場合の共通事項:

- Node.js と pnpm が要る。版は harness の `package.json`（`engines`・`packageManager`）に従う。
- harness で `pnpm install` をする必要はない。
- プロダクトの `Makefile` から、目的のディレクトリにある Makefile 断片を `include` して使う。断片を使わずに `pnpm --dir harness <スクリプト名>` で直接呼んでもよい（スクリプト名は `package.json` の `scripts`）。

## harness を開発する

### 準備

harness で `pnpm install` を実行する。husky のフックも有効になる。

### 変更を取り込む

1. 最新の `main` から作業ブランチを切る。
2. 変更してコミットする（フックが整形と lint を行う）。
3. PR を出す。Issue は使わないので、なぜやるのかと変更内容は PR 本文に書く（`.github/pull_request_template.md`）。
4. CI が通ったらスカッシュマージする。`main` へは直接 push できない。

### 整形・lint・型チェック

整形は oxfmt、lint は oxlint（警告も失敗にする）、型チェックは `tsc`。Markdown と TypeScript の両方が対象。スクリプトは `package.json` の `scripts` を見る。

| どこで                     | いつ                   | 何をする                                                                                                                                                     |
| -------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 手元（husky）              | コミット時             | コミットするファイルを整形してコミットに含め、lint を実行する                                                                                                |
| 手元（husky）              | push 時                | 整形されていないファイルがあるか、lint で問題があれば止める                                                                                                  |
| CI（`.github/workflows/`） | PR と `main` への push | 整形して差分が出るか、lint か型チェックで問題があれば失敗する。ファイルは直さない。Markdown 用と TypeScript 用に分かれ、対象のファイルが変わったときだけ動く |

### スクリプトの作り

各目的のスクリプトは TypeScript で書き、ビルドせずに Node.js で実行する。Node.js の標準モジュールだけを使うので、各プロダクトは harness で `pnpm install` をしなくてよい。devDependencies（`typescript` など）は、harness を開発するときの整形・lint・型チェックのためだけに入れている。
