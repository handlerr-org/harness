# github-templates

各プロダクトで共通に使う Issue / PR テンプレート。

GitHub はテンプレートを各リポジトリの `.github/` からしか読まない（submodule の中や symlink の先は読まない）。そのため `templates/` の原本を、各プロダクトの `.github/` にコピーして使う。

## 使い方

各プロダクトの `Makefile` で `include harness/github-templates/github-templates.mk` して、`make github-templates` を実行する。コピーしたら差分を PR で取り込む。

- `templates/` にあるファイルだけを追加・上書きする。`.github/` のそれ以外のファイル（ワークフローなど）には触れない。
- Issue テンプレートは、`labels` に書いたラベルを自動で付ける。対象リポジトリに同じ名前のラベルを作っておく。
- `dependabot.yml` は各プロダクトがほかの依存関係の設定も書くファイルなので、ここには置かない。
- Harness を更新してテンプレートが変わったら、その PR のブランチで `make github-templates` を実行し、`.github/` の差分も同じ PR に含める。Dependabot はテンプレートをコピーしない。

## Issue と PR の紐付け

PR テンプレートは、Issue と `Refs #<Issue 番号>` で紐付ける形にしている。`Fixes` などのキーワードは、デフォルトブランチ（`develop`）へのマージで、本番で確認する前に Issue を閉じてしまうため使わない。Issue は本番で確認してから手で閉じるので、本番が関わる種別の Issue テンプレートには「本番で確認する」の項目を最初から入れている。
