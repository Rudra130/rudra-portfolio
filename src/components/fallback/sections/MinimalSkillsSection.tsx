import React from 'react';
import { profileData } from '../../../data/profile';
import type { Portfolio2DThemeTokens } from '../portfolio2dTheme';

interface MinimalSkillsSectionProps {
  t: Portfolio2DThemeTokens;
}

export const MinimalSkillsSection: React.FC<MinimalSkillsSectionProps> = ({ t }) => {
  const { metrics, skills } = profileData;

  return (
    <section id="skills" className={`pt-14 pb-16 border-t scroll-mt-20 ${t.line}`}>
      <h2 className={`text-xs font-mono uppercase tracking-[0.14em] mb-8 ${t.muted}`}>
        Skills & Problem Solving
      </h2>

      <div className={`border-t ${t.line}`}>
        <div
          className={`py-3.5 border-b grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-8 ${t.line}`}
        >
          <span className={`text-[13px] font-mono ${t.muted}`}>Problem solving</span>
          <span className={`text-[14.5px] tabular-nums ${t.heading}`}>
            {metrics.totalProblemsSolved} solved · {metrics.leetcodeCount} LeetCode ·{' '}
            {metrics.leetcodeRating} contest rating
          </span>
        </div>

        {skills.map((group) => (
          <div
            key={group.category}
            className={`py-3.5 border-b grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-8 ${t.line}`}
          >
            <span className={`text-[13px] font-mono ${t.muted}`}>{group.category}</span>
            <span className={`text-[14.5px] leading-relaxed ${t.text}`}>
              {group.skills.join(', ')}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
