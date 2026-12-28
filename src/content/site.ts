import type { PersonalInfo, SectionCopy, SectionId, SiteMeta } from '../types';

// 這個檔也會被 vite.config.ts 讀取（產生 <title> 與分享預覽），請勿在此使用 import.meta.glob 或匯入圖片。

/** 瀏覽器分頁標題、搜尋結果與社群分享預覽 */
export const siteMeta: SiteMeta = {
  url: 'https://rone6010.github.io/HomePage/',
  title: '個人首頁 & 作品集 | Portfolio',
  description: '個人首頁與作品集：Side Projects、技術專長與工作經歷。',
};

export const personalInfo: PersonalInfo = {
  name: 'Kevin Lin',
  chineseName: '志遠',
  title: 'Full-Stack & AI Engineer',
  tagline: '專注於構建直覺優雅的 Web 應用與實用的 AI 解決方案',
  availability: 'Open for Side Projects & Collaboration',
  bio: '熱愛開源文化與軟體工程，擅長以 React、TypeScript 與 Python 打造高效能、易擴充的數位產品。喜歡探索新技術並將想法轉化為實用的 Side Projects。',
  principles: ['以使用者體驗為導向', '乾淨易維護的模組化架構', '熱衷將 GenAI 融入日常應用'],
  location: 'Taipei, Taiwan',
  email: 'rone6010@gmail.com',
  socials: {
    github: 'https://github.com/rone6010',
    linkedin: 'https://linkedin.com/in/rone6010',
    x: 'https://x.com/rone6010',
  },
};

/** 各區塊的導覽名稱與標題文案 */
export const sections: Record<SectionId, SectionCopy> = {
  projects: {
    nav: '作品展示',
    eyebrow: 'Featured Portfolio',
    title: '精選 Side Projects',
    description: '點選作品可查看架構詳情與線上 Demo，未來將持續更新更多好玩的獨立作品。',
  },
  experience: {
    nav: '經歷',
    eyebrow: 'Career Path',
    title: '經歷與里程碑',
  },
  about: {
    nav: '關於我',
    eyebrow: 'About & Skills',
    title: '關於我與技術專長',
    description: '結合工程思維與產品體驗，持續探索高效能與實用的解決方案。',
  },
  skills: {
    nav: '專業技能',
    title: '核心技術棧 (Tech Stack)',
  },
  contact: {
    nav: '聯絡我',
    eyebrow: 'Get In Touch',
    title: '與我聯繫',
    description: '無論是 Side Project 合作、技術交流或任何有趣的點子，都非常歡迎隨時來信！',
  },
};
