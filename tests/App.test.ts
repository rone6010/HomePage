import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import App from '../src/App';
import { personalInfo, sections, projects } from '../src/content';

describe('App Integration', () => {
  it('renders every section with the site content', () => {
    render(<App />);
    for (const { title } of Object.values(sections)) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    }
    // 草稿可能與其他專案同名（例如剛建立的範本），所以比對數量而非逐一取得唯一標題
    const buttons = within(screen.getByRole('region', { name: sections.projects.title })).getAllByRole('button');
    expect(buttons.map((el) => el.getAttribute('aria-label')).sort()).toEqual(
      projects.map((p) => `查看 ${p.title} 詳細資訊`).sort(),
    );
    expect(screen.getByText(personalInfo.title)).toBeInTheDocument();
    expect(screen.getByText(/All rights reserved/i)).toBeInTheDocument();
  });

  it('lists navigation links in the same order as the sections on the page', () => {
    const { container } = render(<App />);
    const targets = Array.from(
      screen.getByRole('navigation', { name: '主選單' }).querySelectorAll('a'),
      (a) => a.getAttribute('href')!,
    );
    const selector = targets.join(',');
    const inPageOrder = Array.from(container.querySelectorAll(selector), (el) => `#${el.id}`);
    expect(targets).toEqual(inPageOrder);
  });
});
