import type { ProjectContent } from '../types';

/** 讓編輯器在 project.ts 內提供欄位提示與型別檢查 */
export function defineProject(project: ProjectContent): ProjectContent {
  return project;
}
