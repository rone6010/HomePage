import { defineProject } from '../../defineProject';

export default defineProject({
  title: 'Git Visualizer CLI',
  category: 'Tools',
  date: '2025-03',
  description: '終端機內的互動式 Git 分支與歷史拓撲圖視覺化工具。',
  fullDescription:
    '透過終端機渲染清晰的 ASCII 與 ANSI 樹狀圖，並支援直接在終端內挑選 commit 執行 rebase 與 cherry-pick。',
  highlights: ['零額外依賴的輕量終端工具', '支援自訂色彩高亮與快捷搜尋'],
  tags: ['Node.js', 'TypeScript', 'CLI', 'Open Source'],
  coverAlt: '示意圖：終端機內以彩色線條畫出的 Git 分支圖與 commit 清單',
  githubUrl: 'https://github.com/example/git-visualizer-cli',
  status: 'Completed',
  sample: true,
});
