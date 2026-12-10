'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { monogram } from '@/lib/site';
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

  const isActive = (href: string) => pathname === href;

  const handleNavClick = () => {
    playSound('select');
    setMobileOpen(false);
  };

  return (
    <>
      {/* Desktop sidebar — fixed on the left */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 border-r border-border bg-surface">
        <div className="flex flex-col h-full">
          {/* Logo / monogram */}
          <div className="flex items-center justify-between px-6 py-8 border-b border-border">
            <Link href="/" className="flex items-center gap-2" onClick={handleNavClick}>
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-border font-mono text-xs font-semibold text-accent">
                {monogram}
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-text">
                AG
              </span>
            </Link>
          </div>

          {/* Vertical nav links */}
          <nav className="flex-1 px-4 space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-mono transition-colors ${
                  isActive(item.href)
                    ? 'bg-accent/10 border border-accent text-accent'
                    : 'text-muted hover:bg-surface hover:text-text border-transparent'
                }`}
              >
                <span className="w-6 text-[10px] font-medium text-muted">
                  {item.number}
                </span>
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Footer area */}
          <div className="px-6 py-8 border-t border-border">
            <ThemeToggle />
            <p className="mt-4 text-[10px] font-mono text-muted">
              Abhijit Guragain
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-bg/95 backdrop-blur-sm flex flex-col"
          onClick={() => setMobileOpen(false)}
        >
          <div className="px-6 py-4 flex items-center justify-between border-b border-border">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-text">
              Menu
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="rounded-xl border border-border p-2 text-text hover:bg-surface"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex-1 px-6 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.href}
                onClick={handleNavClick}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-mono transition-colors text-muted hover:bg-surface hover:text-text"
              >
                <span className="w-6 text-[10px] font-medium text-muted">{item.number}</span>
                {item.name}
              </button>
            ))}
          </nav>
          <div className="px-6 py-6 border-t border-border">
            <ThemeToggle />
          </div>
        </div>
      )}

      {/* Mobile menu button */}
      <button
        className="lg:hidden fixed left-6 top-6 z-40 h-10 w-10 rounded-xl border border-border flex items-center justify-center text-text hover:bg-surface transition-colors"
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
