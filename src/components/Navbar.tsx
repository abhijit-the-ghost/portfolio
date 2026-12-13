'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { Briefcase, Check, FileDown, FolderKanban, Mail, User } from 'lucide-react';
import { BrandMarkIcon } from '@/assets/icons';
import ThemeToggle from '@/components/ThemeToggle';

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'personal-projects', label: 'Personal' },
  { id: 'contact', label: 'Contact' },
];

type MobileTab = {
  id: string;
  label: string;
  href: string;
  Icon: typeof User;
};

const leftMobileTabs: MobileTab[] = [
  { id: 'about', label: 'About', href: '/#about', Icon: User },
  { id: 'experience', label: 'Experience', href: '/#experience', Icon: Briefcase },
];

const rightMobileTabs: MobileTab[] = [
  { id: 'projects', label: 'Projects', href: '/#projects', Icon: FolderKanban },
  { id: 'contact', label: 'Contact', href: '/#contact', Icon: Mail },
];

function mapSectionToMobileTab(sectionId: string): string {
  if (sectionId === 'skills') return 'about';
  if (sectionId === 'personal-projects' || sectionId === 'education') return 'projects';
  return sectionId;
}

const tabSpring = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 34,
  mass: 0.75,
};

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>('');
  const [cvDownloaded, setCvDownloaded] = useState(false);
  const isLockedRef = useRef<boolean>(false);
  const lockTimerRef = useRef<number | undefined>(undefined);
  const cvTimerRef = useRef<number | undefined>(undefined);
  const pathname = usePathname();

  useEffect(() => {
    return () => {
      if (lockTimerRef.current) {
        window.clearTimeout(lockTimerRef.current);
      }
      if (cvTimerRef.current) {
        window.clearTimeout(cvTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (pathname !== '/') return;

    const sectionIds = [...navLinks.map((l) => l.id), 'education'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const updateActive = () => {
      if (isLockedRef.current) return;

      const marker = window.scrollY + window.innerHeight * 0.36;
      if (window.scrollY < 140) {
        setActiveId('');
        return;
      }

      // When scrolled to the very bottom, ensure Contact activates cleanly
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        setActiveId('contact');
        return;
      }

      let current = '';
      for (const section of sections) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [pathname]);

  const resolvedDesktopActive =
    pathname.startsWith('/projects')
      ? 'personal-projects'
      : pathname !== '/'
        ? pathname.slice(1)
        : activeId;

  const resolvedMobileActive = mapSectionToMobileTab(resolvedDesktopActive);

  const handleNavTap = (id: string) => {
    isLockedRef.current = true;
    if (lockTimerRef.current) {
      window.clearTimeout(lockTimerRef.current);
    }
    lockTimerRef.current = window.setTimeout(() => {
      isLockedRef.current = false;
    }, 850);
    setActiveId(id);
  };

  const handleCvTap = () => {
    setCvDownloaded(true);
    if (cvTimerRef.current) {
      window.clearTimeout(cvTimerRef.current);
    }
    cvTimerRef.current = window.setTimeout(() => {
      setCvDownloaded(false);
    }, 1600);
  };

  const renderMobileTab = ({ id, label, href, Icon }: MobileTab) => {
    const isActive = resolvedMobileActive === id;
    return (
      <Link
        key={id}
        href={href}
        onClick={() => handleNavTap(id)}
        className={`mobile-dock-item${isActive ? ' active' : ''}`}
        aria-current={isActive ? 'page' : undefined}
      >
        <span className="mobile-dock-icon-wrap">
          {isActive && (
            <motion.span
              layoutId="mobile-dock-pill"
              className="mobile-dock-pill"
              transition={tabSpring}
            />
          )}
          <motion.span
            className="mobile-dock-icon"
            animate={{ scale: isActive ? 1.1 : 1, y: isActive ? -1 : 0 }}
            whileTap={{ scale: 0.88 }}
            transition={{ duration: 0.18 }}
          >
            <Icon size={19} strokeWidth={isActive ? 2.2 : 1.75} aria-hidden="true" />
          </motion.span>
        </span>
        <span className="mobile-dock-label">{label}</span>
      </Link>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Top Bar (Desktop full nav; Mobile slim brand + theme switcher) */}
      <nav id="nav" aria-label="Primary navigation">
        <Link
          href="/#top"
          className="logo"
          onClick={() => handleNavTap('')}
        >
          <BrandMarkIcon width={26} height={26} />
          <span>
            abhijit<em>.dev</em>
          </span>
        </Link>

        <ul className="nav-links">
          {navLinks.map((l) => {
            const isActive = resolvedDesktopActive === l.id;
            return (
              <li key={l.id}>
                <Link
                  href={`/#${l.id}`}
                  className={isActive ? 'active' : undefined}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavTap(l.id)}
                >
                  <span>{l.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-underline"
                      className="nav-active-bar"
                      transition={tabSpring}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="nav-actions">
          <a
            href="/cv/Abhijit_Guragain_Resume.pdf"
            download="Abhijit_Guragain_Resume.pdf"
            className="nav-cv"
          >
            <FileDown size={14} strokeWidth={1.8} aria-hidden="true" />
            <span>CV</span>
          </a>
          <ThemeToggle />
        </div>

        <div className="nav-mobile-controls">
          <ThemeToggle />
        </div>
      </nav>

      {/* Instagram-style Mobile Bottom Navigation Dock with centered circular Download CV */}
      <nav className="mobile-dock" aria-label="Mobile navigation">
        <div className="mobile-dock-inner">
          {leftMobileTabs.map(renderMobileTab)}

          <div className="mobile-dock-center">
            <motion.a
              href="/cv/Abhijit_Guragain_Resume.pdf"
              download="Abhijit_Guragain_Resume.pdf"
              onClick={handleCvTap}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              transition={tabSpring}
              className={`mobile-cv-fab${cvDownloaded ? ' downloaded' : ''}`}
              aria-label="Download CV"
            >
              {cvDownloaded ? (
                <Check size={21} strokeWidth={2.4} aria-hidden="true" />
              ) : (
                <FileDown size={21} strokeWidth={2.1} aria-hidden="true" />
              )}
            </motion.a>
            <span className="mobile-dock-label mobile-cv-label">
              {cvDownloaded ? 'Saved' : 'CV'}
            </span>
          </div>

          {rightMobileTabs.map(renderMobileTab)}
        </div>
      </nav>
    </MotionConfig>
  );
}
