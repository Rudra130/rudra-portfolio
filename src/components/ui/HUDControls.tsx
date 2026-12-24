import React, { useState } from 'react';
import { Info, Maximize2, Minimize2, Plus, Minus, Home, Orbit, X } from 'lucide-react';
import { useUniverseStore } from '../../store/useUniverseStore';
import { worldsData } from '../../data/worlds';
import { CelestialIcon } from './icons/CelestialIcons';

export const HUDControls: React.FC = () => {
  const {
    activeWorldId,
    zoomIn,
    zoomOut,
    returnToLanding,
  } = useUniverseStore();

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.warn('Unable to enter fullscreen:', err);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch((err) => {
        console.warn('Unable to exit fullscreen:', err);
      });
      setIsFullscreen(false);
    }
  };

  return (
    <>
      {/* Right Vertical Tool Dock */}
      <aside className="fixed right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-2 p-1.5 rounded-full bg-slate-950/70 backdrop-blur-md border border-white/10 shadow-2xl">
        <button
          onClick={returnToLanding}
          title="Return to Landing Page"
          aria-label="Return to Landing Page"
          className="w-9 h-9 rounded-full flex items-center justify-center text-slate-300 hover:text-amber-300 hover:bg-white/10 transition-all cursor-pointer"
        >
          <Home className="w-4 h-4 text-amber-400" />
        </button>

        <button
          onClick={() => setShowInfoModal(true)}
          title="How this portfolio is organized"
          aria-label="How this portfolio is organized"
          className="w-9 h-9 rounded-full flex items-center justify-center text-slate-300 hover:text-amber-300 hover:bg-white/10 transition-all cursor-pointer"
        >
          <Info className="w-4 h-4" />
        </button>

        <button
          onClick={toggleFullscreen}
          title="Toggle Fullscreen"
          aria-label="Toggle Fullscreen"
          className="w-9 h-9 rounded-full flex items-center justify-center text-slate-300 hover:text-amber-300 hover:bg-white/10 transition-all cursor-pointer"
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>

        <div className="w-5 h-[1px] bg-white/10 my-0.5" />

        <button
          onClick={zoomIn}
          title="Zoom In (or use mouse scroll)"
          aria-label="Zoom In"
          className="w-9 h-9 rounded-full flex items-center justify-center text-slate-300 hover:text-amber-300 hover:bg-white/10 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>

        <button
          onClick={zoomOut}
          title="Zoom Out (or use mouse scroll)"
          aria-label="Zoom Out"
          className="w-9 h-9 rounded-full flex items-center justify-center text-slate-300 hover:text-amber-300 hover:bg-white/10 transition-all cursor-pointer"
        >
          <Minus className="w-4 h-4" />
        </button>
      </aside>

      {/* Bottom Hint */}
      {!activeWorldId && (
        <div className="fixed bottom-7 left-1/2 -translate-x-1/2 z-20 pointer-events-none text-center select-none">
          <span className="text-sm font-body text-slate-300 tracking-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            Click a planet or use the left menu to inspect each section
          </span>
        </div>
      )}

      {/* Info Modal */}
      {showInfoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <div className="max-w-md w-full glass-panel rounded-2xl p-6 text-left border border-white/10 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-display font-semibold text-white flex items-center gap-2.5">
                <Orbit className="w-5 h-5 text-amber-400" />
                <span>How this site is organized</span>
              </h3>
              <button
                onClick={() => setShowInfoModal(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Each planet maps to a different section of my resume and engineering work. Click any body in the scene, or open the dock on the left to jump straight in.
            </p>
            <ul className="space-y-2 mb-6">
              {worldsData.map((w) => (
                <li key={w.id} className="flex items-start gap-2.5 text-[13px] text-slate-300">
                  <span style={{ color: w.color }} className="mt-0.5 shrink-0">
                    <CelestialIcon id={w.id} className="w-4 h-4" />
                  </span>
                  <span>
                    <strong className="text-white font-medium">{w.realWorldIdentity}</strong>
                    <span className="text-slate-400"> — {w.theme}</span>
                  </span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => setShowInfoModal(false)}
              className="w-full py-2.5 rounded-xl bg-amber-500 text-slate-950 text-sm font-semibold hover:bg-amber-400 transition-colors cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
};
