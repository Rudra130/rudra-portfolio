import React from 'react';
import { profileData } from '../../../data/profile';
import type { Portfolio2DThemeTokens } from '../portfolio2dTheme';

interface MinimalExperienceSectionProps {
  t: Portfolio2DThemeTokens;
}

export const MinimalExperienceSection: React.FC<MinimalExperienceSectionProps> = ({ t }) => {
  const { experience } = profileData;

  return (
    <section id="experience" className={`pt-14 pb-16 border-t scroll-mt-20 ${t.line}`}>
      <h2 className={`text-xs font-mono uppercase tracking-[0.14em] mb-8 ${t.muted}`}>
        Experience
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-2 sm:gap-8">
        <p className={`text-[13px] font-mono tabular-nums pt-0.5 ${t.muted}`}>
          {experience.duration}
        </p>

        <div>
          <h3 className={`text-base font-display font-medium leading-snug ${t.heading}`}>
            {experience.role} · {experience.company}
          </h3>
          <p className={`text-[13px] font-mono mt-0.5 mb-4 ${t.subtle}`}>
            {experience.location}
          </p>

          <ul className={`space-y-2.5 text-[14.5px] leading-relaxed ${t.text}`}>
            {experience.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span aria-hidden="true" className={`select-none shrink-0 mt-[1px] ${t.subtle}`}>
                  –
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
