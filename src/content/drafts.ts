import type { ProjectContent } from '../types';

// 正式建置時，vite.config.ts 的 excludeDrafts 會把這個檔換成空清單，草稿的文字與圖片都不會進到 dist/。

export const draftModules = import.meta.glob<ProjectContent>('./drafts/*/project.ts', {
  eager: true,
  import: 'default',
});

export const draftCovers = import.meta.glob<string>('./drafts/*/cover.{webp,avif,png,jpg,jpeg,svg}', {
  eager: true,
  import: 'default',
  query: '?url',
});
