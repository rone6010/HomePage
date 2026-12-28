import { Project } from '../types';
import { ProjectCover } from './ProjectCover';
import { ProjectFacts } from './ProjectFacts';
import { ProjectLinks } from './ProjectLinks';

interface FeaturedProjectProps {
  project: Project;
  onOpenDetails: (project: Project) => void;
}

export function FeaturedProject({ project, onOpenDetails }: FeaturedProjectProps) {
  return (
    <article className="group relative grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
      <ProjectCover
        project={project}
        className="shadow-lg shadow-slate-900/5 group-hover:border-cyan-500/60 transition-colors lg:col-span-7"
      />

      <div className="space-y-4 lg:col-span-5">
        <div className="space-y-2">
          <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">{project.category}</p>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            {project.title}
          </h3>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{project.description}</p>
        </div>

        <ProjectFacts project={project} />

        <ul aria-label="使用技術" className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            >
              {tag}
            </li>
          ))}
        </ul>

        <ProjectLinks project={project} onOpenDetails={onOpenDetails} />
      </div>
    </article>
  );
}
