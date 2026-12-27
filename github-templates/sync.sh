#!/usr/bin/env bash
# github-templates/templates/ にある Issue / PR テンプレートを、対象リポジトリの .github/ にコピーする。
# 使い方: sync-github-templates.sh [<対象リポジトリのパス>]
#   パスを省略すると、harness を submodule として入れているリポジトリを対象にする。
# 対象の .github/ にある、harness が管理しないファイルには触れない。bash 3.2 互換。
set -eu

HARNESS_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SOURCE="$(cd "$(dirname "$0")" && pwd)/templates"

if [ "$#" -ge 1 ]; then
  TARGET="$1"
else
  TARGET="$(git -C "$HARNESS_ROOT" rev-parse --show-superproject-working-tree)"
  if [ -z "$TARGET" ]; then
    echo "対象リポジトリのパスを指定してください: $0 <対象リポジトリのパス>" >&2
    exit 2
  fi
fi

if [ ! -d "$TARGET" ]; then
  echo "ディレクトリがありません: $TARGET" >&2
  exit 1
fi
TARGET="$(cd "$TARGET" && pwd)"
if [ "$TARGET" = "$HARNESS_ROOT" ]; then
  echo "harness 自身は対象にできません" >&2
  exit 1
fi

changed=0
while IFS= read -r file; do
  rel="${file#"$SOURCE"/}"
  dest="$TARGET/.github/$rel"
  if [ -f "$dest" ] && cmp -s "$file" "$dest"; then
    continue
  fi
  if [ -f "$dest" ]; then
    action="更新"
  else
    action="追加"
  fi
  mkdir -p "$(dirname "$dest")"
  cp "$file" "$dest"
  echo "$action: .github/$rel"
  changed=$((changed + 1))
done <<EOF_FILES
$(find "$SOURCE" -type f | LC_ALL=C sort)
EOF_FILES

if [ "$changed" -eq 0 ]; then
  echo "変更なし: .github/ のテンプレートは harness と同じです"
fi
