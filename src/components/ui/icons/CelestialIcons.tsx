import React from 'react';
import type { CelestialId } from '../../../types/celestial';

interface CelestialIconProps {
  id: CelestialId;
  className?: string;
}

/**
 * Clean geometric SVG icons representing each portfolio section / celestial body.
 * Replaces raw Unicode glyphs and emojis across both the 3D overlay and 2D view.
 */
export const CelestialIcon: React.FC<CelestialIconProps> = ({
  id,
  className = 'w-4 h-4',
}) => {
  const shared = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true as const,
  };

  switch (id) {
    case 'surya':
      // Core Identity: minimalist sun disk with cardinal rays
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2.5M12 19v2.5M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2.5 12H5M19 12h2.5M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
        </svg>
      );
    case 'budh':
      // Skills & DSA: connected node / circuit glyph
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 3v5.5M12 15.5V21M3 12h5.5M15.5 12H21" />
          <circle cx="12" cy="3" r="1.25" fill="currentColor" stroke="none" />
          <circle cx="21" cy="12" r="1.25" fill="currentColor" stroke="none" />
          <circle cx="3" cy="12" r="1.25" fill="currentColor" stroke="none" />
          <circle cx="12" cy="21" r="1.25" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'shukra':
      // UI/UX & Design: clean diamond / layers prism
      return (
        <svg {...shared}>
          <path d="m12 3 8.5 5-8.5 5-8.5-5L12 3Z" />
          <path d="m3.5 12 8.5 5 8.5-5" />
          <path d="m3.5 16.2 8.5 4.8 8.5-4.8" />
        </svg>
      );
    case 'mangal':
      // Projects & Builds: terminal / code frame
      return (
        <svg {...shared}>
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="m8 10 2.5 2L8 14" />
          <path d="M12.5 14H16" />
        </svg>
      );
    case 'guru':
      // Education & Certifications: clean mortarboard cap
      return (
        <svg {...shared}>
          <path d="m2.5 9.5 9.5-4.5 9.5 4.5L12 14 2.5 9.5Z" />
          <path d="M6 11.4v4.2c0 1.4 2.7 2.9 6 2.9s6-1.5 6-2.9v-4.2" />
          <path d="M21.5 9.5v5" />
        </svg>
      );
    case 'shani':
      // Work Experience: ringed planet orbit
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="4.5" />
          <path d="M4.2 15.8C2.8 14.9 2.4 13.7 3.2 12.6c1.5-2 5.9-2.8 10.6-1.7 4.7 1.1 7.9 3.6 7.4 5.7-.4 1.4-2.5 2.1-5.5 1.9" />
        </svg>
      );
    case 'rahu':
      // Applied AI & Agents: clean orbital node / graph
      return (
        <svg {...shared}>
          <circle cx="6.5" cy="7.5" r="2.2" />
          <circle cx="17.5" cy="7.5" r="2.2" />
          <circle cx="12" cy="17.5" r="2.2" />
          <path d="M8.7 7.5h6.6M7.6 9.4l3.3 6.2M16.4 9.4l-3.3 6.2" />
        </svg>
      );
    case 'ketu':
      // Notes & Reflection: clean compass / arc path
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="8.5" />
          <polygon points="10.2,10.2 16,8 13.8,13.8 8,16" />
        </svg>
      );
    default:
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="6" />
        </svg>
      );
  }
};
