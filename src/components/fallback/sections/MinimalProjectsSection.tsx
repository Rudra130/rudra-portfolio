import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { projectsData } from '../../../data/projects';
import type { Portfolio2DThemeTokens } from '../portfolio2dTheme';

interface MinimalProjectsSectionProps {
  t: Portfolio2DThemeTokens;
}

const CATEGORIES = ['All', 'AI / ML', 'Full-Stack', 'Systems', 'Tooling'] as const;

export const MinimalProjectsSection: React.FC<MinimalProjectsSectionProps> = ({ t }) => {
  const [category, setCategory] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visibleProjects = projectsData.filter((project) =>
    category === 'All' ? true : project.category === category
  );

  return (
    <section id="projects" className={`pt-14 pb-16 border-t scroll-mt-20 ${t.line}`}>
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-6">
        <h2 className={`text-xs font-mono uppercase tracking-[0.14em] ${t.muted}`}>
          Projects
        </h2>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-mono">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setExpandedId(null);
                }}
                className={`pb-0.5 border-b transition-colors cursor-pointer ${
                  active
                    ? `${t.heading} ${t.accentBorder}`
                    : `${t.muted} border-transparent hover:opacity-80`
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className={`border-t ${t.line}`}>
        {visibleProjects.map((project) => {
          const isOpen = expandedId === project.id;

          return (
            <div key={project.id} className={`border-b transition-colors ${t.line}`}>
              <div className="py-5 flex items-start justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : project.id)}
                  aria-expanded={isOpen}
                  className="text-left flex-1 group cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <h3
                      className={`text-[15.5px] font-display font-medium leading-snug transition-colors group-hover:underline underline-offset-4 ${t.heading}`}
                    >
                      {project.title}
                    </h3>
                    <ChevronDown
                      className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${t.subtle} ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                  <p className={`text-[14px] leading-relaxed mt-1 ${t.text}`}>
                    {project.tagline}
                  </p>
                  <p className={`text-xs font-mono mt-1.5 ${t.subtle}`}>
                    {project.technologies.join(' · ')}
                  </p>
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} on GitHub`}
                    title="View source on GitHub"
                    className={`shrink-0 pt-0.5 transition-colors ${t.muted} hover:text-amber-500`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>

              {isOpen && (
                <div className="pb-5 pr-6 space-y-3">
                  <p className={`text-[14px] leading-relaxed ${t.text}`}>
                    {project.description}
                  </p>
                  <ul className={`space-y-1.5 text-[13.5px] leading-relaxed ${t.muted}`}>
                    {project.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className={`select-none shrink-0 ${t.subtle}`}>
                          –
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-5 pt-1 text-[13px] font-mono">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 underline underline-offset-4 transition-colors ${t.link}`}
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 underline underline-offset-4 transition-colors ${t.link}`}
                      >
                        <span>Frontend Repo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
