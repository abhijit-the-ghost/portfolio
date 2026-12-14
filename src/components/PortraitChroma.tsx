'use client';

import { useCallback, useEffect, useMemo, useRef } from 'react';
import Image from 'next/image';

// Chroma-grid portrait: monochrome image with a grid of coloured cells that
// light up near the cursor on hover (reactbits chroma-grid style).
const COLS = 10;
const ROWS = 7;
const PALETTE = ['#e09f3e', '#2dd4bf', '#ebb158', '#2dd4bf', '#e09f3e'];

export default function PortraitChroma({
  src,
  alt,
  width = 640,
  height = 800,
  className,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const cellsRef = useRef<HTMLDivElement[]>([]);
  const centers = useMemo(() => {
    const out: { x: number; y: number; color: string }[] = [];
    const cw = 100 / COLS;
    const ch = 100 / ROWS;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        out.push({
          x: (c + 0.5) * cw,
          y: (r + 0.5) * ch,
          color: PALETTE[(r * COLS + c) % PALETTE.length],
        });
      }
    }
    return out;
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    let rafId = 0;
    const cancel = () => cancelAnimationFrame(rafId);

    const onMove = (e: MouseEvent) => {
      cancel();
      rafId = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * 100;
        const py = ((e.clientY - rect.top) / rect.height) * 100;
        const radius = 26; // percent units, matches center coordinate space
        cellsRef.current.forEach((cell, i) => {
          const d = Math.hypot(px - centers[i].x, py - centers[i].y);
          const opacity = d < radius ? Math.max(0, 1 - d / radius) : 0;
          cell.style.opacity = String(opacity);
          cell.style.filter = opacity > 0 ? 'blur(1px) brightness(1.3)' : 'none';
        });
      });
    };

    const onLeave = () => {
      cancel();
      cellsRef.current.forEach((cell) => {
        cell.style.opacity = '0';
        cell.style.filter = 'none';
      });
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      cancel();
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [centers]);

  const cellStyle = useCallback(
    (i: number) => {
      const cw = 100 / COLS;
      const ch = 100 / ROWS;
      const r = Math.floor(i / COLS);
      const c = i % COLS;
      return {
        left: `${c * cw}%`,
        top: `${r * ch}%`,
        width: `${cw}%`,
        height: `${ch}%`,
        backgroundColor: centers[i]?.color ?? 'transparent',
        opacity: 0,
        pointerEvents: 'none' as const,
      };
    },
    [centers],
  );

  return (
    <div ref={wrapRef} className={`hero-portrait-wrap ${className ?? ''}`}>
      <div className="hero-portrait-card">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority
          className="hero-portrait-img"
        />
        <div
          className="chroma-grid"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            gridTemplateColumns: `repeat(${COLS}, 1fr)`,
            gridTemplateRows: `repeat(${ROWS}, 1fr)`,
          }}
        >
          {centers.map((_, i) => (
            <div
              key={i}
              ref={(el) => {
                if (el) cellsRef.current[i] = el;
              }}
              style={cellStyle(i)}
              className="chroma-cell"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
