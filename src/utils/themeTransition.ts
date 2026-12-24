import type React from 'react';
import { flushSync } from 'react-dom';

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionLike;
};

/**
 * Computes the exact click origin in viewport pixels, falling back to the
 * button's center when triggered via keyboard (where clientX/Y are 0).
 */
export function getRevealOrigin(
  event: React.MouseEvent<HTMLElement>
): { x: number; y: number } {
  if (event.clientX !== 0 || event.clientY !== 0) {
    return { x: event.clientX, y: event.clientY };
  }
  const rect = event.currentTarget.getBoundingClientRect();
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
  };
}

let activeTransitions = 0;

/**
 * Runs a DOM state update inside a circular clip-path View Transition expanding
 * outward from (x, y) to the farthest corner of the viewport.
 * Falls back to an immediate update when View Transitions are unsupported or
 * when the user prefers reduced motion.
 */
export function runCircularThemeTransition(
  origin: { x: number; y: number },
  applyTheme: () => void
): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    applyTheme();
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const doc = document as DocumentWithViewTransition;

  if (prefersReduced || typeof doc.startViewTransition !== 'function') {
    applyTheme();
    return;
  }

  const { x, y } = origin;
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  // Disable child color transitions briefly so both snapshots are crisp
  const root = document.documentElement;
  activeTransitions += 1;
  root.setAttribute('data-theme-transitioning', 'true');

  const releaseFlag = () => {
    activeTransitions = Math.max(0, activeTransitions - 1);
    if (activeTransitions === 0) {
      root.removeAttribute('data-theme-transitioning');
    }
  };

  // Guard against rapid clicks interrupting an in-flight transition
  try {
    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        applyTheme();
      });
    });

    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 500,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch((err) => {
        // Transition may be skipped if a newer one starts before ready resolves
        console.warn('Theme circular transition skipped:', err);
      });

    transition.finished
      .catch(() => {
        // Aborted transitions still need cleanup below
      })
      .finally(releaseFlag);
  } catch (err) {
    releaseFlag();
    console.warn('Unable to start view transition; applying theme directly:', err);
    applyTheme();
  }
}
