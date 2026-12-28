import type { ExperienceItem, Project, SiteMeta } from '../types';
import { experiences, personalInfo, projects, siteMeta } from '.';

// 內容檢查規則：npm test 遇到 error 會失敗（CI 因此擋下部署），npm run content 會列出全部。
// 網站本身不會匯入這個檔。

export interface Issue {
  /** error：一定要修才能上線；todo：可以上線，但建議補齊 */
  level: 'error' | 'todo';
  where: string;
  message: string;
}

const PLACEHOLDER_LINK = /^https?:\/\/(www\.)?(example\.(com|org|net)|github\.com\/example)(\/|$)/;

function isWebUrl(value: string): boolean {
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

export function checkProject(project: Project): Issue[] {
  const where = `${project.draft ? 'drafts' : 'projects'}/${project.id}`;
  const issues: Issue[] = [];
  const error = (message: string) => issues.push({ level: 'error', where, message });
  const todo = (message: string) => issues.push({ level: 'todo', where, message });

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(project.id)) error('資料夾名稱只能用小寫英數與連字號，例如 my-app');
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(project.date)) error(`date 需為 YYYY-MM，目前是「${project.date}」`);
  for (const field of ['title', 'description', 'fullDescription'] as const) {
    if (!project[field].trim()) error(`${field} 不可空白`);
  }
  if (project.tags.length === 0) error('tags 至少要有一個');
  if (project.cover && !project.coverAlt?.trim()) error('有封面圖就要填 coverAlt（給螢幕閱讀器的圖片說明）');

  for (const field of ['demoUrl', 'githubUrl'] as const) {
    const url = project[field];
    if (url === undefined) continue;
    if (!isWebUrl(url)) error(`${field} 不是有效網址：「${url}」`);
    else if (PLACEHOLDER_LINK.test(url)) todo(`${field} 還是範例連結`);
  }

  if (JSON.stringify(project).includes('TODO')) error('還有 TODO 沒填');
  if (project.sample) todo('範例資料，換成真實內容後刪掉 sample');
  if (project.featured && !project.cover) todo('精選專案沒有封面圖，放一張 cover.webp 到資料夾即可');

  // 草稿不會上線，未填完只提醒、不擋部署（型別仍由 tsc 檢查）
  return project.draft ? issues.map((issue) => ({ ...issue, level: 'todo' as const })) : issues;
}

export function checkExperience(item: ExperienceItem): Issue[] {
  const where = `experiences/${item.id}`;
  const issues: Issue[] = [];
  for (const field of ['period', 'role', 'organization', 'description'] as const) {
    if (!item[field].trim()) issues.push({ level: 'error', where, message: `${field} 不可空白` });
  }
  if (item.sample) issues.push({ level: 'todo', where, message: '範例資料，換成真實內容後刪掉 sample' });
  return issues;
}

export function checkSite(meta: SiteMeta, info: { email: string; socials: object }): Issue[] {
  const where = 'site';
  const issues: Issue[] = [];
  if (!isWebUrl(meta.url) || !meta.url.endsWith('/')) {
    issues.push({ level: 'error', where, message: 'siteMeta.url 需為完整網址並以斜線結尾' });
  }
  if (!info.email.includes('@')) issues.push({ level: 'error', where, message: 'email 格式不正確' });
  for (const [name, url] of Object.entries(info.socials)) {
    if (url && !isWebUrl(url)) issues.push({ level: 'error', where, message: `socials.${name} 不是有效網址` });
  }
  return issues;
}

/** 找出缺少 project.ts 的資料夾（例如檔名打錯），否則該專案會無聲無息地消失 */
export function checkFolders(paths: string[]): Issue[] {
  const folders = new Set(paths.map((p) => p.split('/').slice(1, 3).join('/')));
  return [...folders]
    .filter((folder) => !paths.includes(`./${folder}/project.ts`))
    .map((folder) => ({
      level: folder.startsWith('drafts/') ? 'todo' : 'error',
      where: folder,
      message: '找不到 project.ts',
    }));
}

export function checkContent(): Issue[] {
  const ids = experiences.map((e) => e.id);
  const duplicated = ids.filter((id, i) => ids.indexOf(id) !== i);

  return [
    ...checkSite(siteMeta, personalInfo),
    ...checkFolders(Object.keys(import.meta.glob(['./projects/*/*', './drafts/*/*']))),
    ...projects.flatMap(checkProject),
    ...experiences.flatMap(checkExperience),
    ...duplicated.map((id): Issue => ({ level: 'error', where: `experiences/${id}`, message: 'id 重複' })),
  ];
}

export { projects };
