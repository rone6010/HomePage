import { allProjects } from './loadProjects';

export { siteMeta, personalInfo, sections } from './site';
export { skillCategories } from './skills';
export { experiences } from './experiences';

/** 網站上顯示的專案：草稿只在本機開發時出現 */
export const projects = allProjects.filter((p) => import.meta.env.DEV || !p.draft);
