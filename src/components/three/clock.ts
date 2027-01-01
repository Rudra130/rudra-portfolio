/** Driven by the construction timeline. The scene never starts a competing timer. */
export const solarClock = { progress: 1, paused: false };

// One orthographic coordinate system for the GPU scene, DOM hit targets and SVG fallback.
export const width = 640;
export const height = 500;
export const sunRadius = 74;
export const tracks = [146, 175, 205, 236, 265, 302].map((rx, index) => ({
  rx,
  ry: rx * (0.64 - Math.max(index - 2, 0) * 0.012),
  tilt: -17 - index * 0.5,
}));

export const planets = [
  { id: 'about', name: 'About', detail: 'Profile & education', track: 0, angle: 13.65, radius: 15, base: '#1974da', light: '#91fff6' },
  { id: 'experience', name: 'Experience', detail: 'Work history', track: 4, angle: 17.1, radius: 18, base: '#c64b26', light: '#ffcc85' },
  { id: 'projects', name: 'Projects', detail: 'Selected work', track: 4, angle: 21.5, radius: 27, base: '#ae764b', light: '#fff2bc' },
  { id: 'skills', name: 'Skills', detail: 'Technology map', track: 3, angle: 2.8, radius: 20, base: '#6752cc', light: '#e2b9ff' },
  { id: 'research', name: 'Research', detail: 'Model comparison', track: 5, angle: 6.25, radius: 14, base: '#078993', light: '#8dffff' },
  { id: 'contact', name: 'Contact', detail: 'Get in touch', track: 4, angle: 11.4, radius: 12, base: '#476093', light: '#c7e2ff' },
];

export function position(index: number, time: number) {
  const planet = planets[index];
  const { rx, ry, tilt } = tracks[planet.track];
  // A bounded arc keeps adjacent touch targets distinct even on a narrow screen.
  const angle = planet.angle * Math.PI / 12 + 0.115 * Math.sin(time * (0.15 - 0.008 * index));
  const theta = tilt * Math.PI / 180;
  const x = rx * Math.cos(angle);
  const y = ry * Math.sin(angle);
  return { x: x * Math.cos(theta) - y * Math.sin(theta), y: x * Math.sin(theta) + y * Math.cos(theta) };
}

export function ramp(t: number, from: number, to: number) {
  const u = Math.min(1, Math.max(0, (t - from) / (to - from)));
  return u * u * (3 - 2 * u);
}

export function planetScale(index: number, progress: number) {
  return ramp(progress, 0.69 + 0.038 * index, 0.80 + 0.038 * index);
}

export function seededRandom(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

export class SceneFrame {
  time = 0;
  hover = -1;
  progress = solarClock.progress;
  invalidate?: () => void;
  bind(render?: () => void) { this.invalidate = render; }
  highlight(index: number) { this.hover = index; }
  reset() { this.progress = -1; }
}
