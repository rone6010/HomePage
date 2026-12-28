# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

純前端靜態站，部署於 GitHub Pages。文件與 UI 文案使用繁體中文。

## 指令

```bash
npx vitest run tests/Projects.test.ts   # 單一測試檔
npx vitest run -t "測試名稱"             # 依名稱篩選
make content                            # 列出內容狀態與待補項目
make new-project id=my-app              # 建立專案草稿範本
```

`npm test` 是單次執行（非 watch）。沒有設定 lint；型別錯誤會讓 `npm run build`（先跑 `tsc`）失敗。

## 架構

- **內容集中在 `src/content/`**：`site.ts`（個人資料、區塊文案、SEO）、`skills.ts`、`experiences.ts`，以及 `projects/<id>/project.ts`（一個專案一個資料夾，封面為同資料夾的 `cover.*`，由 `loadProjects.ts` 自動收集並依 `date` 排序）。型別在 `src/types/index.ts`。`src/App.tsx` 只負責把內容以 props 傳給各區塊元件；更新內容改內容檔，不要把文案寫進元件。
- **草稿**：`src/content/drafts/` 只在本機出現。`vite.config.ts` 的 `excludeDrafts` 在正式建置時把 `drafts.ts` 換成空清單，若有草稿被打包會讓建置失敗；不要從其他檔案匯入 `drafts/`。
- **內容檢查**：規則在 `src/content/check.ts`，由 `tests/content.test.ts`（`error` 會讓 CI 失敗）與 `make content` 共用。`sample: true` 表示範例資料，只提醒不擋部署。
- **測試不綁真實內容**：元件測試使用 `tests/fixtures.ts`，不要匯入 `src/content`，否則使用者更新內容會讓 CI 失敗。
- **區塊順序**：`App.tsx` 的區塊順序與 `Navbar.tsx` 的 `sectionIds` 要一致（`App.test.ts` 會檢查），`useActiveSection` 依此判斷目前區塊。
- **專案分類與篩選**：分類定義在 `src/types/index.ts` 的 `PROJECT_CATEGORIES`，新增分類只需改這裡。`Projects.tsx` 在專案超過 8 個時才顯示篩選，且只列出有專案的分類。
- **`<title>` 與社群分享標籤**：由 `vite.config.ts` 依 `siteMeta` 注入，不在 `index.html`。`site.ts` 會被 Vite 設定檔讀取，不可使用 `import.meta.glob` 或匯入圖片。
- **深淺色主題**：`src/hooks/useTheme.ts` 讀取 `localStorage['theme']`，其次系統 `prefers-color-scheme`，並在 `<html>` 上切換 `dark` class（Tailwind class 模式）。只有使用者手動切換時才寫入 `localStorage`，未選擇時跟隨系統變化。`index.html` 的 `<head>` 內有一段內嵌腳本，會在首次繪製前套用同一套判斷以避免深色模式閃白；修改判斷邏輯時兩處要一起改。
- **部署路徑**：`vite.config.ts` 設 `base: './'` 以支援 GitHub Pages 子路徑，不要改成絕對路徑。
- **CI**：push 到 `main` 時測試失敗會擋住部署。

## 文件

`docs/superpowers/` 內的 spec 與 plan 是最初的設計與實作計畫，屬歷史紀錄；細節（例如分類清單）可能已與現行程式碼不同，以程式碼為準。
