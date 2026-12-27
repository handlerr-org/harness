# harness

Handlerr の各プロダクトで共通に使う開発基盤。各プロダクトに git submodule として入れて使う。

この README は、各プロダクトへの入れ方を書く。ルート直下の各ディレクトリは目的ごとに分かれていて、使い方はそのディレクトリの `README.md` に書く。harness を直すときのルールは `CLAUDE.md` に書く。

## submodule を追加する

```sh
git submodule add git@github.com:handlerr-org/harness.git harness
git commit -m "chore: harness を submodule として追加"
```

clone するときは `git clone --recurse-submodules` を使う。clone 済みなら `git submodule update --init` を実行する。

## スクリプトを使う

Node.js と pnpm が要る。版は harness の `package.json`（`engines`・`packageManager`）に従う。harness で `pnpm install` をする必要はない。

各プロダクトの `Makefile` から、目的のディレクトリにある Makefile 断片を `include` して使う。断片を使わずに `pnpm --dir harness <スクリプト名>` で直接呼ぶこともできる。スクリプト名は harness の `package.json` の `scripts` を見る。

## CI で取得する

```yaml
- uses: actions/checkout@v4
  with:
    submodules: true
```

harness は Public なので、トークンは要らない。スクリプトを使うジョブでは、Node.js と pnpm も用意する。

## 更新する

submodule は特定のコミットに固定される。最新の harness への追従は Dependabot に任せ、harness の `main` が進んだら更新 PR を自動で受け取る。CI が通るのを確かめてからマージする。

各プロダクトの `.github/dependabot.yml` に次を足す。すでに `dependabot.yml` があれば、`updates` に項目を追加する。

```yaml
version: 2
updates:
  - package-ecosystem: "gitsubmodule"
    directory: "/"
    schedule:
      interval: "daily"
```

手で今すぐ上げるときは `git submodule update --remote harness` を実行し、PR で取り込む。

更新で各ディレクトリの使い方が変わることがある。Dependabot の PR では、更新したディレクトリの `README.md` を確かめる。
