# 個人首頁與 Side Project 展示網站(for GitHub)

<p align="center">
  <img src="docs/readme-hero.webp" alt="個人首頁預覽：同一畫面以斜線對切呈現淺色與深色主題" width="100%">
</p>

現代化、響應式且支援深/淺色主題切換的個人作品集首頁，專為託管於 **GitHub Pages** 所設計。

## 🌟 核心特色
- **內容與程式分離**：所有文案都在 `src/content/`，一個專案一個資料夾，放進去就上架。
- **作品優先**：精選專案以大版面呈現封面、解決的問題與角色，其他作品以精簡列表呈現；超過 8 個專案時自動出現分類篩選。
- **內容檢查**：`make content` 列出待補項目；內容有誤時 CI 會擋下部署。
- **深淺色主題**：自動記憶偏好並支援系統預設。
- **GitHub Actions 自動部署**：推送到 `main` 分支自動建置並發布至 GitHub Pages。

## 🚀 本機開發指南
```bash
# 安裝依賴
npm install

# 啟動本機開發伺服器 (http://localhost:5173)
npm run dev

# 執行自動化測試
npm test

# 建立生產環境建置
npm run build
```

## 📝 更新網站內容

| 想改什麼 | 改哪裡 |
|---|---|
| 新增、修改、下架專案 | `src/content/projects/<專案代號>/` |
| 姓名、自介、開發理念、Hero 徽章、社群連結 | `src/content/site.ts` 的 `personalInfo` |
| 區塊標題與導覽名稱 | `src/content/site.ts` 的 `sections` |
| 分頁標題、搜尋描述、正式網址 | `src/content/site.ts` 的 `siteMeta` |
| 社群分享預覽圖 | `public/og-image.png`（1200×630，圖上的姓名與作品不會自動更新） |
| 技能 | `src/content/skills.ts` |
| 經歷 | `src/content/experiences.ts` |

### 新增專案
```bash
make new-project id=my-app                       # 建立草稿 src/content/drafts/my-app/project.ts
# 填好 project.ts，把封面圖存成同資料夾的 cover.webp（也可用 png、jpg、avif、svg）
make dev                                         # 預覽，草稿只在本機看得到
mv src/content/drafts/my-app src/content/projects/   # 上架
make content                                     # 確認沒有遺漏
```

- **排序**：依 `date`（YYYY-MM）新到舊。
- **精選**：加上 `featured: true` 就會以大版面顯示在最前面。
- **下架**：刪掉資料夾，或移回 `src/content/drafts/`。
- **草稿**：不會打包進正式網站，但 commit 之後在公開的 repo 裡仍看得到，請勿放機密內容。草稿沒填完不會擋部署，但仍要通過型別檢查，範本裡的必填欄位請先留著 TODO，不要刪掉。
- **範例資料**：標有 `sample: true` 的項目會照常顯示，換成真實內容後刪掉這行，`make content` 就不再提醒。

## 🌐 如何啟用 GitHub Pages
1. 將本專案 Push 至 GitHub Repo。
2. 前往 GitHub Repo 的 **Settings** -> **Pages**。
3. 在 **Build and deployment** 下方的 **Source** 選擇 **GitHub Actions**。
4. 下次 push 到 `main` 分支時即會自動部署上線！
