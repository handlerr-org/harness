# Harness

複数のプロダクトで共通に使う開発基盤。使うプロダクトに git submodule として入れる。

入っているもの:

- ハーネス: 要件定義・認証・各技術の作り方などを、AI エージェントにも人にも読める Markdown で書いたもの
- 共通のスクリプトと Makefile 断片
- Issue / PR テンプレート

ルート直下のディレクトリは目的ごとに分かれている。

| 知りたいこと                                       | 見る場所                           |
| -------------------------------------------------- | ---------------------------------- |
| プロダクトへの入れ方・更新の仕方                   | この README の「プロダクトで使う」 |
| 各ディレクトリの使い方                             | そのディレクトリの `README.md`     |
| コントリビュートガイド（Harness への変更の加え方） | `CONTRIBUTING.md`                  |
| Harness を直すときに守ること                       | `AGENTS.md`                        |

## プロダクトで使う

### 1. submodule として入れる

プロダクトのリポジトリで実行し、PR で取り込む。

```sh
git submodule add git@github.com:handlerr-org/harness.git harness
git commit -m "chore: Harness を submodule として追加"
```

ほかの人は、clone するときに `git clone --recurse-submodules` を使う。clone 済みなら `git submodule update --init` を実行する。

### 2. CI で Harness も取得する

checkout に `submodules: true` を足す。Harness は Public なので、トークンは要らない。

```yaml
- uses: actions/checkout@v4
  with:
    submodules: true
```

Harness のスクリプトを使うジョブでは、Node.js と pnpm も用意する。

### 3. 更新 PR を Dependabot で受け取る

submodule は特定のコミットに固定される。Harness の `main` が進んだら Dependabot が更新 PR を出すように、プロダクトの `.github/dependabot.yml` に次を足す（すでにあれば `updates` に追加する）。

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

- Node.js と pnpm が要る。版は Harness の `package.json`（`engines`・`packageManager`）に従う。
- Harness で `pnpm install` をする必要はない。
- プロダクトの `Makefile` から、目的のディレクトリにある Makefile 断片を `include` して使う。断片を使わずに `pnpm --dir harness <スクリプト名>` で直接呼んでもよい（スクリプト名は `package.json` の `scripts`）。
