import { describe, it, expect } from 'vitest';
import { buildProjects } from '../src/content/loadProjects';
import { checkContent, checkExperience, checkFolders, checkProject, checkSite } from '../src/content/check';
import { experiences, info, makeProject } from './fixtures';

const errorsOf = (issues: ReturnType<typeof checkProject>) =>
  issues.filter((issue) => issue.level === 'error').map((issue) => issue.message);

describe('網站實際內容', () => {
  // 失敗時會直接列出要修的檔案與原因；完整清單可執行 npm run content
  it('沒有必須修正的問題', () => {
    const errors = checkContent()
      .filter((issue) => issue.level === 'error')
      .map((issue) => `${issue.where}：${issue.message}`);
    expect(errors).toEqual([]);
  });
});

describe('buildProjects', () => {
  it('takes the id from the folder, attaches its cover and sorts newest first', () => {
    const { id: _id, ...content } = makeProject();
    const result = buildProjects(
      {
        './projects/older/project.ts': { ...content, date: '2024-05' },
        './projects/newer/project.ts': { ...content, date: '2026-02' },
        './projects/b-same/project.ts': { ...content, date: '2025-01' },
        './projects/a-same/project.ts': { ...content, date: '2025-01' },
      },
      { './projects/older/cover.webp': '/assets/older.webp' },
    );

    expect(result.map((p) => p.id)).toEqual(['newer', 'a-same', 'b-same', 'older']);
    expect(result.map((p) => p.cover)).toEqual([undefined, undefined, undefined, '/assets/older.webp']);
  });

  it('marks projects in the drafts folder as drafts', () => {
    const content = makeProject();
    const result = buildProjects(
      { './projects/live/project.ts': content, './drafts/wip/project.ts': content },
      { './drafts/wip/cover.png': '/wip.png' },
    );
    expect(result.map(({ id, draft, cover }) => ({ id, draft, cover }))).toEqual([
      { id: 'live', draft: false, cover: undefined },
      { id: 'wip', draft: true, cover: '/wip.png' },
    ]);
  });
});

describe('checkProject', () => {
  it('accepts a complete project', () => {
    expect(checkProject(makeProject({ cover: '/c.webp', coverAlt: 'Screenshot' }))).toEqual([]);
  });

  it.each([
    ['folder name', { id: 'My App' }, '資料夾名稱'],
    ['date format', { date: '2026/01' }, 'date'],
    ['blank title', { title: ' ' }, 'title'],
    ['missing tags', { tags: [] }, 'tags'],
    ['invalid link', { demoUrl: 'www.no-protocol.com' }, 'demoUrl'],
    ['script link', { githubUrl: 'javascript:alert(1)' }, 'githubUrl'],
    ['cover without alt text', { cover: '/c.webp' }, 'coverAlt'],
    ['leftover template text', { description: 'TODO 一句話說明' }, 'TODO'],
  ])('reports %s as an error', (_name, overrides, expected) => {
    const errors = errorsOf(checkProject(makeProject(overrides)));
    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain(expected);
  });

  it('only reminds about sample data and placeholder links', () => {
    const issues = checkProject(makeProject({ sample: true, demoUrl: 'https://example.com/demo' }));
    expect(issues.map((issue) => issue.level)).toEqual(['todo', 'todo']);
  });

  it('does not block a deploy on unfinished drafts', () => {
    expect(errorsOf(checkProject(makeProject({ draft: true, title: 'TODO', tags: [] })))).toEqual([]);
  });
});

describe('other content checks', () => {
  it('finds project folders without project.ts', () => {
    const issues = checkFolders(['./projects/ok/project.ts', './projects/typo/projects.ts', './projects/typo/cover.webp']);
    expect(issues.map((issue) => issue.where)).toEqual(['projects/typo']);
    expect(errorsOf(checkFolders(['./drafts/wip/notes.md']))).toEqual([]);
  });

  it('reports blank experience fields', () => {
    expect(errorsOf(checkExperience({ ...experiences[0], period: '' }))).toEqual(['period 不可空白']);
  });

  it('requires an absolute site url ending with a slash', () => {
    const meta = { url: 'https://jane.test/', title: 'T', description: 'D' };
    expect(checkSite(meta, info)).toEqual([]);
    expect(errorsOf(checkSite({ ...meta, url: 'https://jane.test' }, info))).toHaveLength(1);
    expect(errorsOf(checkSite(meta, { ...info, socials: { github: 'jane' } }))).toHaveLength(1);
  });
});
