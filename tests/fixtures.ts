import type { ExperienceItem, PersonalInfo, Project, SectionCopy, SectionId, SkillCategory } from '../src/types';

// 元件測試一律使用這裡的假資料，不要匯入 src/content：更新網站內容不應該讓元件測試失敗。

export const info: PersonalInfo = {
  name: 'Jane Doe',
  chineseName: '珍',
  title: 'Software Developer',
  tagline: 'Building great software',
  availability: 'Open to work',
  bio: 'Bio text',
  principles: ['Principle one', 'Principle two'],
  location: 'Remote',
  email: 'jane@example.com',
  socials: {
    github: 'https://github.com/jane',
    linkedin: 'https://linkedin.com/in/jane',
    x: 'https://x.com/jane',
  },
};

export const sections: Record<SectionId, SectionCopy> = {
  projects: { nav: 'Nav projects', eyebrow: 'Projects eyebrow', title: 'Projects title', description: 'Projects description' },
  experience: { nav: 'Nav experience', eyebrow: 'Experience eyebrow', title: 'Experience title' },
  about: { nav: 'Nav about', title: 'About title' },
  skills: { nav: 'Nav skills', title: 'Skills title' },
  contact: { nav: 'Nav contact', title: 'Contact title' },
};

export const skillCategories: SkillCategory[] = [
  { category: 'Frontend', skills: ['React', 'TypeScript'] },
  { category: 'Backend', skills: ['Node.js'] },
];

export function makeProject(overrides: Partial<Project> = {}): Project {
  return {
    id: 'alpha',
    title: 'Alpha',
    category: 'AI / Data',
    date: '2026-01',
    description: 'Alpha description',
    fullDescription: 'Alpha full description',
    highlights: ['Alpha highlight'],
    tags: ['React'],
    demoUrl: 'https://alpha.test/demo',
    githubUrl: 'https://github.com/jane/alpha',
    status: 'Completed',
    ...overrides,
  };
}

export const projects: Project[] = [
  makeProject({ featured: true, problem: 'Alpha problem', role: 'Alpha role' }),
  makeProject({ id: 'beta', title: 'Beta', category: 'Web App', description: 'Beta description', featured: true }),
  makeProject({ id: 'gamma', title: 'Gamma', category: 'Tools', description: 'Gamma description', demoUrl: undefined }),
];

export const experiences: ExperienceItem[] = [
  { id: 'e1', period: '2024 - now', role: 'Senior', organization: 'Org One', description: 'Did things', skills: ['React'] },
  { id: 'e2', period: '2022 - 2024', role: 'Junior', organization: 'Org Two', description: 'Learned things', skills: ['Docker'] },
];
