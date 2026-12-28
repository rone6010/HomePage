.DEFAULT_GOAL := help
.PHONY: help install dev test build preview clean ci content new-project

help: ## 顯示可用指令
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  %-12s %s\n", $$1, $$2}'

install: ## 重新安裝依賴（npm ci）
	npm ci
	@touch node_modules

# 尚未安裝，或 package-lock.json 比已安裝的新時，自動安裝依賴
node_modules: package-lock.json
	npm ci
	@touch node_modules

dev: node_modules ## 啟動開發伺服器 (http://localhost:5173)
	npm run dev

test: node_modules ## 執行測試
	npm test

build: node_modules ## 型別檢查並建置至 dist/
	npm run build

preview: node_modules ## 預覽建置結果
	npm run preview

content: node_modules ## 列出內容狀態與待補項目
	@npm run --silent content

new-project: ## 建立新專案範本（make new-project id=my-app）
	@npm run --silent new-project -- $(id)

ci: install test build ## 模擬 CI：安裝、測試、建置

clean: ## 刪除 dist/
	rm -rf dist
