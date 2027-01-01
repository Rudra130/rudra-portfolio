import { memo, useId } from 'react';
import { planets, position, seededRandom, sunRadius, tracks } from './clock';
import css from './solar.module.css';

function starPath(count: number, seed: number) {
  const random = seededRandom(seed);
  return Array.from({ length: count }, () => {
    const x = Math.floor(960 * random() - 480);
    const y = Math.floor(600 * random() - 300);
    return 'M' + x + ',' + y + 'h.2';
  }).join('');
}

const stars = [starPath(630, 91), starPath(186, 13), starPath(50, 159)];
const sparkles = [[-305,-76], [156,127], [-104, 184], [19,-197], [247,-80], [-229,-168], [75,61]];

// Shared vector underlay. Using paths here keeps subpixel guide lines sharp at any DPR.
export const Sky = memo(function Sky() {
  const id = useId();
  return (
    <svg aria-hidden className={css.sky} viewBox="-320 -250 640 500">
      <defs>
        <linearGradient id={id} x2="100%" y2="45%">
          <stop stopColor="#649bdc" stopOpacity=".25" />
          <stop offset=".38" stopColor="#87bdff" stopOpacity=".65" />
          <stop offset=".65" stopColor="#94c9ff" stopOpacity=".24" />
          <stop offset="1" stopColor="#92b1f4" stopOpacity=".5" />
        </linearGradient>
      </defs>
      <g className={css.stars} strokeLinecap="round" stroke="#c3e0ff">
        {stars.map((path, i) => <path key={i} d={path} strokeWidth={i * .62 + .75} opacity={.38 + i * .21} />)}
        <path d="M-290 26l43 -17 M20 -181l29 -11 M192 153l38 -16" opacity=".35" fill="none" strokeWidth=".7" />
        {sparkles.map(([x,y]) =>
          <path key={x} transform={'translate(' + x + ' ' + y + ')'} fill="white" stroke="none"
            d="M0 -5 Q.4 -.4 4 0 Q.4 .4 0 5 Q-.4 .4 -4 0 Q-.4 -.4 0 -5" />)}
      </g>
      {tracks.map(({ rx, ry, tilt }, i) => (
        <ellipse key={rx} data-orbit={i} rx={rx} ry={ry} transform={'rotate(' + tilt + ')'}
          fill="none" stroke={'url(#' + id + ')'} strokeWidth={i % 2 ? .72 : .95}
          opacity={i % 2 ? .65 : .88} pathLength={1} strokeDasharray="1 1" />
      ))}
      <circle className={css.outline} r={sunRadius} fill="none" stroke="#66cfff" pathLength={1} strokeDasharray="1 1" />
    </svg>
  );
});

// A lightweight procedural sun remains available on browsers without a GPU.
export const SolarFallback = memo(function SolarFallback() {
  const id = useId();
  const globe = id + 'globe';
  const grain = id + 'grain';
  return (
    <svg aria-hidden className={css.fallback} viewBox="-320 -250 640 500">
      <defs>
        <radialGradient id={globe} cx=".49" cy=".5">
          <stop stopColor="#62caff" />
          <stop offset=".55" stopColor="#1987ff" />
          <stop offset=".89" stopColor="#0075fd" />
          <stop offset=".98" stopColor="#9beaff" />
          <stop offset="1" stopColor="white" />
        </radialGradient>
        <filter id={grain}>
          <feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves={4} seed={8} result="noise"/>
          <feColorMatrix in="noise" type="matrix" values="2 0 0 0 -.52  1.5 0 0 0 -.15  0 0 0 0 1  0 0 0 0 1" />
          <feComposite in2="SourceGraphic" operator="in" />
          <feBlend in2="SourceGraphic" mode="screen" />
        </filter>
        {planets.map(p => (
          <radialGradient key={p.id} id={id+p.id} cx=".35" cy=".28" r=".78">
            <stop stopColor={p.light} />
            <stop offset=".46" stopColor={p.base} />
            <stop offset=".92" stopColor="#090d20" />
            <stop offset="1" stopColor={p.base} />
          </radialGradient>
        ))}
      </defs>
      <g className={css.wire} fill="none" stroke="#78d2ff" strokeWidth=".72">
        {[-60,-40,-20,0,20,40,60].map((y, i) => <g key={y}>
          <ellipse cy={y} rx={Math.sqrt(5400-y*y)} ry={6} />
          <ellipse rx={i * 11 + 6} ry={sunRadius} />
        </g>)}
      </g>
      <g className={css.dust} fill="none" stroke="#a7e4ff" strokeWidth="2" strokeDasharray="1 7">
        {Array.from({ length: 14 }, (_,i) => <ellipse key={i} transform={'rotate(' + i * 31 + ')'} rx={i * 4 + 20} ry={74} />)}
      </g>
      <circle className={css.plasma} r={sunRadius} fill={'url(#'+globe+')'} filter={'url(#'+grain+')'} stroke="#bff3ff" />
      {planets.map((p, i) => <g data-fallback-planet key={p.id}
        transform={'translate(' + position(i, 0).x + ' ' + position(i, 0).y + ')'}>
        <circle r={p.radius} fill={'url(#'+id+p.id+')'} />
        {p.id === 'projects' && <ellipse rx="48" ry="9" transform="rotate(-22)" stroke="#e9c58c" strokeWidth="4" opacity=".72" fill="none" />}
      </g>)}
    </svg>
  );
});

