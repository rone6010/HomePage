import { ExternalLink, Info } from 'lucide-react';
import { Project } from '../types';
import { GithubIcon } from './icons';

interface ProjectLinksProps {
  project: Project;
  onOpenDetails: (project: Project) => void;
}

const linkClass =
  'relative z-10 inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors';

/** 外層需為 relative：「詳細資訊」以 after: 偽元素撐滿整個項目，連結則以 z-10 浮在其上 */
export function ProjectLinks({ project, onOpenDetails }: ProjectLinksProps) {
  return (
    <div className="-mx-3 flex flex-wrap items-center">
      <button
        type="button"
        onClick={() => onOpenDetails(project)}
        aria-label={`查看 ${project.title} 詳細資訊`}
        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-semibold text-cyan-700 dark:text-cyan-400 hover:underline after:absolute after:inset-0 after:content-['']"
      >
        <Info className="w-4 h-4" aria-hidden="true" />
        <span>詳細資訊</span>
      </button>
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`開啟 ${project.title} Demo`}
          className={linkClass}
        >
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
          <span>Demo</span>
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`查看 ${project.title} 原始碼`}
          className={linkClass}
        >
          <GithubIcon className="w-4 h-4" />
          <span>原始碼</span>
        </a>
      )}
    </div>
  );
}
