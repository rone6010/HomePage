import { User, Layers, CheckCircle2, MapPin } from 'lucide-react';
import clsx from 'clsx';
import { PersonalInfo, SectionCopy, SkillCategory } from '../types';
import { SectionHeading } from './SectionHeading';

interface AboutProps {
  info: PersonalInfo;
  categories: SkillCategory[];
  copy: SectionCopy;
  skillsCopy: SectionCopy;
}

export function About({ info, categories, copy, skillsCopy }: AboutProps) {
  const hasPrinciples = info.principles.length > 0;

  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 border-t border-slate-200/60 dark:border-slate-800/60 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <SectionHeading
          id="about-heading"
          icon={User}
          copy={copy}
        />

        {/* Bio Card & Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Bio Description */}
          <div className={clsx('p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md shadow-sm space-y-4', hasPrinciples ? 'md:col-span-2' : 'md:col-span-3')}>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Hello! 我是 {info.name}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {info.bio}
            </p>
            <p className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
              <MapPin className="w-4 h-4 text-cyan-700 dark:text-cyan-400" aria-hidden="true" />
              <span>{info.location}</span>
            </p>
          </div>

          {/* Quick Highlights Card */}
          {hasPrinciples && (
            <div className="p-6 sm:p-8 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 backdrop-blur-md flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs font-bold text-cyan-700 dark:text-cyan-400 tracking-wider uppercase">Focus & Values</span>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mt-1">開發理念</h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {info.principles.map((principle) => (
                    <li key={principle} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-700 dark:text-cyan-400 shrink-0" />
                      <span>{principle}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Skills Section */}
        <div id="skills" className="space-y-6 scroll-mt-20">
          <h3 className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-xl">
            <Layers className="w-5 h-5 text-cyan-700 dark:text-cyan-400" />
            <span>{skillsCopy.title}</span>
          </h3>

          <dl className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {categories.map((cat) => (
              <div key={cat.category} className="grid gap-3 py-5 md:grid-cols-[16rem_1fr] md:items-center">
                <dt className="font-semibold text-slate-900 dark:text-white">{cat.category}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <li
                        key={skill}
                        className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
