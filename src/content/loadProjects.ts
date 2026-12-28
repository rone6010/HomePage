import type { Project, ProjectContent } from '../types';
import { draftCovers, draftModules } from './drafts';

/** './projects/my-app/project.ts' → 'my-app' */
function folderOf(path: string): string {
  return path.split('/').slice(-2)[0];
}

/** 把「一個專案一個資料夾」組成清單：id 取資料夾名稱、封面取同資料夾的 cover.*，新的排前面 */
export function buildProjects(
  modules: Record<string, ProjectContent>,
  covers: Record<string, string>,
): Project[] {
  return Object.entries(modules)
    .map(([path, content]) => {
      const dir = path.slice(0, path.lastIndexOf('/') + 1);
      const coverPath = Object.keys(covers).find((cover) => cover.startsWith(dir));
      return {
        ...content,
        id: folderOf(path),
        cover: coverPath && covers[coverPath],
        draft: path.startsWith('./drafts/'),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
}

/** 所有專案。草稿只在本機開發與測試時存在，正式建置時不含草稿 */
export const projects = buildProjects(
  {
    ...import.meta.glob<ProjectContent>('./projects/*/project.ts', { eager: true, import: 'default' }),
    ...draftModules,
  },
  {
    ...import.meta.glob<string>('./projects/*/cover.{webp,avif,png,jpg,jpeg,svg}', {
      eager: true,
      import: 'default',
      query: '?url',
    }),
    ...draftCovers,
  },
);
