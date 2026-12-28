import clsx from 'clsx';
import { Project } from '../types';

interface ProjectCoverProps {
  project: Project;
  className?: string;
}

/** 專案封面；沒有放封面圖時以專案名稱首字代替 */
export function ProjectCover({ project, className }: ProjectCoverProps) {
  return (
    <div
      className={clsx(
        'aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900',
        className,
      )}
    >
      {project.cover ? (
        <img
          src={project.cover}
          alt={project.coverAlt ?? ''}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-cyan-950 text-4xl font-bold text-cyan-300"
        >
          {project.title.charAt(0)}
        </div>
      )}
    </div>
  );
}
