# harness の Issue / PR テンプレートを .github/ にコピーする。
# 各プロダクトの Makefile から include して `make github-templates` で実行する。
HARNESS_DIR ?= harness

.PHONY: github-templates
github-templates:
	$(HARNESS_DIR)/scripts/sync-github-templates.sh .
