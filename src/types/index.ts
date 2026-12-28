export interface Socials {
  github?: string;
  linkedin?: string;
  x?: string;
  blog?: string;
}

export interface PersonalInfo {
  name: string;
  chineseName?: string;
  title: string;
  tagline: string;
  /** Hero 上方的狀態徽章；留空就不顯示 */
  availability?: string;
  bio: string;
  /** 「開發理念」清單；空陣列就不顯示 */
  principles: string[];
  location: string;
  email: string;
  socials: Socials;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

/** 專案分類。新增分類只需改這裡；陣列順序即篩選鈕的顯示順序 */
export const PROJECT_CATEGORIES = ['Web App', 'AI / Data', 'Mobile', 'Open Source', 'Tools'] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export type ProjectStatus = 'Completed' | 'In Progress' | 'Maintenance';

/** 內容檔 project.ts 要填的欄位 */
export interface ProjectContent {
  title: string;
  category: ProjectCategory;
  /** 完成或最近一次大改版的年月（YYYY-MM），決定排序：新的在前 */
  date: string;
  /** 一句話說明，顯示在列表 */
  description: string;
  /** 完整說明，顯示在詳情視窗 */
  fullDescription: string;
  /** 解決了什麼問題 */
  problem?: string;
  /** 你在專案中的角色 */
  role?: string;
  highlights: string[];
  tags: string[];
  /** 封面圖的替代文字。資料夾內有 cover.* 時必填 */
  coverAlt?: string;
  demoUrl?: string;
  githubUrl?: string;
  /** 精選：以大版面顯示在最前面 */
  featured?: boolean;
  status?: ProjectStatus;
  /** 範例資料：照常顯示，但 npm run content 會提醒你換掉 */
  sample?: boolean;
}

export interface Project extends ProjectContent {
  /** 資料夾名稱 */
  id: string;
  /** 由同資料夾的 cover.* 自動帶入 */
  cover?: string;
  /** 放在 src/content/drafts/ 的專案，只在本機看得到 */
  draft?: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  description: string;
  skills: string[];
  /** 範例資料：照常顯示，但 npm run content 會提醒你換掉 */
  sample?: boolean;
}

export type SectionId = 'projects' | 'experience' | 'about' | 'skills' | 'contact';

export interface SectionCopy {
  /** 導覽列上的名稱 */
  nav: string;
  eyebrow?: string;
  title: string;
  description?: string;
}

export interface SiteMeta {
  /** 正式網址，結尾需有斜線。社群分享預覽圖需要絕對網址 */
  url: string;
  title: string;
  description: string;
}
