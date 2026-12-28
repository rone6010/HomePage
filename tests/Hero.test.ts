import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Hero } from '../src/components/Hero';
import { info as personalInfo } from './fixtures';

describe('Hero Component', () => {
  it('renders hero title and personal info', () => {
    render(<Hero info={personalInfo} />);
    expect(screen.getByText(personalInfo.name)).toBeInTheDocument();
    if (personalInfo.chineseName) {
      expect(screen.getByText(`(${personalInfo.chineseName})`)).toBeInTheDocument();
    }
    expect(screen.getByText(personalInfo.title)).toBeInTheDocument();
    expect(screen.getByText(personalInfo.tagline)).toBeInTheDocument();
    expect(screen.getByText(personalInfo.availability!)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /探索 Side Projects/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /聯絡我/i })).toBeInTheDocument();
  });

  it('renders correctly without optional chineseName and availability', () => {
    const minimalInfo = {
      name: 'Jane Doe',
      title: 'Software Developer',
      tagline: 'Building great software',
      bio: 'Bio text',
      principles: [],
      location: 'Remote',
      email: 'jane@example.com',
      socials: {}
    };

    render(<Hero info={minimalInfo} />);
    expect(screen.getByText('Jane Doe')).toBeInTheDocument();
    expect(screen.getByText('Software Developer')).toBeInTheDocument();
    expect(screen.queryByText(/\(/)).not.toBeInTheDocument();
    expect(screen.queryByText('Open to work')).not.toBeInTheDocument();
  });
});
