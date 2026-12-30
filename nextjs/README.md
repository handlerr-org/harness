# Next.js

Next.js（App Router）で作るプロダクトに共通するルール。

- 新しいプロダクトは、最初からこのルールで作る。
- 既存のプロダクトは、一度に全部を直さなくてよい。変更するファイルから、このルールに合わせていく。

## 読む順

プロダクトから読ませる方法は、ルートの [README](../README.md#プロダクトで使う) に書いてある。

1. [ディレクトリ構成](directory-structure.md): どこに何を置くか
2. [設定・ツール](config.md): TypeScript・lint・テストなどの設定
3. [React の書き方](react/guide.md): Server / Client Component、画面の分け方、フォーム、取得、状態、effect
4. [Tailwind・UI](tailwind/guide.md): スタイルとデザイントークン、UI 部品
5. [テスト](testing.md): テストの置き場所と書き方、確かめる観点

## 前提

- 使うライブラリは、その時点の安定版にする。版はプロダクトの `package.json` で管理し、ここには書かない。
- ここに書いた API が Next.js の更新で変わったときは、公式ドキュメントを優先し、Harness に PR を出して直す。
