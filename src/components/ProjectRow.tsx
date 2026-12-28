import { Project } from '../types';
import { ProjectCover } from './ProjectCover';
import { ProjectLinks } from './ProjectLinks';

interface ProjectRowProps {
  project: Project;
  onOpenDetails: (project: Project) => void;
}

export function ProjectRow({ project, onOpenDetails }: ProjectRowProps) {
  return (
    <article className="group relative flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:gap-6">
      <ProjectCover
        project={project}
        className="hidden w-40 shrink-0 !rounded-xl group-hover:border-cyan-500/60 transition-colors sm:block"
      />
      <div className="min-w-0 flex-1 space-y-1">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{project.title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{project.description}</p>
        <p className="text-xs text-slate-600 dark:text-slate-400">{project.tags.join('、')}</p>
      </div>
      <ProjectLinks project={project} onOpenDetails={onOpenDetails} />
    </article>
  );
}
