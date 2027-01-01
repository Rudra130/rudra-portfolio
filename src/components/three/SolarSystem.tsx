'use client';

import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { planetScale, planets, position, ramp, solarClock, width } from './clock';
import { SceneFrame } from './clock';
import { Sky, SolarFallback } from './Sky';
import css from './solar.module.css';

const Renderer = lazy(() => import('./SolarRenderer'));

class GPUFallback extends Component<{children: ReactNode; onFail: () => void}> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function gpuAvailable() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch { return false; }
}

// Both rendering paths and the clickable DOM layer share a single animation clock.
function connectScene(stage: HTMLDivElement, frame: SceneFrame) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const buttons = stage.querySelectorAll<HTMLButtonElement>('[data-planet]');
  const fallback = stage.querySelectorAll<SVGGElement>('[data-fallback-planet]');
  const rings = stage.querySelectorAll<SVGEllipseElement>('[data-orbit]');
  let last = 0, request = 0, active = true, prevHover = -1;
  let targetX = 0, targetY = 0, x = 0, y = 0;
  const move = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    targetX = 10 * (event.clientX / innerWidth - .5);
    targetY = 10 * (event.clientY / innerHeight - .5);
  };
  const render = (now: number) => {
    const p = solarClock.progress;
    const idle = p === 1 && !solarClock.paused && !reduced.matches;
    const dt = Math.min((now - last) / 1000, .05);
    last = now;
    if (idle && frame.hover === -1) frame.time += dt;
    if (p < 1) frame.time = 0;
    if (frame.progress !== p) {
      frame.progress = p;
      const set = (key: string, value: number) => stage.style.setProperty('--' + key, String(value));
      set('seed', 1 - ramp(p, .28, .46));
      set('outline', 1 - ramp(p, .02, .18));
      set('wire', ramp(p, .14, .25) * (1 - ramp(p, .32, .43)));
      set('dust', ramp(p, .24, .38) * (1 - ramp(p, .45, .6)));
      set('plasma', ramp(p, .4, .57));
      set('aurora', .65 * ramp(p, .41, .68) + .35 * ramp(p, .88, 1));
      set('stars', ramp(p, .29, .89));
      rings.forEach((node, i) => {
        node.style.strokeDashoffset = String(1 - ramp(p, .54 + .022 * i, .73 + .022 * i));
      });
      buttons.forEach((node, i) => {
        const scale = planetScale(i, p);
        node.style.opacity = String(scale);
        node.style.visibility = scale < .08 ? 'hidden' : 'visible';
      });
    } else if (!idle && frame.hover === prevHover) {
      request = requestAnimationFrame(render);
      return;
    }
    prevHover = frame.hover;
    x = idle ? x + (targetX - x) * .07 : 0;
    y = idle ? y + (targetY - y) * .07 : 0;
    stage.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    buttons.forEach((node, i) => {
      const pos = position(i, frame.time);
      node.style.transform = 'translate3d(' + pos.x / width * 100 + 'cqw,' + pos.y / width * 100 + 'cqw,0)';
      if (!stage.hasAttribute('data-rendered')) {
        fallback[i].setAttribute('transform', 'translate(' + pos.x + ' ' + pos.y + ') scale(' + planetScale(i, p) + ')');
      }
    });
    frame.invalidate?.();
    request = requestAnimationFrame(render);
  };
  const observer = new IntersectionObserver(([entry]) => {
    if (active === entry.isIntersecting) return;
    active = entry.isIntersecting;
    if (active) render(performance.now());
    else cancelAnimationFrame(request);
  }, { rootMargin: '48px' });
  observer.observe(stage);
  window.addEventListener('pointermove', move, { passive: true });
  frame.progress = -1;
  render(performance.now());
  return () => {
    cancelAnimationFrame(request);
    window.removeEventListener('pointermove', move);
    observer.disconnect();
  };
}

export default function SolarSystem({ onNavigate }: { onNavigate: (id: string) => void }) {
  const stage = useRef<HTMLDivElement>(null);
  const [frame] = useState(() => new SceneFrame());
  const [canRender, setCanRender] = useState(false);
  const ready = useCallback(() => stage.current?.setAttribute('data-rendered', ''), []);
  const fail = useCallback(() => {
    stage.current?.removeAttribute('data-rendered');
    frame.reset();
    setCanRender(false);
  }, [frame]);
  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const disconnect = connectScene(node, frame);
    const id = requestAnimationFrame(() => { if (gpuAvailable()) setCanRender(true); });
    return () => { cancelAnimationFrame(id); disconnect(); };
  }, [frame]);

  return (
    <div className={css.system} role="group" aria-label="Explore by planet">
      <div className={css.art} ref={stage}>
        <Sky />
        <div className={css.halo} aria-hidden data-sun="" />
        <div className={css.seed} aria-hidden />
        <SolarFallback />
        <div aria-hidden className={css.gpu}>
          {canRender && <GPUFallback onFail={fail}>
            <Suspense fallback={null}>
              <Renderer frame={frame} onReady={ready} onFail={fail} />
            </Suspense>
          </GPUFallback>}
        </div>
        {planets.map((p, index) => {
          const { x, y } = position(index, 0);
          return <button type="button" className={css.planet} data-planet={p.id} key={p.id}
            aria-label={p.name} onClick={() => onNavigate(p.id)}
            onPointerEnter={() => frame.highlight(index)} onPointerLeave={() => frame.highlight(-1)}
            onFocus={() => frame.highlight(index)} onBlur={() => frame.highlight(-1)}
            style={{
              '--radius': p.radius / width * 100 + 'cqw', '--light': p.light,
              transform: 'translate3d(' + x / width * 100 + 'cqw,' + y / width * 100 + 'cqw,0)',
            } as CSSProperties}>
            <span className={css.label}>{p.name}</span>
            <span className={css.tip} role="tooltip">{p.detail}</span>
          </button>;
        })}
      </div>
    </div>
  );
}

