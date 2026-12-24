import React, { useState } from 'react';
import { ArrowUpRight, Sun, Moon } from 'lucide-react';
import { profileData } from '../../data/profile';
import { useUniverseStore } from '../../store/useUniverseStore';
import { getRevealOrigin, runCircularThemeTransition } from '../../utils/themeTransition';
import { PORTFOLIO_2D_THEMES, type Portfolio2DTheme } from './portfolio2dTheme';
import { MinimalExperienceSection } from './sections/MinimalExperienceSection';
import { MinimalProjectsSection } from './sections/MinimalProjectsSection';
import { MinimalSkillsSection } from './sections/MinimalSkillsSection';
import { MinimalEducationSection } from './sections/MinimalEducationSection';
import { MinimalAINotesSection } from './sections/MinimalAINotesSection';

const STORAGE_KEY_2D_THEME = 'portfolio-2d-theme';

function getInitial2DTheme(): Portfolio2DTheme {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY_2D_THEME);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (err) {
    console.warn('Unable to read 2D portfolio theme preference from storage:', err);
  }
  return 'dark';
}

export const AccessiblePortfolioView: React.FC = () => {
  const { setFallback2D, enterUniverse, returnToLanding } = useUniverseStore();
  const [theme, setTheme] = useState<Portfolio2DTheme>(getInitial2DTheme);

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const origin = getRevealOrigin(event);

    runCircularThemeTransition(origin, () => {
      setTheme((prev) => {
        const next: Portfolio2DTheme = prev === 'dark' ? 'light' : 'dark';
        try {
          window.localStorage.setItem(STORAGE_KEY_2D_THEME, next);
        } catch (err) {
          console.warn('Unable to persist 2D portfolio theme preference:', err);
        }
        return next;
      });
    });
  };

  const t = PORTFOLIO_2D_THEMES[theme];
  const isLight = theme === 'light';

  return (
    <div
      data-2d-theme={theme}
      className={`min-h-screen w-full overflow-x-hidden font-body ${t.shell}`}
    >
      {/* Minimal Sticky Top Navigation (Zero pills / boxes) */}
      <header
        className={`sticky top-0 z-40 w-full backdrop-blur-sm border-b ${t.headerBg} ${t.line}`}
      >
        <div className="max-w-[680px] mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={returnToLanding}
            className={`text-sm font-display font-medium tracking-tight transition-colors cursor-pointer whitespace-nowrap ${t.link}`}
          >
            {profileData.name}
          </button>

          <nav className="flex items-center gap-4 sm:gap-5 text-[13px] font-body">
            <a href="#experience" className={`hidden sm:inline transition-colors ${t.muted} hover:opacity-100`}>
              Experience
            </a>
            <a href="#projects" className={`hidden sm:inline transition-colors ${t.muted} hover:opacity-100`}>
              Projects
            </a>
            <a href="#skills" className={`hidden sm:inline transition-colors ${t.muted} hover:opacity-100`}>
              Skills
            </a>
            <a href="#education" className={`hidden sm:inline transition-colors ${t.muted} hover:opacity-100`}>
              Education
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLight ? 'Switch 2D portfolio to dark mode' : 'Switch 2D portfolio to light mode'}
              title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
              className={`p-1 transition-colors cursor-pointer ${t.muted} hover:opacity-100`}
            >
              {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                setFallback2D(false);
                enterUniverse();
              }}
              className={`inline-flex items-center gap-0.5 font-mono text-xs transition-colors cursor-pointer whitespace-nowrap ${t.accentText} hover:underline underline-offset-4`}
            >
              <span>3D</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </nav>
        </div>
      </header>

      {/* Single Editorial Column */}
      <main className="max-w-[680px] mx-auto px-6 pt-16 sm:pt-20 pb-16">
        {/* Intro */}
        <section className="pb-16">
          <div className="flex items-center gap-4 mb-6">
            <img
              src={profileData.avatarPath || '/assets/user-photos/profile/profile-main.webp'}
              alt={profileData.name}
              className="w-12 h-12 rounded-full object-cover shrink-0"
              style={{ objectPosition: 'center 20%' }}
            />
            <div>
              <h1 className={`text-2xl sm:text-[28px] font-display font-semibold tracking-tight leading-tight ${t.heading}`}>
                {profileData.name}
              </h1>
              <p className={`text-[13px] font-mono mt-0.5 ${t.muted}`}>
                {profileData.titles.join(' · ')}
              </p>
            </div>
          </div>

          <p className={`text-[15.5px] leading-[1.7] max-w-[62ch] ${t.text}`}>
            {profileData.summary}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-7 text-[13.5px] font-mono">
            <a
              href={profileData.resumePath}
              download="Rudra_Tiwari_Resume.pdf"
              className={`inline-flex items-center gap-1 underline underline-offset-4 transition-colors ${t.accentText}`}
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={`mailto:${profileData.email}`}
              className={`inline-flex items-center gap-1 underline underline-offset-4 transition-colors ${t.link}`}
            >
              <span>Email</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 underline underline-offset-4 transition-colors ${t.link}`}
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 underline underline-offset-4 transition-colors ${t.link}`}
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>

        <MinimalExperienceSection t={t} />
        <MinimalProjectsSection t={t} />
        <MinimalSkillsSection t={t} />
        <MinimalEducationSection t={t} />
        <MinimalAINotesSection t={t} />

        {/* Minimal Footer */}
        <footer
          className={`pt-10 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] font-mono ${t.line} ${t.muted}`}
        >
          <a
            href={`mailto:${profileData.email}`}
            className={`transition-colors ${t.link}`}
          >
            {profileData.email}
          </a>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`transition-colors ${t.link}`}
            >
              GitHub
            </a>
            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`transition-colors ${t.link}`}
            >
              LinkedIn
            </a>
            <a
              href={profileData.resumePath}
              download="Rudra_Tiwari_Resume.pdf"
              className={`transition-colors ${t.link}`}
            >
              Resume
            </a>
            <button
              type="button"
              onClick={() => {
                setFallback2D(false);
                enterUniverse();
              }}
              className={`transition-colors cursor-pointer ${t.accentText} hover:underline underline-offset-4`}
            >
              Open 3D view
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
};
