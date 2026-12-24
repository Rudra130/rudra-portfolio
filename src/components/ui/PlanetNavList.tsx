import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, ChevronLeft, ChevronRight } from 'lucide-react';
import { useUniverseStore } from '../../store/useUniverseStore';
import { worldsData } from '../../data/worlds';
import { CelestialIcon } from './icons/CelestialIcons';

export const PlanetNavList: React.FC = () => {
  const { activeWorldId, selectWorld } = useUniverseStore();
  // Collapsed by default
  const [isCollapsed, setIsCollapsed] = useState<boolean>(true);

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <aside
      aria-label="Portfolio sections navigation"
      className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 select-none transition-all duration-300"
    >
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: prefersReduced ? 0.01 : 0.4, ease: 'easeOut' }}
        className="flex flex-col rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.6)] p-1.5 sm:p-2"
      >
        {/* Dock Header */}
        <div className="flex items-center justify-between px-2 py-1.5 mb-1 border-b border-white/5 gap-2">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-amber-400 shrink-0" />
            {!isCollapsed && (
              <span className="text-xs font-mono text-slate-300 whitespace-nowrap">
                Sections
              </span>
            )}
          </div>
          <button
            onClick={() => setIsCollapsed((prev) => !prev)}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title={isCollapsed ? 'Expand Navigation' : 'Collapse Navigation'}
            aria-label={isCollapsed ? 'Expand Navigation' : 'Collapse Navigation'}
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4 text-slate-300" />
            ) : (
              <ChevronLeft className="w-4 h-4 text-slate-300" />
            )}
          </button>
        </div>

        {/* Vertical List of Sections */}
        <nav className="flex flex-col gap-1">
          {worldsData.map((world) => {
            const isActive = activeWorldId === world.id;

            return (
              <motion.button
                key={world.id}
                onClick={() => selectWorld(world.id)}
                whileHover={prefersReduced ? undefined : { x: 2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className={`group relative flex items-center gap-3 px-2.5 py-2 rounded-xl text-left text-[13px] transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-amber-500/20 text-amber-200 border border-amber-400/60 shadow-[0_0_15px_rgba(245,158,11,0.28)]'
                    : 'text-slate-300 hover:text-white hover:bg-white/10 border border-transparent'
                }`}
                title={world.realWorldIdentity}
                aria-label={world.realWorldIdentity}
                aria-current={isActive ? 'page' : undefined}
              >
                {/* SVG Icon Badge */}
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
                  style={{
                    backgroundColor: `${world.color}1f`,
                    borderColor: `${world.color}55`,
                    borderWidth: '1px',
                    color: world.color,
                  }}
                >
                  <CelestialIcon id={world.id} className="w-4 h-4" />
                </div>

                {/* Label */}
                {!isCollapsed && (
                  <div className="hidden sm:flex flex-col min-w-[235px] pr-2 leading-snug">
                    <span
                      className={`text-[13.5px] font-display font-medium whitespace-nowrap transition-colors ${
                        isActive ? 'text-amber-200 font-semibold' : 'group-hover:text-amber-300'
                      }`}
                    >
                      {world.realWorldIdentity}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400 whitespace-nowrap">
                      {world.theme}
                    </span>
                  </div>
                )}

                {/* Active Dot */}
                {isActive && (
                  <motion.div
                    layoutId="activePlanetIndicator"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]"
                  />
                )}

                {/* Hover Tooltip when collapsed */}
                {isCollapsed && (
                  <div className="absolute left-full ml-3 px-3 py-2 rounded-lg bg-slate-900 border border-white/10 text-white font-display whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                    <p className="text-[13px] font-semibold">{world.realWorldIdentity}</p>
                    <p className="text-[11px] text-slate-400 font-mono">{world.theme}</p>
                  </div>
                )}
              </motion.button>
            );
          })}
        </nav>
      </motion.div>
    </aside>
  );
};
