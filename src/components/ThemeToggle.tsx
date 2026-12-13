'use client';

import { useCallback, useRef, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

const emptySubscribe = () => () => {};
const hydrated = () => true;
const notHydrated = () => false;

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const mounted = useSyncExternalStore(emptySubscribe, hydrated, notHydrated);

  const handleClick = useCallback(() => {
    const button = buttonRef.current;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!button || typeof document.startViewTransition !== 'function' || isReduced) {
      toggle();
      return;
    }

    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    // Disable CSS property transitions during the View Transition snapshot so
    // ::view-transition-new(root) captures final theme colors immediately.
    const root = document.documentElement;
    root.classList.add('theme-switching');

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        toggle();
      });
    });

    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
          },
          {
            duration: 550,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'both',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      })
      .catch(() => {});

    transition.finished.finally(() => {
      root.classList.remove('theme-switching');
    });
  }, [toggle]);

  const isDark = !mounted || theme === 'dark';

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleClick}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={!isDark}
      className="theme-btn"
    >
      {isDark ? <Sun size={16} strokeWidth={1.8} /> : <Moon size={16} strokeWidth={1.8} />}
    </button>
  );
}
