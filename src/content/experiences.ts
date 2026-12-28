import type { ExperienceItem } from '../types';

/** 依此處順序由上而下顯示，新的放最前面 */
export const experiences: ExperienceItem[] = [
  {
    id: 'exp-1',
    period: '2024 - 現在',
    role: '資深前端 / AI 應用工程師',
    organization: 'Tech Innovator Inc.',
    description: '負責核心 SaaS 產品前端架構現代化升級，導入 GenAI 智慧工作流模組，將使用者操作效率提升 40%。',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'LLM Integration', 'CI/CD'],
    sample: true,
  },
  {
    id: 'exp-2',
    period: '2022 - 2024',
    role: '全端軟體工程師',
    organization: 'Digital Solutions Studio',
    description: '參與多個大型 Web 系統與微服務 API 設計開發，主導前端效能最佳化與元件庫建構。',
    skills: ['Node.js', 'React', 'PostgreSQL', 'Docker'],
    sample: true,
  },
];
