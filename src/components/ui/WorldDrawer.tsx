import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Download, X } from 'lucide-react';
import { CelestialIcon } from './icons/CelestialIcons';
import { useUniverseStore } from '../../store/useUniverseStore';
import { worldsData } from '../../data/worlds';
import { profileData } from '../../data/profile';
import { projectsData } from '../../data/projects';
import { ShukraDesignContent } from './drawer-content/ShukraDesignContent';
import { RahuGenAIContent } from './drawer-content/RahuGenAIContent';

const PROJECT_CATEGORIES = ['All', 'AI / ML', 'Full-Stack', 'Systems', 'Tooling'] as const;

export const WorldDrawer: React.FC = () => {
  const { activeWorldId, closeDrawer, activeTab, setActiveTab } =
    useUniverseStore();
  const [projectCategory, setProjectCategory] = useState<string>('All');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const world =
    worldsData.find((w) => w.id === activeWorldId) || worldsData[0];

  const drawerPanelVariants = {
    hidden: { x: '100%', opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        damping: prefersReduced ? 50 : 28,
        stiffness: prefersReduced ? 300 : 270,
      },
    },
    exit: {
      x: '100%',
      opacity: 0,
      transition: {
        duration: prefersReduced ? 0.05 : 0.22,
        ease: 'easeIn' as const,
      },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReduced ? 0 : 0.04,
        delayChildren: prefersReduced ? 0 : 0.06,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReduced ? 0 : 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        damping: 26,
        stiffness: 280,
      },
    },
  };

  if (!activeWorldId) return null;

  return (
    <AnimatePresence mode="wait">
      {activeWorldId && (
        <motion.div
          key={activeWorldId}
          variants={drawerPanelVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed right-0 top-0 bottom-0 z-30 w-full lg:w-[60%] xl:w-[56%] bg-[#0a0a0a]/95 backdrop-blur-md overflow-y-auto px-6 sm:px-12 py-20 flex flex-col justify-start border-l border-[#1f1f1f]"
        >
          {/* Header */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mb-8"
          >
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#1f1f1f]">
              <button
                type="button"
                onClick={closeDrawer}
                className="group inline-flex items-center gap-2 text-[13px] font-mono text-[#9a9a9a] hover:text-[#fafafa] transition-colors cursor-pointer"
                title="Return to overview (Esc)"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                <span>Back to overview</span>
              </button>

              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close panel"
                className="p-1 text-[#9a9a9a] hover:text-[#fafafa] transition-colors cursor-pointer"
                title="Close and return to overview (Esc)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-1.5">
              <span style={{ color: world.color }} className="shrink-0">
                <CelestialIcon id={world.id} className="w-5 h-5" />
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-semibold text-[#fafafa] tracking-tight">
                {world.realWorldIdentity}
              </h2>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-xs font-mono uppercase tracking-[0.12em] mb-3"
              style={{ color: world.color }}
            >
              {world.theme}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-[15px] text-[#9a9a9a] max-w-[58ch] leading-relaxed"
            >
              {world.description}
            </motion.p>
          </motion.div>

          {/* 1. ABOUT & CONTACT (SURYA) */}
          {activeWorldId === 'surya' && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-8 max-w-[640px]"
            >
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-6 border-b border-[#1f1f1f] text-[13px] font-mono"
              >
                {['Overview', 'Biography', 'Resume', 'Contact'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`pb-2.5 border-b transition-colors -mb-[1px] cursor-pointer ${
                      activeTab === tab
                        ? 'text-[#fafafa] border-amber-400'
                        : 'text-[#8a8a8a] border-transparent hover:text-[#d4d4d4]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </motion.div>

              {activeTab === 'Overview' && (
                <motion.div variants={itemVariants} className="space-y-8">
                  <div className="flex flex-col sm:flex-row items-start gap-6">
                    <img
                      src="/assets/user-photos/profile/profile-main.webp"
                      alt={profileData.name}
                      className="w-20 h-20 rounded-full object-cover shrink-0"
                      style={{ objectPosition: 'center 20%' }}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          '/assets/user-photos/profile/profile-main.jpg';
                      }}
                    />

                    <div className="flex-1">
                      <h4 className="text-xl font-display font-semibold text-[#fafafa]">
                        {profileData.name}
                      </h4>
                      <p className="text-xs font-mono text-amber-400 mt-0.5 mb-3">
                        {profileData.titles.join(' · ')}
                      </p>
                      <p className="text-[15px] text-[#d4d4d4] leading-[1.7]">
                        {profileData.summary}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#1f1f1f]">
                    <div className="py-3 border-b border-[#1f1f1f] grid grid-cols-[120px_1fr] gap-4 text-[14px]">
                      <span className="text-xs font-mono text-[#8a8a8a]">Education</span>
                      <span className="text-[#ededed]">
                        {profileData.education.degree} CSE · {profileData.education.college}
                      </span>
                    </div>
                    <div className="py-3 border-b border-[#1f1f1f] grid grid-cols-[120px_1fr] gap-4 text-[14px]">
                      <span className="text-xs font-mono text-[#8a8a8a]">CGPA</span>
                      <span className="text-[#ededed] tabular-nums">
                        {profileData.metrics.cgpa} (Class of 2026)
                      </span>
                    </div>
                    <div className="py-3 border-b border-[#1f1f1f] grid grid-cols-[120px_1fr] gap-4 text-[14px]">
                      <span className="text-xs font-mono text-[#8a8a8a]">Experience</span>
                      <span className="text-[#ededed]">
                        {profileData.metrics.experienceMonths} · {profileData.experience.company}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 text-[13.5px] font-mono">
                    <a
                      href={profileData.resumePath}
                      download="Rudra_Tiwari_Resume.pdf"
                      className="inline-flex items-center gap-1.5 text-amber-400 underline underline-offset-4 hover:text-amber-300 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Resume</span>
                    </a>

                    <a
                      href={`mailto:${profileData.email}`}
                      className="inline-flex items-center gap-1 text-[#ededed] underline underline-offset-4 hover:text-amber-400 transition-colors"
                    >
                      <span>{profileData.email}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              )}

              {activeTab === 'Biography' && (
                <motion.div
                  variants={itemVariants}
                  className="space-y-4 text-[15px] text-[#d4d4d4] leading-[1.75]"
                >
                  <p>
                    I finished my B.Tech in Computer Science at{' '}
                    <strong className="text-[#fafafa] font-medium">
                      ABES Engineering College (AKTU)
                    </strong>{' '}
                    with an <strong className="text-[#fafafa] font-medium">8.02/10</strong> CGPA.
                  </p>
                  <p>
                    Most recently I worked as a Software Engineer at{' '}
                    <strong className="text-[#fafafa] font-medium">Salescode AI</strong> in
                    Gurugram. My day-to-day work was Java/Spring Boot backend services—shared
                    OAuth 2.0 and SSO auth adopted across 10 services, multi-device session
                    management, OpenTelemetry tracing, and a self-service Auth Configuration
                    Portal so teams could change login rules without backend PRs.
                  </p>
                  <p>
                    On the side, I have solved over{' '}
                    <strong className="text-[#fafafa] font-medium">1,200 DSA problems</strong>{' '}
                    (600+ on LeetCode,{' '}
                    <strong className="text-[#fafafa] font-medium">1812 rating</strong>),
                    received the National Means-cum-Merit Scholarship, and build practical AI
                    tools using LangGraph, Spring AI, and NVIDIA NIM.
                  </p>
                </motion.div>
              )}

              {activeTab === 'Resume' && (
                <motion.div variants={itemVariants} className="space-y-4">
                  <h4 className="text-lg font-display font-medium text-[#fafafa]">
                    Resume (PDF)
                  </h4>
                  <p className="text-[15px] text-[#9a9a9a] leading-relaxed">
                    One-page PDF covering my work at Salescode AI, projects, tech stack,
                    certifications, and education.
                  </p>
                  <a
                    href={profileData.resumePath}
                    download="Rudra_Tiwari_Resume.pdf"
                    className="inline-flex items-center gap-1.5 text-sm font-mono text-amber-400 underline underline-offset-4 hover:text-amber-300 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </a>
                </motion.div>
              )}

              {activeTab === 'Contact' && (
                <motion.div variants={itemVariants} className="space-y-4">
                  <p className="text-[15px] text-[#9a9a9a] leading-relaxed">
                    Open to software engineering roles (backend, full-stack, or applied AI).
                    Email is the fastest way to reach me.
                  </p>
                  <div className="border-t border-[#1f1f1f]">
                    <a
                      href={`mailto:${profileData.email}`}
                      className="py-3.5 border-b border-[#1f1f1f] flex items-center justify-between text-sm font-mono text-[#ededed] hover:text-amber-400 transition-colors"
                    >
                      <span>{profileData.email}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a
                      href={profileData.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3.5 border-b border-[#1f1f1f] flex items-center justify-between text-sm font-mono text-[#ededed] hover:text-amber-400 transition-colors"
                    >
                      <span>linkedin.com/in/rudratiwari1306</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a
                      href={profileData.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3.5 border-b border-[#1f1f1f] flex items-center justify-between text-sm font-mono text-[#ededed] hover:text-amber-400 transition-colors"
                    >
                      <span>github.com/Rudra130</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* 2. PROJECTS (MANGAL) */}
          {activeWorldId === 'mangal' && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6 max-w-[660px]"
            >
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-mono"
              >
                {PROJECT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setProjectCategory(cat);
                      setExpandedProjectId(null);
                    }}
                    className={`pb-0.5 border-b transition-colors cursor-pointer ${
                      projectCategory === cat
                        ? 'text-[#fafafa] border-amber-400'
                        : 'text-[#8a8a8a] border-transparent hover:text-[#d4d4d4]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </motion.div>

              <motion.div variants={itemVariants} className="border-t border-[#1f1f1f]">
                {projectsData
                  .filter((p) =>
                    projectCategory === 'All' ? true : p.category === projectCategory
                  )
                  .map((project) => {
                    const isOpen = expandedProjectId === project.id;
                    return (
                      <div key={project.id} className="border-b border-[#1f1f1f]">
                        <div className="py-4 flex items-start justify-between gap-4">
                          <button
                            type="button"
                            onClick={() => setExpandedProjectId(isOpen ? null : project.id)}
                            aria-expanded={isOpen}
                            className="text-left flex-1 group cursor-pointer"
                          >
                            <h4 className="text-[15.5px] font-display font-medium text-[#fafafa] group-hover:underline underline-offset-4">
                              {project.title}
                            </h4>
                            <p className="text-[14px] text-[#d4d4d4] leading-relaxed mt-1">
                              {project.tagline}
                            </p>
                            <p className="text-xs font-mono text-[#737373] mt-1.5">
                              {project.technologies.join(' · ')}
                            </p>
                          </button>

                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.title} on GitHub`}
                              className="text-[#8a8a8a] hover:text-amber-400 transition-colors shrink-0 pt-0.5"
                            >
                              <ArrowUpRight className="w-4 h-4" />
                            </a>
                          )}
                        </div>

                        {isOpen && (
                          <div className="pb-4 pr-6 space-y-2.5 text-[14px] text-[#9a9a9a] leading-relaxed">
                            <p className="text-[#d4d4d4]">{project.description}</p>
                            <ul className="space-y-1.5">
                              {project.keyFeatures.map((feat, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                  <span aria-hidden="true" className="text-[#737373] shrink-0">
                                    –
                                  </span>
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    );
                  })}
              </motion.div>

              <motion.div variants={itemVariants} className="pt-1 text-[13px] font-mono">
                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-amber-400 underline underline-offset-4 hover:text-amber-300 transition-colors"
                >
                  <span>More on github.com/Rudra130</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            </motion.div>
          )}

          {/* 3. SKILLS & DSA (BUDH) */}
          {activeWorldId === 'budh' && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="max-w-[640px] border-t border-[#1f1f1f]"
            >
              <motion.div
                variants={itemVariants}
                className="py-4 border-b border-[#1f1f1f] grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-6"
              >
                <span className="text-xs font-mono text-[#8a8a8a] pt-0.5">
                  Problem solving
                </span>
                <span className="text-[15px] text-[#fafafa] tabular-nums">
                  {profileData.metrics.totalProblemsSolved} solved ·{' '}
                  {profileData.metrics.leetcodeCount} LeetCode ·{' '}
                  {profileData.metrics.leetcodeRating} contest rating
                </span>
              </motion.div>

              {profileData.skills.map((group) => (
                <motion.div
                  key={group.category}
                  variants={itemVariants}
                  className="py-3.5 border-b border-[#1f1f1f] grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-6"
                >
                  <span className="text-xs font-mono text-[#8a8a8a] pt-0.5">
                    {group.category}
                  </span>
                  <span className="text-[14.5px] text-[#d4d4d4] leading-relaxed">
                    {group.skills.join(', ')}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* 4. EDUCATION & CERTS (GURU) */}
          {activeWorldId === 'guru' && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="max-w-[640px] border-t border-[#1f1f1f]"
            >
              <motion.div
                variants={itemVariants}
                className="py-4 border-b border-[#1f1f1f] grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-6"
              >
                <span className="text-xs font-mono text-[#8a8a8a] tabular-nums pt-0.5">
                  {profileData.education.duration}
                </span>
                <div>
                  <h4 className="text-[15.5px] font-display font-medium text-[#fafafa]">
                    {profileData.education.degree} in {profileData.education.major}
                  </h4>
                  <p className="text-[14px] text-[#d4d4d4] mt-0.5">
                    {profileData.education.college} · {profileData.education.university}
                  </p>
                  <p className="text-xs font-mono text-[#737373] mt-1">
                    {profileData.education.location} · CGPA {profileData.education.cgpa}
                  </p>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="py-4 border-b border-[#1f1f1f] grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-6"
              >
                <span className="text-xs font-mono text-[#8a8a8a] pt-0.5">Scholarship</span>
                <div>
                  <h4 className="text-[15.5px] font-display font-medium text-[#fafafa]">
                    National Means-cum-Merit Scholarship
                  </h4>
                  <p className="text-[14px] text-[#d4d4d4] mt-0.5">
                    Awarded on academic merit at the national level.
                  </p>
                </div>
              </motion.div>

              {profileData.certifications.map((cert) => (
                <motion.div
                  key={cert.name}
                  variants={itemVariants}
                  className="py-4 border-b border-[#1f1f1f] grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-6"
                >
                  <span className="text-xs font-mono text-[#8a8a8a] tabular-nums pt-0.5">
                    {cert.issueDate || cert.status}
                    {cert.validUntil ? ` – ${cert.validUntil}` : ''}
                  </span>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h5 className="text-[15px] font-display font-medium text-[#fafafa] leading-snug">
                        {cert.name}
                      </h5>
                      <p className="text-xs font-mono text-[#737373] mt-0.5">
                        {cert.issuer} · {cert.status}
                      </p>
                      {cert.description && (
                        <p className="text-[14px] text-[#d4d4d4] leading-relaxed mt-1.5">
                          {cert.description}
                        </p>
                      )}
                    </div>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 inline-flex items-center gap-1 text-xs font-mono text-amber-400 underline underline-offset-4 hover:text-amber-300 transition-colors pt-0.5"
                      >
                        <span>Verify</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* 5. WORK EXPERIENCE (SHANI) */}
          {activeWorldId === 'shani' && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="max-w-[640px] border-t border-[#1f1f1f] pt-6"
            >
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-2 sm:gap-6"
              >
                <span className="text-xs font-mono text-[#8a8a8a] tabular-nums pt-0.5">
                  {profileData.experience.duration}
                </span>
                <div>
                  <h4 className="text-base font-display font-medium text-[#fafafa]">
                    {profileData.experience.role} · {profileData.experience.company}
                  </h4>
                  <p className="text-xs font-mono text-[#737373] mt-0.5 mb-4">
                    {profileData.experience.location}
                  </p>
                  <ul className="space-y-3 text-[14.5px] text-[#d4d4d4] leading-relaxed">
                    {profileData.experience.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span aria-hidden="true" className="text-[#737373] shrink-0">
                          –
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* 6. APPLIED AI & AGENTS (RAHU) */}
          {activeWorldId === 'rahu' && (
            <RahuGenAIContent
              containerVariants={containerVariants}
              itemVariants={itemVariants}
            />
          )}

          {/* 7. UI & FRONTEND (SHUKRA) */}
          {activeWorldId === 'shukra' && (
            <ShukraDesignContent
              containerVariants={containerVariants}
              itemVariants={itemVariants}
            />
          )}

          {/* 8. NOTES & MINDSET (KETU) */}
          {activeWorldId === 'ketu' && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="max-w-[640px] border-t border-[#1f1f1f]"
            >
              {[
                {
                  title: 'Read the trace before guessing',
                  body: 'Adding OpenTelemetry logs and spans saved far more hours than debating theories in chat.',
                },
                {
                  title: 'Make the common change self-service',
                  body: 'Shipping the Auth Config Portal turned repeated backend tickets into quick UI updates for 10 teams.',
                },
                {
                  title: 'Do not trust a prompt to enforce security',
                  body: 'Read-only SQL checks belong in code and DB permissions, never just inside a system prompt.',
                },
                {
                  title: 'Consistency beats heroics',
                  body: '1,200+ DSA problems did not come from one week of cramming; just steady daily practice.',
                },
              ].map((note) => (
                <motion.div
                  key={note.title}
                  variants={itemVariants}
                  className="py-4 border-b border-[#1f1f1f]"
                >
                  <h4 className="text-[15px] font-display font-medium text-[#fafafa]">
                    {note.title}
                  </h4>
                  <p className="text-[14.5px] text-[#9a9a9a] leading-relaxed mt-1">
                    {note.body}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
