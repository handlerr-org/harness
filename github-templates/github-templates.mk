# Harness の Issue / PR テンプレートを .github/ にコピーする。
# 各プロダクトの Makefile から include して `make github-templates` で実行する。使い方は同じディレクトリの README.md を見る。
HARNESS_DIR ?= harness

.PHONY: github-templates
github-templates:
	pnpm --silent --dir $(HARNESS_DIR) github-templates:sync $(CURDIR)
