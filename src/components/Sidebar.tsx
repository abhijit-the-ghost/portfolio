'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState, useCallback } from 'react';
import ThemeToggle from '@/components/ThemeToggle';
import { playSound } from '@/lib/sound';

const menuItems = [
  { number: '01', name: 'Home', href: '/' },
  { number: '02', name: 'About', href: '/about' },
  { name: 'Skills', number: '03', href: '/skills' },
  { name: 'Projects', number: '04', href: '/projects' },
  { name: 'Experience', number: '05', href: '/experience' },
  { name: 'Contact', number: '06', href: '/contact' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = useCallback((href: string) => pathname === href, [pathname]);

  const handleNavClick = useCallback(() => {
    playSound('select');
    setMobileOpen(false);
  }, []);

  const handleHover = useCallback(() => {
    playSound('hover');
  }, []);

  return (
    <>
      {/* Desktop game-menu sidebar — fixed left, transparent, vertically centered */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[280px] items-start justify-center min-h-screen px-8">
        <nav className="w-full flex flex-col items-start space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onMouseEnter={handleHover}
              onClick={handleNavClick}
              className={`flex items-center gap-4 w-full rounded-2xl border border-transparent px-5 py-4 text-sm font-mono transition-all duration-200 ${
                isActive(item.href)
                  ? 'bg-accent/20 border-accent/50 text-accent shadow-[0_0_20px_rgba(34,211,238,0.15)]'
                  : 'text-muted hover:bg-surface hover:border-accent/40 hover:text-text hover:shadow-[0_0_15px_rgba(34,211,238,0.08)]'
              }`}
            >
              <span
                className={`w-8 text-[11px] font-bold transition-all duration-200 ${
                  isActive(item.href)
                    ? 'text-accent'
                    : 'text-muted'
                }`}
              >
                {item.number}
              </span>
              <span className="tracking-[0.15em]">{item.name}</span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Mobile overlay — full-screen game menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-bg/98 backdrop-blur-md flex flex-col"
          onClick={() => setMobileOpen(false)}
        >
          <div className="px-6 py-5 flex items-center justify-between border-b border-border">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-text">
              Menu
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="rounded-xl border border-border p-2 text-text hover:bg-surface transition-colors"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex-1 px-8 space-y-2.5">
            {menuItems.map((item) => (
              <button
                key={item.href}
                onMouseEnter={handleHover}
                onClick={handleNavClick}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl border border-transparent text-left text-sm font-mono transition-all duration-200 ${
                  isActive(item.href)
                    ? 'bg-accent/20 border-accent/50 text-accent shadow-[0_0_20px_rgba(34,211,238,0.15)]'
                    : 'text-muted hover:bg-surface hover:border-accent/40 hover:text-text hover:shadow-[0_0_15px_rgba(34,211,238,0.08)]'
                }`}
              >
                <span
                  className={`w-8 text-[11px] font-bold transition-all duration-200 ${
                    isActive(item.href) ? 'text-accent' : 'text-muted'
                  }`}
                >
                  {item.number}
                </span>
                {item.name}
              </button>
            ))}
          </nav>
          <div className="px-8 py-8 border-t border-border">
            <ThemeToggle className="w-10 h-10" />
          </div>
        </div>
      )}

      {/* Mobile menu button */}
      <button
        className="lg:hidden fixed left-6 top-6 z-40 h-10 w-10 rounded-xl border border-border flex items-center justify-center text-text hover:bg-surface hover:border-accent transition-all duration-200"
        onClick={() => {
          playSound('press');
          setMobileOpen(!mobileOpen);
        }}
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
    </>
  );
}
