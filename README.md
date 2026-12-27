# harness

Handlerr の各プロダクトで共通に使う開発基盤。各プロダクトに git submodule として入れて使う。

## 構成

ルート直下に、目的ごとのディレクトリを置く。その目的で使うスクリプトや Makefile 断片も同じディレクトリに置き、`scripts/` のような種類ごとのディレクトリは作らない。

ハーネスは特定の AI エージェント（Claude Code、Codex、Cursor など）に依らない Markdown で書き、人が読んでも分かるようにする。中身はこれから作る。

```
.
├── needs-vs-requirements/ 要求と要件の違い
├── requirements/          要件定義
├── authentication/        認証機能の作り方
├── authorization/         認可機能の作り方
├── typescript/            TypeScript
├── nextjs/                Next.js
│   ├── react/             React
│   └── tailwind/          Tailwind CSS
├── api/                   API
│   ├── hono/              Hono
│   └── prisma/            Prisma
├── infra/                 インフラ（IaC）
│   └── architecture/      アーキテクチャ
├── mobile/                モバイル
│   ├── react-native/      React Native
│   └── flutter/           Flutter
├── cicd/                  CI/CD
├── monitoring/            監視
└── github-templates/      Issue / PR テンプレート（各プロダクトの .github/ にコピーする）
```

各プロダクトの AI エージェントにどう読み込ませるか（`CLAUDE.md`・`AGENTS.md` からの参照、symlink など）は、最初のプロダクトで試して決める。

## プロダクトへの入れ方

### submodule を追加する

```sh
git submodule add git@github.com:handlerr-org/harness.git harness
git commit -m "chore: harness を submodule として追加"
```

clone するときは `git clone --recurse-submodules` を使う。clone 済みなら `git submodule update --init` を実行する。

### スクリプトを使う

スクリプトは TypeScript で書き、harness の `package.json` に `<目的>:<動作>` の名前で登録してある。Node.js 24 以上と pnpm が要る。Node.js の標準モジュールだけを使うので、harness で `pnpm install` をしなくても動く。

各プロダクトの `Makefile` からは、目的ごとの断片を `include` して使う。

```make
include harness/<目的>/<目的>.mk
```

断片を使わずに直接呼ぶこともできる。相対パスは呼び出した場所から解決する。

```sh
pnpm --dir harness <目的>:<動作> [引数]
```

### CI で取得する

```yaml
- uses: actions/checkout@v4
  with:
    submodules: true
```

harness は Public なので、トークンは要らない。スクリプトを使うジョブでは、Node.js と pnpm も用意する（`actions/setup-node`、`pnpm/action-setup`）。

### Issue / PR テンプレートを入れる

GitHub はテンプレートを各リポジトリの `.github/` からしか読まない（submodule の中や symlink の先は読まない）。そのため `github-templates/templates/` の原本を `.github/` にコピーして使う。

```make
include harness/github-templates/github-templates.mk
```

```sh
make github-templates
# 断片を使わないとき: pnpm --dir harness github-templates:sync .
```

`.github/` のうち harness が管理するファイル（`ISSUE_TEMPLATE/` の各テンプレートと `pull_request_template.md`）だけを追加・上書きする。ワークフローなど、それ以外のファイルには触れない。コピーしたら差分を PR で取り込む。

PR テンプレートは 1 番上に `Refs #<Issue 番号>` を書く形にしている。`Fixes` などのキーワードはデフォルトブランチ（`develop`）へのマージで Issue を閉じてしまうため使わない。Issue は本番で確認してから手で閉じる。そのため `feature` / `bug` / `improvement` の Issue テンプレートは、「やること」に `本番で確認する` を最初から入れている。Issue テンプレートは種別ラベル（`feature` / `bug` / `improvement` / `chore`）を自動で付けるので、対象リポジトリに同じ名前のラベルを作っておく。

### 更新する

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

`dependabot.yml` は各プロダクトがほかの依存関係の設定も書くファイルなので、テンプレートとしてはコピーしない。

手で今すぐ上げるときは次を実行し、PR で取り込む。

```sh
git submodule update --remote harness
git commit -am "chore: harness を更新"
```

harness の更新でテンプレートが変わったときは、Dependabot の PR のブランチで `make github-templates` を実行し、`.github/` の差分も同じ PR に含める（Dependabot はテンプレートをコピーしない）。
