import React, { useState } from 'react';
import {
  Download,
  ExternalLink,
  Mail,
  Award,
  GraduationCap,
  Briefcase,
  Eye,
  Home,
  Brain,
  CheckCircle2,
  Check,
  Code2,
  Sun,
  Moon,
  Layers,
} from 'lucide-react';
import { profileData } from '../../data/profile';
import { projectsData } from '../../data/projects';
import { worldsData } from '../../data/worlds';
import { useUniverseStore } from '../../store/useUniverseStore';
import { CosmicSpotlight, Portfolio2DTheme } from '../ui/aceternity/CosmicSpotlight';
import { StarsBackground } from '../ui/aceternity/StarsBackground';
import { CelestialIcon } from '../ui/icons/CelestialIcons';
import { PORTFOLIO_2D_THEMES } from './portfolio2dTheme';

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

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: Portfolio2DTheme = prev === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem(STORAGE_KEY_2D_THEME, next);
      } catch (err) {
        console.warn('Unable to persist 2D portfolio theme preference:', err);
      }
      return next;
    });
  };

  const t = PORTFOLIO_2D_THEMES[theme];
  const isLight = theme === 'light';

  return (
    <div
      data-2d-theme={theme}
      className={`relative min-h-screen w-full overflow-x-hidden transition-colors duration-300 font-body ${t.shell}`}
    >
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <CosmicSpotlight theme={theme} />
        <StarsBackground theme={theme} />
      </div>

      {/* Top Navigation */}
      <div className="fixed top-4 right-6 z-50 flex flex-wrap items-center justify-end gap-2.5">
        <button
          onClick={toggleTheme}
          aria-label={isLight ? 'Switch 2D portfolio to dark mode' : 'Switch 2D portfolio to light mode'}
          title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          className={`flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md border text-xs font-mono shadow-xl transition-all cursor-pointer ${t.themeBtn}`}
        >
          {isLight ? (
            <>
              <Moon className="w-4 h-4 text-indigo-600" />
              <span>Dark</span>
            </>
          ) : (
            <>
              <Sun className="w-4 h-4 text-amber-400" />
              <span>Light</span>
            </>
          )}
        </button>

        <button
          onClick={returnToLanding}
          className={`flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md border text-xs font-mono shadow-xl transition-all cursor-pointer ${t.navBtn}`}
        >
          <Home className={`w-4 h-4 ${t.accentAmber}`} />
          <span>Home</span>
        </button>

        <button
          onClick={() => {
            setFallback2D(false);
            enterUniverse();
          }}
          className={`flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md border text-xs font-mono shadow-xl transition-all cursor-pointer ${t.nav3dBtn}`}
        >
          <Eye className="w-4 h-4" />
          <span>Open 3D View</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="relative z-10 px-6 sm:px-12 py-24 max-w-5xl mx-auto">
        {/* Hero */}
        <section
          className={`mb-16 border-b pb-12 flex flex-col sm:flex-row items-center sm:items-start gap-8 ${t.heroDivider}`}
        >
          <div className="relative group shrink-0">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-300 opacity-35 blur-sm group-hover:opacity-60 transition duration-300" />
            <img
              src={profileData.avatarPath || '/assets/user-photos/profile/profile-main.webp'}
              alt={profileData.name}
              className={`relative w-32 h-40 sm:w-36 sm:h-44 rounded-2xl object-cover object-center shadow-2xl border ${t.avatarFrame}`}
            />
          </div>

          <div className="text-center sm:text-left flex-1">
            <span className={`text-xs font-mono block mb-2 ${t.eyebrow}`}>
              2D Portfolio View
            </span>
            <h1 className={`text-4xl sm:text-6xl font-display font-semibold tracking-tight mb-2 ${t.heading}`}>
              {profileData.name}
            </h1>
            <p className={`text-sm sm:text-base font-mono mb-4 ${t.subHeading}`}>
              {profileData.titles.join(' · ')}
            </p>
            <p className={`text-[15px] max-w-2xl leading-relaxed mb-6 ${t.body}`}>
              {profileData.summary}
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3.5">
              <a
                href={profileData.resumePath}
                download="Rudra_Tiwari_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-amber-500 text-slate-950 font-semibold text-sm hover:bg-amber-400 transition-colors shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>

              <a
                href={`mailto:${profileData.email}`}
                className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full glass-pill text-[13px] font-mono transition-all ${t.emailPill}`}
              >
                <Mail className={`w-4 h-4 ${t.accentAmber}`} />
                <span>{profileData.email}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="mb-16">
          <h2 className={`text-2xl sm:text-3xl font-display font-semibold tracking-tight mb-6 flex items-center gap-2.5 ${t.heading}`}>
            <Briefcase className={`w-5 h-5 ${t.accentAmber}`} />
            <span>Work Experience</span>
          </h2>
          <div className={`glass-card p-6 sm:p-7 border ${t.cardBorder}`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
              <h3 className={`text-xl font-display font-semibold ${t.heading}`}>{profileData.experience.role}</h3>
              <span className={`text-xs font-mono ${t.subHeading}`}>
                {profileData.experience.duration}
              </span>
            </div>
            <p className={`text-sm font-mono mb-5 ${t.muted}`}>
              {profileData.experience.company} · {profileData.experience.location}
            </p>
            <ul className={`space-y-3 text-sm leading-relaxed ${t.body}`}>
              {profileData.experience.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Projects */}
        <section className="mb-16">
          <h2 className={`text-2xl sm:text-3xl font-display font-semibold tracking-tight mb-6 flex items-center gap-2.5 ${t.heading}`}>
            <Code2 className="w-5 h-5 text-red-500" />
            <span>Projects</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projectsData.map((project) => (
              <div
                key={project.id}
                className={`glass-card p-6 border flex flex-col justify-between ${t.cardBorder}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-xs font-mono px-2.5 py-0.5 rounded border ${t.tagAmber}`}
                    >
                      {project.category}
                    </span>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className={t.iconLink}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  <h3 className={`text-lg font-display font-semibold mb-2 ${t.heading}`}>
                    {project.title}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-4 ${t.body}`}>
                    {project.description}
                  </p>
                </div>
                <div className={`flex flex-wrap gap-1.5 pt-3 border-t ${t.cardDivider}`}>
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`text-xs font-mono px-2.5 py-0.5 rounded border ${t.tagNeutral}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills & DSA */}
        <section className="mb-16">
          <h2 className={`text-2xl sm:text-3xl font-display font-semibold tracking-tight mb-6 flex items-center gap-2.5 ${t.heading}`}>
            <Layers className={`w-5 h-5 ${t.eyebrow}`} />
            <span>Skills & Problem Solving</span>
          </h2>
          <div className={`glass-card p-6 border mb-5 ${t.cardBorder}`}>
            <p className={`text-xs font-mono mb-3 ${t.eyebrow}`}>
              LeetCode & DSA
            </p>
            <div className="flex flex-wrap gap-10">
              <div>
                <p className={`text-3xl font-display font-semibold ${t.heading}`}>
                  {profileData.metrics.leetcodeCount}
                </p>
                <p className={`text-xs font-mono ${t.muted}`}>LeetCode solved</p>
              </div>
              <div>
                <p className={`text-3xl font-display font-semibold ${t.subHeading}`}>
                  {profileData.metrics.leetcodeRating}
                </p>
                <p className={`text-xs font-mono ${t.muted}`}>Contest rating</p>
              </div>
              <div>
                <p className={`text-3xl font-display font-semibold ${t.heading}`}>
                  {profileData.metrics.totalProblemsSolved}
                </p>
                <p className={`text-xs font-mono ${t.muted}`}>Total solved</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profileData.skills.map((grp) => (
              <div key={grp.category} className={`glass-card p-5 border ${t.cardBorder}`}>
                <h3 className={`text-xs font-mono mb-3 ${t.muted}`}>{grp.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {grp.skills.map((s) => (
                    <span
                      key={s}
                      className={`text-[13px] font-mono px-2.5 py-1 rounded-full border ${t.tagCyan}`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certifications */}
        <section className="mb-16">
          <h2 className={`text-2xl sm:text-3xl font-display font-semibold tracking-tight mb-6 flex items-center gap-2.5 ${t.heading}`}>
            <GraduationCap className={`w-5 h-5 ${t.accentAmber}`} />
            <span>Education & Certifications</span>
          </h2>
          <div className="space-y-4">
            <div className={`glass-card p-6 border ${t.cardBorder}`}>
              <h3 className={`text-lg font-display font-semibold ${t.heading}`}>
                {profileData.education.degree} in {profileData.education.major}
              </h3>
              <p className={`text-sm font-mono mb-1 ${t.subHeading}`}>
                {profileData.education.college} · {profileData.education.university}
              </p>
              <p className={`text-xs font-mono ${t.muted}`}>
                {profileData.education.location} · {profileData.education.duration} · CGPA:{' '}
                {profileData.education.cgpa}
              </p>
            </div>

            <div className={`glass-card p-6 border ${t.cardBorder}`}>
              <div className={`flex items-center gap-2 text-base font-display font-semibold mb-1 ${t.subHeading}`}>
                <Award className="w-4 h-4" />
                <span>National Means-cum-Merit Scholarship</span>
              </div>
              <p className={`text-sm ${t.body}`}>
                Awarded on academic merit at the national level.
              </p>
            </div>

            <div className="space-y-4 pt-3">
              <h3 className={`text-xs font-mono ${t.certTextAmber}`}>
                Certifications
              </h3>
              {profileData.certifications.map((cert) => (
                <div
                  key={cert.name}
                  className={`glass-card p-6 border space-y-3 transition-colors ${t.cardBorder}`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-4">
                      {cert.badgeImage ? (
                        <img
                          src={cert.badgeImage}
                          alt={cert.name}
                          className="w-14 h-14 object-contain shrink-0 rounded-full bg-white/5 p-1 border border-amber-500/30"
                        />
                      ) : (
                        <div
                          className={`w-12 h-12 rounded-full border flex items-center justify-center shrink-0 ${t.certAvatarFallback}`}
                        >
                          <CheckCircle2 className={`w-6 h-6 ${t.accentAmber}`} />
                        </div>
                      )}
                      <div>
                        <h4 className={`text-base font-display font-semibold ${t.heading}`}>
                          {cert.name}
                        </h4>
                        <p className={`text-xs font-mono ${t.subHeading}`}>
                          {cert.issuer}
                          {cert.issueDate ? ` · Issued ${cert.issueDate}` : ''}
                          {cert.validUntil ? ` · Valid until ${cert.validUntil}` : ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-mono px-3 py-1 rounded-full border ${t.verifiedBadge}`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        {cert.status}
                      </span>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono border transition-all cursor-pointer ${t.verifyLink}`}
                          title="Verify official Oracle University badge"
                        >
                          <span>Verify</span>
                          <ExternalLink className={`w-3.5 h-3.5 ${t.accentAmber}`} />
                        </a>
                      )}
                    </div>
                  </div>

                  {cert.description && (
                    <p className={`text-sm leading-relaxed ${t.body}`}>{cert.description}</p>
                  )}

                  {cert.skills && cert.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {cert.skills.map((s) => (
                        <span
                          key={s}
                          className={`text-xs font-mono px-2.5 py-0.5 rounded border ${t.tagNeutral}`}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Applied AI */}
        <section className="mb-16">
          <h2 className={`text-2xl sm:text-3xl font-display font-semibold tracking-tight mb-6 flex items-center gap-2.5 ${t.heading}`}>
            <Brain className={`w-5 h-5 ${t.accentIndigo}`} />
            <span>How I build AI features</span>
          </h2>
          <div className={`glass-card p-6 border space-y-4 ${t.cardBorder}`}>
            <div className="flex flex-wrap gap-2 mb-1">
              {[
                'LangGraph',
                'Hybrid RAG',
                'Guardrails',
                'OpenAI SDK',
                'MCP',
                'Google ADK',
                'NVIDIA NIM',
              ].map((tech) => (
                <span
                  key={tech}
                  className={`text-xs font-mono px-2.5 py-1 rounded-full border ${t.tagIndigo}`}
                >
                  {tech}
                </span>
              ))}
            </div>

            <ul className={`space-y-3 text-sm leading-relaxed ${t.body}`}>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className={`w-4 h-4 shrink-0 mt-1 ${t.accentIndigo}`} />
                <div>
                  <strong className={t.heading}>LangGraph workflows:</strong> Split schema lookup, generation, validation, and retries into separate nodes with hard retry caps and human confirmation before writes.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className={`w-4 h-4 shrink-0 mt-1 ${t.accentIndigo}`} />
                <div>
                  <strong className={t.heading}>Hybrid RAG:</strong> Combine dense embeddings with BM25 keyword search (Reciprocal Rank Fusion) and re-ranking so exact error codes and column names are not missed.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className={`w-4 h-4 shrink-0 mt-1 ${t.accentIndigo}`} />
                <div>
                  <strong className={t.heading}>Guardrails in code:</strong> Validate SQL as SELECT-only before running it, redact PII before external API calls, and validate JSON responses with Pydantic schemas.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className={`w-4 h-4 shrink-0 mt-1 ${t.accentIndigo}`} />
                <div>
                  <strong className={t.heading}>Tool calling & MCP:</strong> Expose APIs and databases behind small MCP servers and typed OpenAI SDK tool calls so model swaps stay cheap.
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* 3D Section Map */}
        <section className={`pt-8 border-t ${t.sectionDivider}`}>
          <h2 className={`text-xl font-display font-semibold mb-4 ${t.heading}`}>
            Sections in the 3D view
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {worldsData.map((w) => (
              <div key={w.id} className={`p-3.5 rounded-xl border ${t.worldCard}`}>
                <p className={`text-[13px] font-medium flex items-center gap-2 mb-0.5 ${t.heading}`}>
                  <span style={{ color: w.color }} className="shrink-0">
                    <CelestialIcon id={w.id} className="w-4 h-4" />
                  </span>
                  <span>{w.realWorldIdentity}</span>
                </p>
                <p className={`text-xs font-mono ${t.muted}`}>{w.theme}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
