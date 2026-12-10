'use client';

import { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  setTheme: (next: Theme) => void;
  toggle: () => void;
  isTransitioning: boolean;
  setIsTransitioning: (v: boolean) => void;
  clickPosition: { x: number; y: number } | null;
  setClickPosition: (pos: { x: number; y: number } | null) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark' || saved === 'system') {
        return saved;
      }
    }
    return 'system';
  });
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [clickPosition, setClickPosition] = useState<{ x: number; y: number } | null>(null);

  const resolvedTheme = useMemo(() => {
    if (theme === 'system') {
      if (typeof window === 'undefined') return 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return theme;
  }, [theme]);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('portfolio-theme', next);
    }
  }, []);

  const toggle = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === 'light' ? 'dark' : prev === 'dark' ? 'light' : 'light';
      if (typeof window !== 'undefined') {
        localStorage.setItem('portfolio-theme', next);
      }
      return next;
    });
  }, []);

  // Apply data-theme on html element
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', resolvedTheme);
    }
  }, [resolvedTheme]);

  // Listen for system theme changes
  useEffect(() => {
    if (typeof window === 'undefined' || theme !== 'system') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => {
      document.documentElement.setAttribute('data-theme', resolvedTheme);
    };
    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }, [theme, resolvedTheme]);

  // Apply click position as CSS custom properties on the html element so the
  // theme-transition overlay can grow from the toggle button location.
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const html = document.documentElement;
    if (clickPosition) {
      html.style.setProperty('--tt-x', `${clickPosition.x}px`);
      html.style.setProperty('--tt-y', `${clickPosition.y}px`);
    } else {
      html.style.removeProperty('--tt-x');
      html.style.removeProperty('--tt-y');
    }
  }, [clickPosition]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        resolvedTheme,
        setTheme,
        toggle,
        isTransitioning,
        setIsTransitioning,
        clickPosition,
        setClickPosition,
      }}
    >
      {children}
      {/* Theme transition overlay — growing circle expands from the toggle button */}
      <div
        id="theme-transition"
        className={`theme-transition ${isTransitioning ? 'expand' : ''}`}
        aria-hidden="true"
      />
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
