import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { Projects } from '../src/components/Projects';
import { ProjectModal } from '../src/components/ProjectModal';
import { makeProject, projects, sections } from './fixtures';

describe('Projects Component', () => {
  it('shows featured projects first with their problem and role, then the rest', () => {
    render(<Projects projects={[projects[2], projects[0], projects[1]]} copy={sections.projects} />);
    expect(screen.getByRole('heading', { name: 'Projects title' })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 3 }).map((el) => el.textContent)).toEqual([
      'Alpha',
      'Beta',
      '其他作品',
      'Gamma',
    ]);
    expect(screen.getByText('Alpha problem')).toBeInTheDocument();
    expect(screen.getByText('Alpha role')).toBeInTheDocument();
  });

  it('omits the "其他作品" heading when nothing is featured', () => {
    render(<Projects projects={[projects[2]]} copy={sections.projects} />);
    expect(screen.getByText('Gamma')).toBeInTheDocument();
    expect(screen.queryByText('其他作品')).not.toBeInTheDocument();
  });

  it('shows the cover with its description, or a placeholder when there is none', () => {
    render(
      <Projects
        projects={[makeProject({ featured: true, cover: '/alpha.webp', coverAlt: 'Alpha screenshot' }), projects[1]]}
        copy={sections.projects}
      />,
    );
    expect(screen.getAllByRole('img')).toHaveLength(1);
    expect(screen.getByRole('img', { name: 'Alpha screenshot' })).toHaveAttribute('src', '/alpha.webp');
  });

  it('names project links after the project and omits links that are not set', () => {
    render(<Projects projects={projects} copy={sections.projects} />);
    expect(screen.getByRole('link', { name: '查看 Alpha 原始碼' })).toHaveAttribute('href', projects[0].githubUrl);
    expect(screen.getByRole('link', { name: '開啟 Alpha Demo' })).toHaveAttribute('href', projects[0].demoUrl);
    expect(screen.queryByRole('link', { name: '開啟 Gamma Demo' })).not.toBeInTheDocument();
  });

  it('opens details modal when clicking details button and closes it', () => {
    render(<Projects projects={projects} copy={sections.projects} />);
    const detailBtns = screen.getAllByRole('button', { name: /詳細資訊/i });
    fireEvent.click(detailBtns[0]);
    
    // Modal is opened
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText('專案核心亮點 (Key Highlights)')).toBeInTheDocument();
    expect(within(dialog).getByText('使用技術')).toBeInTheDocument();
    expect(screen.getByText('Alpha highlight')).toBeInTheDocument();

    // Close modal via close button
    const closeBtn = screen.getByRole('button', { name: /關閉視窗/i });
    fireEvent.click(closeBtn);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('closes modal when backdrop is clicked', () => {
    render(<Projects projects={projects} copy={sections.projects} />);
    const detailBtns = screen.getAllByRole('button', { name: /詳細資訊/i });
    fireEvent.click(detailBtns[0]);
    
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();

    // Click backdrop (dialog itself)
    fireEvent.click(dialog);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('closes modal when Escape key is pressed', () => {
    render(<Projects projects={projects} copy={sections.projects} />);
    const detailBtns = screen.getAllByRole('button', { name: /詳細資訊/i });
    fireEvent.click(detailBtns[0]);
    
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // Press Escape key
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

});

describe('Projects filter', () => {
  // 8 個以內不顯示篩選，第 9 個開始顯示
  const eight = Array.from({ length: 8 }, (_, i) =>
    makeProject({ id: `web-${i}`, title: `Web ${i}`, category: 'Web App' }),
  );
  const nine = [...eight, makeProject({ id: 'ai', title: 'Only AI', category: 'AI / Data' })];

  it('stays hidden while there are only a few projects', () => {
    render(<Projects projects={eight} copy={sections.projects} />);
    expect(screen.queryByRole('group', { name: '專案分類篩選' })).not.toBeInTheDocument();
  });

  it('lists only categories that have projects', () => {
    render(<Projects projects={nine} copy={sections.projects} />);
    const buttons = within(screen.getByRole('group', { name: '專案分類篩選' })).getAllByRole('button');
    expect(buttons.map((el) => el.textContent)).toEqual(['全部專案 (All)', 'Web App', 'AI / Data']);
  });

  it('filters projects, reports the count and marks the active category', () => {
    render(<Projects projects={nine} copy={sections.projects} />);
    const all = screen.getByRole('button', { name: '全部專案 (All)' });
    const ai = screen.getByRole('button', { name: 'AI / Data' });
    expect(screen.getByRole('status')).toHaveTextContent('共 9 個專案');
    expect(all).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(ai);
    expect(screen.getByText('Only AI')).toBeInTheDocument();
    expect(screen.queryByText('Web 0')).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('共 1 個專案');
    expect(ai).toHaveAttribute('aria-pressed', 'true');
    expect(all).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(all);
    expect(screen.getByText('Web 0')).toBeInTheDocument();
  });
});

describe('ProjectModal accessibility', () => {
  const openFirstProject = () => {
    render(<Projects projects={projects} copy={sections.projects} />);
    const trigger = screen.getAllByRole('button', { name: /詳細資訊/i })[0];
    trigger.focus();
    fireEvent.click(trigger);
    return trigger;
  };

  it('is labelled by the project title and shows a localized status', () => {
    openFirstProject();
    const dialog = screen.getByRole('dialog', { name: projects[0].title });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(within(dialog).getByText('狀態：已完成')).toBeInTheDocument();
  });

  it('moves focus into the dialog on open and restores it to the trigger on close', () => {
    const trigger = openFirstProject();
    expect(screen.getByRole('button', { name: /關閉視窗/i })).toHaveFocus();

    fireEvent.keyDown(window, { key: 'Escape' });

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('keeps Tab focus cycling inside the dialog', () => {
    openFirstProject();
    const dialog = screen.getByRole('dialog');
    const closeBtn = screen.getByRole('button', { name: /關閉視窗/i });
    const links = within(dialog).getAllByRole('link');
    const lastLink = links[links.length - 1];

    lastLink.focus();
    fireEvent.keyDown(window, { key: 'Tab' });
    expect(closeBtn).toHaveFocus();

    fireEvent.keyDown(window, { key: 'Tab', shiftKey: true });
    expect(lastLink).toHaveFocus();
  });

  it('pulls focus back in when it has escaped the dialog', () => {
    openFirstProject();
    (document.activeElement as HTMLElement).blur();

    fireEvent.keyDown(window, { key: 'Tab' });

    expect(screen.getByRole('button', { name: /關閉視窗/i })).toHaveFocus();
  });

  it('does not steal focus when the parent re-renders with a new onClose', () => {
    const { rerender } = render(<ProjectModal project={projects[0]} onClose={() => {}} />);
    const demoLink = screen.getByRole('link', { name: /Live Demo/i });
    demoLink.focus();

    rerender(<ProjectModal project={projects[0]} onClose={() => {}} />);

    expect(demoLink).toHaveFocus();
  });

  it('locks page scroll while open and unlocks it afterwards', () => {
    openFirstProject();
    expect(document.body.style.overflow).toBe('hidden');

    fireEvent.click(screen.getByRole('button', { name: /關閉視窗/i }));

    expect(document.body.style.overflow).toBe('');
  });
});
