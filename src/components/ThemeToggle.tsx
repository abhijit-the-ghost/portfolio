'use client';

import { useCallback } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

export default function ThemeToggle() {
  const { theme, toggle, setIsTransitioning, setClickPosition } = useTheme();

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      // Record click position so the circle grows from the toggle button
      setClickPosition({ x: e.clientX, y: e.clientY });
      setIsTransitioning(true);
      toggle();
      // End transition after the circle animation completes
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        setClickPosition(null);
      }, 800);
      return () => clearTimeout(timer);
    },
    [toggle, setIsTransitioning, setClickPosition]
  );

  const isDark = theme === 'dark' || (theme === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  return (
    <button
      onClick={handleClick}
      onMouseUp={() => {}}
      aria-label="Toggle theme"
      className="w-10 h-10 rounded-xl border border-border flex items-center justify-center transition-colors duration-200 hover:bg-accent/10 focus:outline-none active:scale-[0.95]"
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}
