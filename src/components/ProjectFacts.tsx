import { Project } from '../types';

/** 「解決的問題」與「我的角色」；兩者都沒填就不顯示 */
export function ProjectFacts({ project }: { project: Project }) {
  const facts = [
    { label: '解決的問題', value: project.problem },
    { label: '我的角色', value: project.role },
  ].filter((fact) => fact.value);

  if (facts.length === 0) return null;

  return (
    <dl className="space-y-3 border-l-2 border-cyan-600/40 dark:border-cyan-400/40 pl-4 text-sm leading-relaxed">
      {facts.map(({ label, value }) => (
        <div key={label}>
          <dt className="font-semibold text-slate-900 dark:text-white">{label}</dt>
          <dd className="text-slate-600 dark:text-slate-300">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
