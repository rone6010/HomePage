// 建立新專案範本：npm run new-project -- my-app
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const id = process.argv[2] ?? '';
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
  console.error('請提供專案代號，只能用小寫英數與連字號。例如：npm run new-project -- my-app');
  process.exit(1);
}

const dir = join(import.meta.dirname, '../src/content/projects', id);
if (existsSync(dir)) {
  console.error(`專案已存在：src/content/projects/${id}`);
  process.exit(1);
}

const now = new Date();
const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

mkdirSync(dir, { recursive: true });
writeFileSync(
  join(dir, 'project.ts'),
  `import { defineProject } from '../../defineProject';

export default defineProject({
  title: 'TODO 專案名稱',
  category: 'Web App', // 可用分類見 src/types/index.ts 的 PROJECT_CATEGORIES
  date: '${date}', // 決定排序，新的在前
  description: 'TODO 一句話說明',
  problem: 'TODO 解決了什麼問題（不需要就刪掉這行）',
  role: 'TODO 你的角色（不需要就刪掉這行）',
  fullDescription: 'TODO 完整說明，顯示在詳情視窗',
  highlights: ['TODO 亮點'],
  tags: ['TODO'],
  // 把 cover.webp（也可用 png、jpg、avif、svg，建議 1600×1000）放進這個資料夾，再填圖片說明
  // coverAlt: '',
  // demoUrl: 'https://',
  // githubUrl: 'https://github.com/',
  // featured: true, // 以大版面顯示在最前面
  status: 'In Progress',
  draft: true, // 只在本機顯示；準備上線時刪掉這行
});
`,
);

console.log(`已建立 src/content/projects/${id}/project.ts（草稿）
  1. 填好內容，把封面圖存成同資料夾的 cover.webp
  2. npm run dev 預覽
  3. 刪掉 draft: true，用 npm run content 確認沒有遺漏`);
