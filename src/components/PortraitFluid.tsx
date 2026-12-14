'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

// PortraitFluid — black & white hero portrait by default. A fluid circular
// "spotlight" follows the cursor and reveals the colour image underneath
// (lando-norris.com style hover reveal).
export default function PortraitFluid({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: -100, y: -100 }); // off-screen = full grayscale

  const onMove = useCallback(
    (e: MouseEvent) => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setPos({
        x: ((e.clientX - r.left) / r.width) * 100,
        y: ((e.clientY - r.top) / r.height) * 100,
      });
    },
    [],
  );

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', () => setPos({ x: -100, y: -100 }));
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', () => setPos({ x: -100, y: -100 }));
    };
  }, [onMove]);

  return (
    <div
      ref={wrapRef}
      className={`portrait-wrap ${className ?? ''}`}
      style={{
        '--mx': `${pos.x}%`,
        '--my': `${pos.y}%`,
      } as React.CSSProperties}
    >
      <div className="portrait-color" style={{ backgroundImage: `url(${src})` }} />
      <div className="portrait-gray" style={{ backgroundImage: `url(${src})` }} />
    </div>
  );
}
