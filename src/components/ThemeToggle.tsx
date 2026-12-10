'use client';

import { useCallback, useRef } from 'react';
import { flushSync } from 'react-dom';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import { playSound } from '@/lib/sound';

export default function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = useCallback(() => {
    playSound('press');
    const button = buttonRef.current;
    if (!button) return;

    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Browsers without View Transitions API, or users who prefer reduced motion,
    // get an instant theme switch — the animation is a bonus, never a requirement.
    if (typeof document.startViewTransition !== 'function' || isReduced) {
      toggle();
      return;
    }

    // Circle starts at the center of the toggle button (works for keyboard users too).
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    // Expose origin/radius as CSS custom properties so the keyframe animation
    // can reveal from wherever the toggle currently is.
    document.documentElement.style.setProperty('--reveal-x', `${x}px`);
    document.documentElement.style.setProperty('--reveal-y', `${y}px`);
    document.documentElement.style.setProperty('--reveal-r', `${Math.ceil(radius)}px`);

    const transition = document.startViewTransition(() => {
      // flushSync commits React state before the browser takes the "after" snapshot,
      // so the new theme (and new icon) is captured in the transition.
      flushSync(() => {
        toggle();
      });
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 450,
          easing: 'cubic-bezier(0.2, 0, 0, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      );
    }).catch(() => {
      // Transition was skipped; theme has already changed inside the callback.
    });
  }, [toggle]);

  const handleHover = () => {
    playSound('hover');
  };

  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches);

  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      onMouseEnter={handleHover}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      className={`w-10 h-10 rounded-xl border border-border flex items-center justify-center transition-colors duration-200 hover:bg-accent/10 focus:outline-none active:scale-[0.95] ${className ?? ''}`}
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}
