import type { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    category: '前端開發 (Frontend)',
    skills: ['React / Next.js', 'TypeScript', 'Tailwind CSS', 'Vite / Webpack', 'Vue.js'],
  },
  {
    category: '後端與資料庫 (Backend & DB)',
    skills: ['Node.js / Express', 'Python / FastAPI', 'PostgreSQL', 'Redis', 'Prisma ORM'],
  },
  {
    category: 'AI & 開發維運 (AI & DevOps)',
    skills: ['OpenAI / Claude API', 'LangChain / RAG', 'Docker', 'GitHub Actions CI/CD', 'Git / GitHub'],
  },
];
