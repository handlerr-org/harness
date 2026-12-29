# Next.js

Next.js（App Router）で作るプロダクトに共通するルール。

- 新しいプロダクトは、最初からこのルールで作る。
- 既存のプロダクトは、一度に全部を直さなくてよい。変更するファイルから、このルールに合わせていく。

## 使い方

プロダクトの `AGENTS.md`（なければ `README.md`）に次を書き、人も AI エージェントも作業前に読むようにする。

```md
Next.js の作り方は `harness/nextjs/README.md` に従う。このリポジトリ固有のルールがある場合は、このファイルに書いたほうを優先する。
```

プロダクトごとに変えたいことは、Harness を書き換えずにプロダクトの `AGENTS.md` に書く。すべてのプロダクトで変えたほうがよいことなら、Harness に PR を出す。

## 読む順

1. [ディレクトリ構成](directory-structure.md): どこに何を置くか
2. [設定・ツール](config.md): TypeScript・lint・テストなどの設定
3. [React の書き方](react/guide.md): Server / Client Component、画面の分け方、フォーム、取得、状態、effect
4. [Tailwind・UI](tailwind/guide.md): スタイルとデザイントークン、UI 部品
5. [テスト](testing.md): テストの置き場所と書き方、確かめる観点

## 前提

- 使うライブラリは、その時点の安定版にする。版はプロダクトの `package.json` で管理し、ここには書かない。
- ここに書いた API が Next.js の更新で変わったときは、公式ドキュメントを優先し、Harness に PR を出して直す。
