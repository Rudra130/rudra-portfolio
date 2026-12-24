import React from 'react';
import { ArrowRight, ChevronDown, ArrowUpRight } from 'lucide-react';
import { useUniverseStore } from '../../store/useUniverseStore';
import { profileData } from '../../data/profile';
import { TypewriterText } from './TypewriterText';

export const LandingHero: React.FC = () => {
  const { enterUniverse, selectWorld, setFallback2D } = useUniverseStore();

  const ctaButtonBase =
    'group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-slate-950/75 backdrop-blur-md border font-body text-sm font-medium tracking-normal transition-all duration-300 hover:text-white hover:bg-slate-900/90 hover:scale-[1.02] active:scale-[0.98] shadow-xl cursor-pointer';

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between items-center px-6 py-8 z-30 overflow-hidden select-none">
      {/* Background Artwork */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{
          backgroundImage: `url('/assets/reference/landing-hero-cinematic.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-slate-950/65" />
      </div>

      {/* Top Navigation */}
      <header className="relative w-full max-w-7xl mx-auto flex items-center justify-end z-40 pointer-events-auto">
        <nav className="flex items-center gap-7 text-sm font-body font-medium text-slate-200">
          <button
            onClick={() => {
              enterUniverse();
              selectWorld('surya');
            }}
            className="hover:text-amber-300 transition-colors cursor-pointer"
          >
            About
          </button>
          <button
            onClick={enterUniverse}
            className="hover:text-amber-300 transition-colors cursor-pointer"
          >
            Portfolio
          </button>
          <a
            href={profileData.resumePath}
            download="Rudra_Tiwari_Resume.pdf"
            className="flex items-center gap-1 hover:text-amber-300 transition-colors group"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </nav>
      </header>

      {/* Center Hero */}
      <div className="relative flex flex-col items-center text-center max-w-3xl mx-auto my-auto z-40">
        <div className="relative mb-5 group">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-amber-200 p-[2px] shadow-[0_0_25px_rgba(245,158,11,0.4)] group-hover:shadow-[0_0_32px_rgba(245,158,11,0.65)] transition-all overflow-hidden">
            <img
              src={profileData.avatarPath || '/assets/user-photos/profile/profile-main.webp'}
              alt={profileData.name}
              className="w-full h-full rounded-full object-cover"
              style={{ objectPosition: 'center 20%' }}
            />
          </div>
        </div>

        <span className="text-xs sm:text-sm font-mono text-amber-300/90 tracking-wide mb-3 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] leading-relaxed">
          Software Engineer · Salescode&nbsp;AI · <span className="whitespace-nowrap">B.Tech CSE ’26</span>
        </span>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-display font-semibold tracking-tight text-white mb-4 drop-shadow-[0_4px_28px_rgba(0,0,0,0.95)] min-h-[1.15em] flex items-center justify-center leading-[1.05]">
          <TypewriterText words={[profileData.name, profileData.nameHindi]} />
        </h1>

        <p className="text-base sm:text-xl font-body font-normal text-slate-100 max-w-xl mb-2.5 drop-shadow-[0_2px_14px_rgba(0,0,0,0.98)]">
          {profileData.tagline}
        </p>

        <p className="text-sm sm:text-base font-body text-slate-300 max-w-lg mb-8 leading-relaxed drop-shadow-md">
          {profileData.quote}
        </p>

        {/* Primary & 2D CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            onClick={enterUniverse}
            className={`${ctaButtonBase} border-amber-500/50 text-amber-200 hover:border-amber-400 hover:shadow-[0_0_24px_rgba(245,158,11,0.35)]`}
          >
            <span>Open 3D Portfolio</span>
            <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => setFallback2D(true)}
            className={`${ctaButtonBase} border-white/20 text-slate-100 hover:border-white/40 hover:shadow-[0_0_20px_rgba(255,255,255,0.12)]`}
          >
            <span>Read as 2D Page</span>
            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Bottom Enter Prompt */}
      <button
        onClick={enterUniverse}
        className="relative z-40 flex flex-col items-center gap-2 cursor-pointer group pb-2 transition-transform hover:translate-y-0.5"
        aria-label="Open 3D Portfolio"
      >
        <div className="w-9 h-9 rounded-full border border-white/20 bg-slate-900/40 backdrop-blur-md flex items-center justify-center text-slate-200 group-hover:border-amber-400/60 group-hover:text-amber-300 transition-all shadow-lg">
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </button>
    </div>
  );
};
