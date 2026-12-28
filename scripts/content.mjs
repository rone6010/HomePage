// 列出內容狀態與待補項目：npm run content
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { createServer } from 'vite';

const MAX_COVER_KB = 500;
const contentDir = join(import.meta.dirname, '../src/content');

const server = await createServer({
  server: { middlewareMode: true, ws: false },
  appType: 'custom',
  logLevel: 'error',
  optimizeDeps: { noDiscovery: true },
});

try {
  const { projects, checkContent } = await server.ssrLoadModule('/src/content/check.ts');
  const issues = checkContent();

  for (const { id, draft } of projects) {
    const folder = `${draft ? 'drafts' : 'projects'}/${id}`;
    for (const file of readdirSync(join(contentDir, folder)).filter((f) => f.startsWith('cover.'))) {
      const kb = Math.round(statSync(join(contentDir, folder, file)).size / 1024);
      if (kb > MAX_COVER_KB) {
        issues.push({ level: 'todo', where: folder, message: `${file} 有 ${kb} KB，建議壓到 ${MAX_COVER_KB} KB 以下` });
      }
    }
  }

  console.log(`\n專案（${projects.length}）`);
  for (const p of projects) {
    const flags = [p.draft && '草稿', p.featured && '精選', p.sample && '範例', !p.cover && '無封面'].filter(Boolean);
    console.log(`  ${p.date}  ${p.id}${flags.length ? `  [${flags.join('、')}]` : ''}`);
  }

  const print = (heading, level) => {
    const matched = issues.filter((issue) => issue.level === level);
    if (matched.length === 0) return;
    console.log(`\n${heading}（${matched.length}）`);
    for (const { where, message } of matched) console.log(`  ${where}：${message}`);
  };
  print('必須修正，否則無法部署', 'error');
  print('建議補齊', 'todo');
  if (issues.length === 0) console.log('\n內容都齊全。');
  console.log('');

  process.exitCode = issues.some((issue) => issue.level === 'error') ? 1 : 0;
} finally {
  await server.close();
}
