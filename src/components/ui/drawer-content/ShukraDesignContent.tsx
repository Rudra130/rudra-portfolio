import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import {
  Palette,
  Sparkles,
  Layers,
  Move3d,
  CheckCircle2,
  Boxes,
  MousePointerClick,
} from 'lucide-react';

interface ShukraDesignContentProps {
  containerVariants: Variants;
  itemVariants: Variants;
}

export const ShukraDesignContent: React.FC<ShukraDesignContentProps> = ({
  containerVariants,
  itemVariants,
}) => {
  const [activeClayTab, setActiveClayTab] = useState<'preview' | 'code'>('preview');
  const [clayPressed, setClayPressed] = useState(false);
  const [clayCounter, setClayCounter] = useState(0);
  const [claySoftness, setClaySoftness] = useState(65);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Overview Card */}
      <motion.div
        variants={itemVariants}
        className="glass-card p-6 border border-pink-500/30 space-y-4"
      >
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-pink-500/10 border border-pink-500/30 text-pink-400">
            <Palette className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-lg font-display font-semibold text-white">
              Frontend & UI engineering notes
            </h4>
            <p className="text-xs font-mono text-pink-300">
              React 19 · Three.js / R3F · GSAP · Tailwind CSS · Motion
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">
          Most of my day job is backend, so on the frontend I focus on the basics that actually make a UI feel good: readable type, clear contrast, predictable state, and motion that respects reduced-motion settings instead of slowing people down.
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {[
            'Claymorphism',
            'GSAP',
            'Three.js / R3F',
            'Glassmorphism',
            'Framer Motion',
            'Tailwind CSS',
            'Figma',
          ].map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-full text-xs font-mono bg-pink-950/40 text-pink-200 border border-pink-500/30"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Interactive Tactile Card Example */}
      <motion.div
        variants={itemVariants}
        className="glass-card p-6 border border-white/10 space-y-4"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300">
            <Boxes className="w-5 h-5" />
          </div>
          <h4 className="text-base font-display font-semibold text-white">
            Layered shadows & tactile button states
          </h4>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">
          Combining a soft outer drop shadow with a crisp inner highlight gives cards a subtle physical lift without shipping heavy 3D meshes. The main catch is keeping text contrast high enough to pass readability checks.
        </p>

        {/* Small Interactive Playground */}
        <div className="mt-2 p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-white/10 shadow-inner">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-pink-400" />
              <span>Interactive example</span>
            </span>
            <div className="flex gap-1.5">
              <button
                onClick={() => setActiveClayTab('preview')}
                className={`px-3 py-1 rounded-md text-xs font-mono transition-all cursor-pointer ${
                  activeClayTab === 'preview'
                    ? 'bg-pink-500/20 text-pink-200 border border-pink-500/40'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Preview
              </button>
              <button
                onClick={() => setActiveClayTab('code')}
                className={`px-3 py-1 rounded-md text-xs font-mono transition-all cursor-pointer ${
                  activeClayTab === 'code'
                    ? 'bg-pink-500/20 text-pink-200 border border-pink-500/40'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                CSS
              </button>
            </div>
          </div>

          {activeClayTab === 'preview' ? (
            <div className="flex flex-col sm:flex-row items-center justify-around gap-4 py-2">
              <button
                onMouseDown={() => setClayPressed(true)}
                onMouseUp={() => setClayPressed(false)}
                onMouseLeave={() => setClayPressed(false)}
                onClick={() => setClayCounter((c) => c + 1)}
                className="group relative select-none cursor-pointer transition-all duration-150 rounded-2xl px-6 py-3.5 flex items-center gap-3"
                style={{
                  background: clayPressed
                    ? 'linear-gradient(145deg, #1e1b4b, #2e1065)'
                    : 'linear-gradient(145deg, #312e81, #1e1b4b)',
                  boxShadow: clayPressed
                    ? 'inset 4px 4px 8px rgba(0,0,0,0.6), inset -3px -3px 6px rgba(236,72,153,0.3)'
                    : `8px 8px ${Math.round(10 + claySoftness * 0.14)}px rgba(0,0,0,0.5), -4px -4px ${Math.round(6 + claySoftness * 0.1)}px rgba(236,72,153,0.22), inset 1.5px 1.5px 3px rgba(255,255,255,0.35)`,
                  transform: clayPressed ? 'translateY(3px) scale(0.98)' : 'translateY(0) scale(1)',
                }}
              >
                <MousePointerClick className="w-5 h-5 text-pink-300" />
                <div className="text-left">
                  <div className="text-sm font-display font-semibold text-white group-hover:text-pink-200 transition-colors">
                    Press me
                  </div>
                  <div className="text-xs font-mono text-pink-300">
                    {clayCounter === 0 ? 'Not clicked yet' : `Clicked ${clayCounter}x`}
                  </div>
                </div>
              </button>

              <div
                className="rounded-2xl p-4 flex flex-col items-center justify-center min-w-[155px]"
                style={{
                  background: 'linear-gradient(145deg, #18181b, #09090b)',
                  boxShadow:
                    '6px 6px 14px rgba(0,0,0,0.6), -3px -3px 10px rgba(255,255,255,0.05), inset 2px 2px 4px rgba(255,255,255,0.14)',
                }}
              >
                <span className="text-xs font-mono text-slate-400">Shadow blur</span>
                <span className="text-xl font-display font-semibold text-pink-300">
                  {claySoftness}%
                </span>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={claySoftness}
                  onChange={(e) => setClaySoftness(Number(e.target.value))}
                  aria-label="Adjust shadow blur percentage"
                  className="w-full mt-2 accent-pink-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
              </div>
            </div>
          ) : (
            <pre className="p-3.5 rounded-xl bg-black/60 text-xs font-mono text-pink-200 overflow-x-auto border border-white/5 leading-relaxed">
{`.clay-card {
  border-radius: 20px;
  background: linear-gradient(145deg, #1f2937, #111827);
  box-shadow:
    8px 8px 18px rgba(0, 0, 0, 0.45),
    -4px -4px 12px rgba(236, 72, 153, 0.2),
    inset 1.5px 1.5px 3px rgba(255, 255, 255, 0.25);
  transition: transform 150ms ease, box-shadow 150ms ease;
}
.clay-card:active {
  transform: translateY(3px) scale(0.98);
  box-shadow:
    inset 4px 4px 8px rgba(0, 0, 0, 0.6),
    inset -3px -3px 6px rgba(236, 72, 153, 0.3);
}`}
            </pre>
          )}
        </div>
      </motion.div>

      {/* Camera & Motion */}
      <motion.div
        variants={itemVariants}
        className="glass-card p-6 border border-white/10 space-y-4"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
            <Move3d className="w-5 h-5" />
          </div>
          <h4 className="text-base font-display font-semibold text-white">
            3D camera transitions & frame budget
          </h4>
        </div>

        <ul className="space-y-3 text-sm text-slate-300 leading-relaxed">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
            <div>
              <strong className="text-white font-medium">Single animation loop:</strong> Everything inside the 3D scene runs through React Three Fiber&rsquo;s{' '}
              <code className="text-cyan-300 bg-cyan-950/40 px-1.5 py-0.5 rounded text-xs">useFrame</code>{' '}
              hook with pre-allocated vectors so frames do not churn garbage.
            </div>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
            <div>
              <strong className="text-white font-medium">Drawer-aware framing:</strong> When you select a planet, the camera shifts the target to the left side of the viewport so the right-hand drawer never covers it.
            </div>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
            <div>
              <strong className="text-white font-medium">DPR clamping:</strong> The canvas clamps{' '}
              <code className="text-cyan-300 bg-cyan-950/40 px-1.5 py-0.5 rounded text-xs">devicePixelRatio</code>{' '}
              at 2 to keep laptop fans quiet on high-DPI displays.
            </div>
          </li>
        </ul>
      </motion.div>

      {/* Accessibility & Tokens */}
      <motion.div
        variants={itemVariants}
        className="glass-card p-6 border border-white/10 space-y-4"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300">
            <Layers className="w-5 h-5" />
          </div>
          <h4 className="text-base font-display font-semibold text-white">
            Tokens, fallback & motion preferences
          </h4>
        </div>

        <ul className="space-y-3 text-sm text-slate-300 leading-relaxed">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-1" />
            <div>
              <strong className="text-white font-medium">Reduced motion:</strong> Checks{' '}
              <code className="text-purple-300 bg-purple-950/40 px-1.5 py-0.5 rounded text-xs">prefers-reduced-motion</code>{' '}
              and tones down drawer springs, typewriter animation, and background star streaks.
            </div>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-1" />
            <div>
              <strong className="text-white font-medium">Full 2D fallback:</strong> Anyone on a low-end device or who prefers plain scrolling can open the 2D view with dark/light mode and read everything without WebGL.
            </div>
          </li>
        </ul>
      </motion.div>
    </motion.div>
  );
};
