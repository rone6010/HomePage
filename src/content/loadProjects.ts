import type { Project, ProjectContent } from '../types';

/** './projects/my-app/project.ts' → 'my-app' */
function folderOf(path: string): string {
  return path.split('/').slice(-2)[0];
}

/** 把「一個專案一個資料夾」組成清單：id 取資料夾名稱、封面取同資料夾的 cover.*，新的排前面 */
export function buildProjects(
  modules: Record<string, ProjectContent>,
  covers: Record<string, string>,
): Project[] {
  const coverById = new Map(Object.entries(covers).map(([path, url]) => [folderOf(path), url]));

  return Object.entries(modules)
    .map(([path, content]) => {
      const id = folderOf(path);
      return { ...content, id, cover: coverById.get(id) };
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
}

/** 所有專案（含草稿）。網站顯示請用 content/index.ts 的 projects */
export const allProjects = buildProjects(
  import.meta.glob<ProjectContent>('./projects/*/project.ts', { eager: true, import: 'default' }),
  import.meta.glob<string>('./projects/*/cover.{webp,avif,png,jpg,jpeg,svg}', {
    eager: true,
    import: 'default',
    query: '?url',
  }),
);
