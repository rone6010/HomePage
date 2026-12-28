import { defineProject } from '../../defineProject';

export default defineProject({
  title: 'AI Prompt Studio',
  category: 'AI / Data',
  date: '2026-06',
  description: '專為 Prompt 工程師設計的視覺化除錯與批次評測工作台。',
  problem: '改一次提示詞就得在多個模型間來回貼上比對，結果好壞只能憑印象判斷。',
  role: '獨立開發：產品設計、前端與評測 API',
  fullDescription:
    'AI Prompt Studio 提供多模型（OpenAI, Claude, Gemini）即時並排比對、版本控管以及自動化品質指標評分，大幅降低提示詞迭代成本與驗估負擔。',
  highlights: [
    '支援多模型並行推論與回應時間/Token 消耗即時統計',
    '具備 Markdown 與 JSON Schema 自動驗證器',
    '支援匯出至 Python/TypeScript SDK 代碼片段',
  ],
  tags: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'OpenAI'],
  coverAlt: '示意圖：同一段提示詞在三個模型的輸出並排比對，並標出分數最高的一欄',
  demoUrl: 'https://example.com/demo',
  githubUrl: 'https://github.com/example/ai-prompt-studio',
  featured: true,
  status: 'Completed',
  sample: true,
});
