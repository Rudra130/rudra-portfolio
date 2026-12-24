import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';

interface ShukraDesignContentProps {
  containerVariants: Variants;
  itemVariants: Variants;
}

const NOTES = [
  {
    title: 'Single animation loop',
    body: 'Everything inside the 3D scene runs through React Three Fiber useFrame with pre-allocated vectors so frames do not churn garbage.',
  },
  {
    title: 'Drawer-aware framing',
    body: 'When you select a planet, the camera shifts the target to the left side of the viewport so the right-hand drawer never covers it.',
  },
  {
    title: 'DPR clamping',
    body: 'The canvas clamps devicePixelRatio at 2 to keep laptop fans quiet on high-DPI displays.',
  },
  {
    title: 'Reduced motion & 2D mode',
    body: 'Checks prefers-reduced-motion to tone down springs and typewriter motion, and provides a flat box-free 2D page for anyone who skips WebGL.',
  },
] as const;

export const ShukraDesignContent: React.FC<ShukraDesignContentProps> = ({
  containerVariants,
  itemVariants,
}) => {
  const [activeClayTab, setActiveClayTab] = useState<'preview' | 'code'>('preview');
  const [clayPressed, setClayPressed] = useState(false);
  const [clayCounter, setClayCounter] = useState(0);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8 max-w-[640px]"
    >
      <motion.div variants={itemVariants} className="space-y-3">
        <p className="text-[15px] text-[#d4d4d4] leading-[1.7]">
          Most of my day job is backend, so on the frontend I focus on the basics that actually
          make a UI feel good: readable type, clear contrast, predictable state, and motion that
          respects reduced-motion settings instead of slowing people down.
        </p>
        <p className="text-xs font-mono text-[#737373]">
          React 19 · Three.js / R3F · GSAP · Tailwind CSS · Framer Motion · Figma
        </p>
      </motion.div>

      <motion.div variants={itemVariants} className="border-t border-[#1f1f1f]">
        {NOTES.map((note) => (
          <div key={note.title} className="py-4 border-b border-[#1f1f1f]">
            <h4 className="text-[15px] font-display font-medium text-[#fafafa]">
              {note.title}
            </h4>
            <p className="text-[14px] text-[#9a9a9a] leading-relaxed mt-1">{note.body}</p>
          </div>
        ))}
      </motion.div>

      <motion.div variants={itemVariants} className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#1f1f1f] text-[13px] font-mono">
          <span className="pb-2.5 text-[#8a8a8a]">Tactile button example</span>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setActiveClayTab('preview')}
              className={`pb-2.5 border-b -mb-[1px] transition-colors cursor-pointer ${
                activeClayTab === 'preview'
                  ? 'text-[#fafafa] border-pink-400'
                  : 'text-[#8a8a8a] border-transparent hover:text-[#d4d4d4]'
              }`}
            >
              Preview
            </button>
            <button
              type="button"
              onClick={() => setActiveClayTab('code')}
              className={`pb-2.5 border-b -mb-[1px] transition-colors cursor-pointer ${
                activeClayTab === 'code'
                  ? 'text-[#fafafa] border-pink-400'
                  : 'text-[#8a8a8a] border-transparent hover:text-[#d4d4d4]'
              }`}
            >
              CSS
            </button>
          </div>
        </div>

        {activeClayTab === 'preview' ? (
          <div className="py-4 flex items-center justify-between gap-4">
            <button
              type="button"
              onMouseDown={() => setClayPressed(true)}
              onMouseUp={() => setClayPressed(false)}
              onMouseLeave={() => setClayPressed(false)}
              onClick={() => setClayCounter((c) => c + 1)}
              className="select-none cursor-pointer transition-all duration-150 rounded-xl px-5 py-2.5 text-sm font-medium text-white"
              style={{
                background: clayPressed
                  ? 'linear-gradient(145deg, #1e1b4b, #2e1065)'
                  : 'linear-gradient(145deg, #312e81, #1e1b4b)',
                boxShadow: clayPressed
                  ? 'inset 3px 3px 6px rgba(0,0,0,0.6), inset -2px -2px 5px rgba(236,72,153,0.3)'
                  : '6px 6px 14px rgba(0,0,0,0.5), -3px -3px 10px rgba(236,72,153,0.2), inset 1px 1px 2px rgba(255,255,255,0.3)',
                transform: clayPressed ? 'translateY(2px)' : 'translateY(0)',
              }}
            >
              Press me
            </button>
            <span className="text-xs font-mono text-[#8a8a8a]">
              {clayCounter === 0 ? 'Not clicked yet' : `Clicked ${clayCounter}x`}
            </span>
          </div>
        ) : (
          <pre className="py-3 text-xs font-mono text-[#d4d4d4] overflow-x-auto leading-relaxed">
{`.tactile-btn {
  border-radius: 12px;
  box-shadow:
    6px 6px 14px rgba(0, 0, 0, 0.5),
    -3px -3px 10px rgba(236, 72, 153, 0.2),
    inset 1px 1px 2px rgba(255, 255, 255, 0.3);
}
.tactile-btn:active {
  transform: translateY(2px);
  box-shadow:
    inset 3px 3px 6px rgba(0, 0, 0, 0.6),
    inset -2px -2px 5px rgba(236, 72, 153, 0.3);
}`}
          </pre>
        )}
      </motion.div>
    </motion.div>
  );
};
