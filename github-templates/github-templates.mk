# harness の Issue / PR テンプレートを .github/ にコピーする。
# 各プロダクトの Makefile から include して `make github-templates` で実行する。Node.js 24 以上と pnpm が要る。
HARNESS_DIR ?= harness

.PHONY: github-templates
github-templates:
	pnpm --silent --dir $(HARNESS_DIR) github-templates:sync $(CURDIR)
