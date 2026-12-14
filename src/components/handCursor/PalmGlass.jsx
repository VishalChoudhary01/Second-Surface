'use client';
import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import Hand from './Hand';

export default function PalmGlass({ children }) {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const canvas = useRef(null), inverted = useRef(null), marks = useRef([]), stage = useRef(null);
  const touch = useRef(false);

  const tx = useMotionValue(0), ty = useMotionValue(0), tp = useMotionValue(0), tseen = useMotionValue(0);
  const spring = reduce ? { stiffness: 220, damping: 30 } : { stiffness: 75, damping: 14 };
  const x = useSpring(tx, spring), y = useSpring(ty, spring);
  const press = useSpring(tp, { stiffness: 190, damping: reduce ? 28 : 17 });
  const presence = useSpring(tseen, { stiffness: 7, damping: 5.5 });

  useEffect(() => {
    if (!document.createElement('canvas').getContext('webgl2')) return;
    setReady(true);
    x.jump(window.innerWidth * 0.68); tx.jump(window.innerWidth * 0.68);
    y.jump(window.innerHeight * 0.55); ty.jump(window.innerHeight * 0.55);
    let release, hide;
    const move = (e) => { tx.set(e.clientX); ty.set(e.clientY); tseen.set(1); };
    const down = (e) => {
      clearTimeout(release); clearTimeout(hide);
      touch.current = e.pointerType === 'touch';
      if (touch.current) { x.jump(e.clientX); y.jump(e.clientY); }
      move(e); tp.set(1);
    };
    const up = () => {
      release = setTimeout(() => tp.set(0), 200);
      if (touch.current) hide = setTimeout(() => tseen.set(0), 500);
    };
    const leave = () => tseen.set(0);
    const root = document.documentElement;
    const events = { pointermove: move, pointerdown: down, pointerup: up, pointercancel: up, blur: up };
    Object.entries(events).forEach(([n, f]) => window.addEventListener(n, f, { passive: true }));
    root.addEventListener('pointerleave', leave);
    return () => {
      Object.entries(events).forEach(([n, f]) => window.removeEventListener(n, f));
      root.removeEventListener('pointerleave', leave);
      clearTimeout(release); clearTimeout(hide);
    };
  }, [x, y, tx, ty, tp, tseen]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-canvas-bg text-canvas-text">
      {ready && (
        <div ref={stage} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
          <div ref={canvas} className="absolute inset-0 opacity-0">
            <Canvas orthographic dpr={[1, 1.5]} camera={{ position: [0, 0, 3000], near: 1, far: 6000 }}
              style={{ pointerEvents: 'none' }}>
              <hemisphereLight args={['#ffffff', '#111111', 1.1]} />
              <directionalLight position={[-0.7, 0.8, 1]} intensity={1.1} />
              <Suspense fallback={null}>
                <Hand reduce={reduce} layers={{ canvas, inverted, marks, stage }}
                  motion={{ x, y, press, presence, touch }} />
              </Suspense>
            </Canvas>
          </div>
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} ref={(el) => { marks.current[i] = el; }} className="absolute left-0 top-0 rounded-full opacity-0"
              style={{ background: 'radial-gradient(closest-side,#000c,#0005 45%,#0000)' }} />
          ))}
        </div>
      )}
      <style>{`
        [data-palm-inverted] * { color: #fff !important; border-color: currentColor !important; background-color: transparent !important; box-shadow: none !important; }
        [data-palm-inverted] [data-palm="solid"] { background-color: #fff !important; border-color: #fff !important; }
        [data-palm-inverted] [data-palm="solid"], [data-palm-inverted] [data-palm="solid"] * { color: #0b0b0c !important; }
        [data-palm-inverted] [data-palm="card"] { background-color: #050506 !important; border-color: #050506 !important; }
      `}</style>
      <div className="relative z-10">{children}</div>
      {ready && (
        // Visual copy only. Keep children presentational: they render twice.
        <div ref={inverted} data-palm-inverted inert aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 select-none text-white opacity-0 [clip-path:path('M0_0')]">
          {children}
        </div>
      )}
    </div>
  );
}
