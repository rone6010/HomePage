import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { About } from '../src/components/About';
import { info, sections, skillCategories } from './fixtures';

describe('About Component', () => {
  const renderAbout = (categories = skillCategories) =>
    render(<About info={info} categories={categories} copy={sections.about} skillsCopy={sections.skills} />);

  it('renders headings and personal details', () => {
    renderAbout();
    expect(screen.getByText('About title')).toBeInTheDocument();
    expect(screen.getByText('Skills title')).toBeInTheDocument();
    expect(screen.getByText(`Hello! 我是 ${info.name}`)).toBeInTheDocument();
    expect(screen.getByText(info.bio)).toBeInTheDocument();
    expect(screen.getByText(info.location)).toBeInTheDocument();
  });

  it('renders all categories and their skills', () => {
    renderAbout();
    for (const cat of skillCategories) {
      expect(screen.getByText(cat.category)).toBeInTheDocument();
      for (const skill of cat.skills) {
        expect(screen.getByText(skill)).toBeInTheDocument();
      }
    }
  });

  it('renders development philosophy items', () => {
    renderAbout();
    expect(screen.getByText('開發理念')).toBeInTheDocument();
    for (const principle of info.principles) {
      expect(screen.getByText(principle)).toBeInTheDocument();
    }
  });

  it('omits the philosophy card when there are no principles', () => {
    render(
      <About info={{ ...info, principles: [] }} categories={[]} copy={sections.about} skillsCopy={sections.skills} />,
    );
    expect(screen.queryByText('開發理念')).not.toBeInTheDocument();
  });

  it('handles empty skill categories gracefully', () => {
    renderAbout([]);
    expect(screen.getByText('Skills title')).toBeInTheDocument();
  });
});
