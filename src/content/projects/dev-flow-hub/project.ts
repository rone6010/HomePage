import { defineProject } from '../../defineProject';

export default defineProject({
  title: 'DevFlow Workspace',
  category: 'Web App',
  date: '2025-11',
  description: '輕量化開發者每日進度追蹤與靈感看板工具。',
  problem: 'PR 狀態、待辦與臨時靈感散在不同工具，每天開工都要重新拼湊進度。',
  role: '獨立開發：互動設計、前端與離線同步',
  fullDescription:
    '專為獨立開發者與遠端工作團隊量身打造的看板管理應用，整合 GitHub PR 狀態、靈感記事本與番茄鐘專注計時器。',
  highlights: [
    '離線優先（Offline-first）架構，支援本機 LocalStorage 與雲端同步',
    '直覺的拖拉式看板操作與快捷鍵導航',
    '暗黑模式與高度自訂視覺主題',
  ],
  tags: ['React', 'Tailwind CSS', 'Zustand', 'Vite'],
  coverAlt: '示意圖：待辦、進行中、完成三欄看板，一張卡片正被拖到進行中',
  demoUrl: 'https://example.com/demo',
  githubUrl: 'https://github.com/example/dev-flow-hub',
  featured: true,
  status: 'Completed',
  sample: true,
});
