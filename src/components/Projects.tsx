import { useState, useMemo, useCallback } from 'react';
import { FolderGit2 } from 'lucide-react';
import clsx from 'clsx';
import { Project, ProjectCategory, PROJECT_CATEGORIES, SectionCopy } from '../types';
import { FeaturedProject } from './FeaturedProject';
import { ProjectRow } from './ProjectRow';
import { ProjectModal } from './ProjectModal';
import { SectionHeading } from './SectionHeading';

interface ProjectsProps {
  projects: Project[];
  copy: SectionCopy;
}

/** 專案超過這個數量才顯示分類篩選，數量少時一眼就能看完 */
const FILTER_THRESHOLD = 8;

export function Projects({ projects, copy }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'All'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // 只列出實際有專案的分類，避免點進去是空的
  const categories = useMemo<(ProjectCategory | 'All')[]>(
    () => ['All', ...PROJECT_CATEGORIES.filter((cat) => projects.some((p) => p.category === cat))],
    [projects],
  );

  const visibleProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);
  const featured = visibleProjects.filter((p) => p.featured);
  const others = visibleProjects.filter((p) => !p.featured);

  const handleOpenDetails = useCallback((p: Project) => setSelectedProject(p), []);
  const handleCloseDetails = useCallback(() => setSelectedProject(null), []);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-20 border-t border-slate-200/60 dark:border-slate-800/60 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeading
          id="projects-heading"
          icon={FolderGit2}
          copy={copy}
        />

        {projects.length > FILTER_THRESHOLD && (
          <div className="space-y-4">
            <div role="group" aria-label="專案分類篩選" className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    aria-pressed={isActive}
                    className={clsx(
                      'px-4 py-3 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all',
                      isActive
                        ? 'bg-cyan-700 text-white shadow-md shadow-cyan-700/20'
                        : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white',
                    )}
                  >
                    {cat === 'All' ? '全部專案 (All)' : cat}
                  </button>
                );
              })}
            </div>

            {/* 篩選結果回饋：同時作為螢幕閱讀器的即時通知區 */}
            <p role="status" className="text-center text-sm text-slate-600 dark:text-slate-400">
              共 {visibleProjects.length} 個專案
            </p>
          </div>
        )}

        {featured.length > 0 && (
          <div className="space-y-16 lg:space-y-20">
            {featured.map((project) => (
              <FeaturedProject key={project.id} project={project} onOpenDetails={handleOpenDetails} />
            ))}
          </div>
        )}

        {others.length > 0 && (
          <div className={clsx('space-y-2', featured.length > 0 && 'pt-8')}>
            {featured.length > 0 && (
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">其他作品</h3>
            )}
            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {others.map((project) => (
                <li key={project.id}>
                  <ProjectRow project={project} onOpenDetails={handleOpenDetails} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={handleCloseDetails}
      />
    </section>
  );
}
