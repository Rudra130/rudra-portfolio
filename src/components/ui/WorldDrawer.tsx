import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Download,
  Mail,
  ExternalLink,
  Award,
  GraduationCap,
  Briefcase,
  Database,
  Utensils,
  Brain,
  CheckCircle2,
  Check,
  Code,
  X,
} from 'lucide-react';
import { GithubIcon } from './icons/BrandIcons';
import { CelestialIcon } from './icons/CelestialIcons';
import { useUniverseStore } from '../../store/useUniverseStore';
import { worldsData } from '../../data/worlds';
import { profileData } from '../../data/profile';
import { projectsData } from '../../data/projects';
import { ShukraDesignContent } from './drawer-content/ShukraDesignContent';
import { RahuGenAIContent } from './drawer-content/RahuGenAIContent';

export const WorldDrawer: React.FC = () => {
  const { activeWorldId, closeDrawer, activeTab, setActiveTab } =
    useUniverseStore();
  const [projectCategory, setProjectCategory] = useState<string>('All');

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
        damping: prefersReduced ? 50 : 26,
        stiffness: prefersReduced ? 300 : 260,
      },
    },
    exit: {
      x: '100%',
      opacity: 0,
      transition: {
        duration: prefersReduced ? 0.05 : 0.25,
        ease: 'easeIn' as const,
      },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReduced ? 0 : 0.06,
        delayChildren: prefersReduced ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReduced ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        damping: 24,
        stiffness: 260,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: prefersReduced ? 0 : 16, scale: 0.99 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring' as const,
        damping: 22,
        stiffness: 240,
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
          className="fixed right-0 top-0 bottom-0 z-30 w-full lg:w-[62%] xl:w-[58%] glass-panel overflow-y-auto px-6 sm:px-12 py-20 flex flex-col justify-start border-l border-white/10"
        >
          {/* Header */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mb-7 relative"
          >
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/5">
              <button
                onClick={closeDrawer}
                className="group flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-amber-500/10 border border-white/10 hover:border-amber-500/30 text-slate-200 hover:text-amber-200 transition-all text-[13px] font-display font-medium cursor-pointer"
                title="Return to overview (Esc)"
              >
                <ArrowLeft className="w-4 h-4 text-amber-400 group-hover:-translate-x-0.5 transition-transform" />
                <span>Back to overview</span>
              </button>

              <button
                onClick={closeDrawer}
                aria-label="Close panel"
                className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                title="Close and return to overview (Esc)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <motion.div variants={itemVariants} className="flex items-center gap-3.5 mb-2 pr-8">
              <span
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
                style={{
                  color: world.color,
                  backgroundColor: `${world.color}1a`,
                  borderColor: `${world.color}4d`,
                }}
              >
                <CelestialIcon id={world.id} className="w-5 h-5" />
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-semibold text-white tracking-tight">
                {world.realWorldIdentity}
              </h2>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-sm font-mono mb-3"
              style={{ color: world.color }}
            >
              {world.theme}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-[15px] text-slate-300 max-w-2xl leading-relaxed"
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
              className="space-y-6"
            >
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-7 border-b border-white/10 pb-2.5 text-sm font-body"
              >
                {['Overview', 'Biography', 'Resume', 'Contact'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-1 transition-all relative cursor-pointer ${
                      activeTab === tab
                        ? 'text-amber-400 font-semibold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <span className="absolute bottom-[-11px] left-0 right-0 h-[2px] bg-amber-400 rounded-full" />
                    )}
                  </button>
                ))}
              </motion.div>

              {activeTab === 'Overview' && (
                <motion.div variants={itemVariants} className="space-y-5">
                  <div className="glass-card p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6 border border-white/10 shadow-2xl">
                    <img
                      src="/assets/user-photos/profile/profile-main.webp"
                      alt={profileData.name}
                      className="w-28 h-36 sm:w-32 sm:h-40 rounded-2xl object-cover object-center border border-white/15 shadow-2xl shrink-0"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          '/assets/user-photos/profile/profile-main.jpg';
                      }}
                    />

                    <div className="flex flex-col text-center sm:text-left flex-1">
                      <h4 className="text-2xl font-display font-semibold text-white mb-1">
                        {profileData.name}
                      </h4>
                      <p className="text-xs font-mono text-amber-300/90 mb-3">
                        {profileData.titles.join(' · ')}
                      </p>
                      <p className="text-sm text-slate-300 leading-relaxed mb-5">
                        {profileData.summary}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10">
                        <div className="flex items-start gap-2.5 text-left">
                          <GraduationCap className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-[13px] font-medium text-slate-100">
                              {profileData.education.degree} CSE
                            </p>
                            <p className="text-xs text-slate-400">
                              {profileData.education.college}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5 text-left">
                          <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-[13px] font-medium text-slate-100">
                              {profileData.metrics.cgpa}
                            </p>
                            <p className="text-xs text-slate-400">
                              Class of 2026
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5 text-left">
                          <Briefcase className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-[13px] font-medium text-slate-100">
                              {profileData.metrics.experienceMonths}
                            </p>
                            <p className="text-xs text-slate-400">
                              Salescode AI
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3.5 pt-1">
                    <a
                      href={profileData.resumePath}
                      download="Rudra_Tiwari_Resume.pdf"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-amber-500 text-slate-950 font-semibold text-sm hover:bg-amber-400 transition-colors"
                    >
                      <span>Download Resume</span>
                      <Download className="w-4 h-4" />
                    </a>

                    <a
                      href={`mailto:${profileData.email}`}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-900/70 border border-white/10 text-slate-100 font-medium text-sm hover:bg-slate-800/80 transition-colors"
                    >
                      <span>Email me</span>
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              )}

              {activeTab === 'Biography' && (
                <motion.div
                  variants={itemVariants}
                  className="space-y-4 text-[15px] text-slate-300 leading-relaxed font-body glass-card p-6 border border-white/10"
                >
                  <p>
                    I finished my B.Tech in Computer Science at{' '}
                    <strong className="text-white font-medium">
                      ABES Engineering College (AKTU)
                    </strong>{' '}
                    with an <strong className="text-white font-medium">8.02/10</strong> CGPA.
                  </p>
                  <p>
                    Most recently I worked as a Software Engineer at{' '}
                    <strong className="text-white font-medium">Salescode AI</strong> in
                    Gurugram. My day-to-day work was Java/Spring Boot backend
                    services—shared OAuth 2.0 and SSO auth adopted across 10
                    services, multi-device session management, OpenTelemetry
                    tracing, and a self-service Auth Configuration Portal so teams
                    could change login rules without backend PRs.
                  </p>
                  <p>
                    On the side, I have solved over{' '}
                    <strong className="text-white font-medium">1,200 DSA problems</strong>{' '}
                    (600+ on LeetCode, <strong className="text-white font-medium">1812 rating</strong>),
                    received the National Means-cum-Merit Scholarship, and build
                    practical AI tools using LangGraph, Spring AI, and NVIDIA NIM.
                  </p>
                </motion.div>
              )}

              {activeTab === 'Resume' && (
                <motion.div
                  variants={itemVariants}
                  className="glass-card p-6 border border-white/10 space-y-4 text-center"
                >
                  <h4 className="text-lg font-display font-semibold text-white">
                    Resume (PDF)
                  </h4>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    One-page PDF covering my work at Salescode AI, projects, tech
                    stack, certifications, and education.
                  </p>
                  <a
                    href={profileData.resumePath}
                    download="Rudra_Tiwari_Resume.pdf"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-amber-500 text-slate-950 font-semibold text-sm hover:bg-amber-400 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </a>
                </motion.div>
              )}

              {activeTab === 'Contact' && (
                <motion.div
                  variants={itemVariants}
                  className="glass-card p-6 border border-white/10 space-y-4"
                >
                  <h4 className="text-lg font-display font-semibold text-white">
                    Get in touch
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Open to software engineering roles (backend, full-stack, or
                    applied AI). Email is the fastest way to reach me.
                  </p>
                  <div className="space-y-3 pt-1">
                    <a
                      href={`mailto:${profileData.email}`}
                      className="flex items-center gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/40 text-slate-100 text-sm font-mono transition-all"
                    >
                      <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{profileData.email}</span>
                    </a>
                    <a
                      href={profileData.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/40 text-slate-100 text-sm font-mono transition-all"
                    >
                      <ExternalLink className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>linkedin.com/in/rudratiwari1306</span>
                    </a>
                    <a
                      href={profileData.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/40 text-slate-100 text-sm font-mono transition-all"
                    >
                      <GithubIcon className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>github.com/Rudra130</span>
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
              className="space-y-6"
            >
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap items-center gap-2.5"
              >
                {['All', 'AI / ML', 'Full-Stack', 'Systems', 'Tooling'].map(
                  (cat) => (
                    <button
                      key={cat}
                      onClick={() => setProjectCategory(cat)}
                      className={`px-4 py-1.5 rounded-full text-[13px] font-body transition-all cursor-pointer ${
                        projectCategory === cat
                          ? 'bg-amber-500/20 text-amber-200 border border-amber-500/50'
                          : 'bg-slate-900/60 text-slate-400 border border-white/10 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </motion.div>

              <motion.div
                variants={containerVariants}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {projectsData
                  .filter((p) => {
                    if (projectCategory === 'All') return true;
                    return p.category
                      .toLowerCase()
                      .includes(projectCategory.toLowerCase());
                  })
                  .map((project) => (
                    <motion.div
                      key={project.id}
                      variants={cardVariants}
                      whileHover={
                        prefersReduced
                          ? undefined
                          : {
                              y: -4,
                              transition: {
                                type: 'spring',
                                stiffness: 400,
                                damping: 25,
                              },
                            }
                      }
                      className="glass-card p-5 border border-white/10 flex flex-col justify-between group hover:border-red-500/40 hover:bg-slate-900/80 transition-all duration-300"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="w-9 h-9 rounded-lg bg-red-500/10 border border-red-500/25 flex items-center justify-center text-red-400">
                            {project.iconType === 'database' && (
                              <Database className="w-4 h-4" />
                            )}
                            {project.iconType === 'brain' && (
                              <Brain className="w-4 h-4" />
                            )}
                            {project.iconType === 'cutlery' && (
                              <Utensils className="w-4 h-4" />
                            )}
                            {project.iconType === 'code' && (
                              <Code className="w-4 h-4" />
                            )}
                          </div>
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-slate-400 hover:text-white transition-colors p-1"
                              title="View on GitHub"
                              aria-label={`View ${project.title} on GitHub`}
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                        <h4 className="text-base font-display font-semibold text-white mb-1.5 group-hover:text-amber-300 transition-colors">
                          {project.title}
                        </h4>
                        <p className="text-sm text-slate-300 leading-relaxed mb-4">
                          {project.tagline}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                        {project.technologies.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="flex flex-wrap items-center justify-between p-4 rounded-xl bg-slate-900/70 border border-white/10 gap-3 mt-2"
              >
                <div className="flex items-center gap-3">
                  <GithubIcon className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <span className="text-sm font-semibold text-white block">
                      GitHub (@Rudra130)
                    </span>
                    <span className="text-xs text-slate-400">
                      Source code for projects, experiments, and DSA solutions.
                    </span>
                  </div>
                </div>
                <a
                  href="https://github.com/Rudra130"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-500 text-slate-950 font-semibold text-[13px] hover:bg-amber-400 transition-colors"
                >
                  <span>github.com/Rudra130</span>
                  <ExternalLink className="w-3.5 h-3.5" />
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
              className="space-y-6"
            >
              <motion.div
                variants={itemVariants}
                className="glass-card p-6 border border-cyan-500/30 bg-gradient-to-br from-cyan-950/20 to-transparent"
              >
                <h4 className="text-xs font-mono text-cyan-300 mb-3">
                  Problem solving & LeetCode
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-left">
                  <div>
                    <p className="text-3xl font-display font-semibold text-white">
                      {profileData.metrics.leetcodeCount}
                    </p>
                    <p className="text-xs font-mono text-slate-400">
                      LeetCode solved
                    </p>
                  </div>
                  <div>
                    <p className="text-3xl font-display font-semibold text-amber-400">
                      {profileData.metrics.leetcodeRating}
                    </p>
                    <p className="text-xs font-mono text-slate-400">
                      Contest rating
                    </p>
                  </div>
                  <div>
                    <p className="text-3xl font-display font-semibold text-white">
                      {profileData.metrics.totalProblemsSolved}
                    </p>
                    <p className="text-xs font-mono text-slate-400">
                      Total solved
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-3">
                {profileData.skills.map((group) => (
                  <div
                    key={group.category}
                    className="glass-card p-4 border border-white/10"
                  >
                    <p className="text-xs font-mono text-slate-400 mb-2.5">
                      {group.category}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-full bg-cyan-950/35 border border-cyan-500/25 text-cyan-100 text-[13px] font-mono"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          )}

          {/* 4. EDUCATION & CERTS (GURU) */}
          {activeWorldId === 'guru' && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              <motion.div
                variants={itemVariants}
                className="glass-card p-6 border border-amber-500/20 space-y-2"
              >
                <div className="flex items-start gap-3.5">
                  <GraduationCap className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-lg font-display font-semibold text-white">
                      {profileData.education.degree} in{' '}
                      {profileData.education.major}
                    </h4>
                    <p className="text-sm font-body text-amber-300 mb-1">
                      {profileData.education.college} ·{' '}
                      {profileData.education.university}
                    </p>
                    <p className="text-xs font-mono text-slate-400">
                      {profileData.education.location} ·{' '}
                      {profileData.education.duration} · CGPA:{' '}
                      <span className="text-white font-medium">
                        {profileData.education.cgpa}
                      </span>
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="glass-card p-6 border border-amber-500/20 space-y-2"
              >
                <h4 className="text-xs font-mono text-amber-300 flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Scholarship</span>
                </h4>
                <p className="text-base font-display font-semibold text-white">
                  National Means-cum-Merit Scholarship
                </p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Awarded on academic merit at the national level.
                </p>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-3">
                <p className="text-xs font-mono text-slate-400">
                  Certifications
                </p>
                {profileData.certifications.map((cert) => (
                  <div
                    key={cert.name}
                    className="glass-card p-5 border border-white/10 space-y-3 hover:border-amber-500/40 transition-all"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        {cert.badgeImage ? (
                          <img
                            src={cert.badgeImage}
                            alt={cert.name}
                            className="w-12 h-12 object-contain shrink-0 rounded-full bg-white/5 p-1 border border-amber-500/30"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0">
                            <CheckCircle2 className="w-5 h-5 text-amber-400" />
                          </div>
                        )}
                        <div>
                          <h5 className="text-[15px] font-display font-semibold text-white leading-snug">
                            {cert.name}
                          </h5>
                          <p className="text-xs font-mono text-amber-300">
                            {cert.issuer}
                            {cert.issueDate ? ` · Issued ${cert.issueDate}` : ''}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                        <span className="inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                          <Check className="w-3.5 h-3.5" />
                          {cert.status}
                        </span>
                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono bg-amber-500/10 text-amber-300 border border-amber-500/40 hover:bg-amber-500/20 hover:text-white transition-all cursor-pointer"
                            title="Verify official Oracle badge"
                          >
                            <span>Verify</span>
                            <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                          </a>
                        )}
                      </div>
                    </div>

                    {cert.description && (
                      <p className="text-sm text-slate-300 leading-relaxed pt-1">
                        {cert.description}
                      </p>
                    )}

                    {cert.skills && cert.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {cert.skills.map((s) => (
                          <span
                            key={s}
                            className="text-xs font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </motion.div>
            </motion.div>
          )}

          {/* 5. WORK EXPERIENCE (SHANI) */}
          {activeWorldId === 'shani' && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              <motion.div
                variants={itemVariants}
                className="glass-card p-6 border border-stone-500/30"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                  <h4 className="text-xl font-display font-semibold text-white">
                    {profileData.experience.role}
                  </h4>
                  <span className="text-xs font-mono text-amber-400">
                    {profileData.experience.duration}
                  </span>
                </div>
                <p className="text-sm font-mono text-stone-300 mb-5">
                  {profileData.experience.company} ·{' '}
                  {profileData.experience.location}
                </p>

                <ul className="space-y-3.5">
                  {profileData.experience.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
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
              className="space-y-4"
            >
              <motion.div
                variants={itemVariants}
                className="glass-card p-6 border border-teal-500/30 space-y-4"
              >
                <h4 className="text-lg font-display font-semibold text-white">
                  A few things I keep coming back to
                </h4>
                <ul className="space-y-3 text-sm text-slate-300 leading-relaxed">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-2 shrink-0" />
                    <span>
                      <strong className="text-white font-medium">Read the trace before guessing.</strong>{' '}
                      Adding OpenTelemetry logs and spans saved far more hours than debating theories in chat.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-2 shrink-0" />
                    <span>
                      <strong className="text-white font-medium">Make the common change self-service.</strong>{' '}
                      Shipping the Auth Config Portal turned repeated backend tickets into quick UI updates for 10 teams.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-2 shrink-0" />
                    <span>
                      <strong className="text-white font-medium">Do not trust a prompt to enforce security.</strong>{' '}
                      Read-only SQL checks belong in code and DB permissions, never just inside a system prompt.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-2 shrink-0" />
                    <span>
                      <strong className="text-white font-medium">Consistency beats heroics.</strong>{' '}
                      1,200+ DSA problems did not come from one week of cramming; just steady daily practice.
                    </span>
                  </li>
                </ul>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
