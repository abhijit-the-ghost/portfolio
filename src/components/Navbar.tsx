'use client';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, monogram } from '@/lib/site';
import ThemeToggle from '@/components/ThemeToggle';
import { playSound } from '@/lib/sound';

// Spec §4: flat bar, 1px border, no glassmorphism, 12px radius, mono small-caps labels.
const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => playSound('select');
  const handleMenuClick = () => {
    playSound('press');
    setMobileOpen((prev) => !prev);
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-border bg-surface">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-4 px-6">
        <a
          href="#hero"
          onClick={handleNavClick}
          className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-text"
          aria-label="AG — home"
        >
          {monogram}
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={handleNavClick}
              className="rounded-xl px-3 py-1.5 text-sm text-muted transition-colors hover:bg-bg hover:text-text"
            >
              {l.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <ThemeToggle />

          <button
            onClick={handleMenuClick}
            className="grid h-10 w-10 place-items-center rounded-xl border border-border text-text transition-colors hover:bg-bg md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-surface md:hidden">
          <div className="space-y-1 px-6 py-3">
            {navLinks.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => {
                  handleNavClick();
                  setMobileOpen(false);
                }}
                className="block rounded-xl px-3 py-2 text-sm text-text transition-colors hover:bg-bg"
              >
                {l.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
