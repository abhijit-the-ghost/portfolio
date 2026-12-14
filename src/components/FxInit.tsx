'use client';

import { useEffect } from 'react';

type GSAPVars = Record<string, unknown>;

interface GSAPTimeline {
  to(targets: string | object, vars: GSAPVars, position?: string | number): GSAPTimeline;
  from(targets: string | object, vars: GSAPVars, position?: string | number): GSAPTimeline;
  fromTo(
    targets: string | object,
    fromVars: GSAPVars,
    toVars: GSAPVars,
    position?: string | number,
  ): GSAPTimeline;
  set(targets: string | object, vars: GSAPVars): GSAPTimeline;
  add(callback: () => void, position?: string | number): GSAPTimeline;
  kill(): void;
}

interface GSAP {
  registerPlugin(plugin: object): void;
  timeline(vars?: GSAPVars): GSAPTimeline;
  to(targets: string | object, vars: GSAPVars): { kill?: () => void };
  from(targets: string | object, vars: GSAPVars): { kill?: () => void };
  fromTo(
    targets: string | object,
    fromVars: GSAPVars,
    toVars: GSAPVars,
  ): { kill?: () => void };
  utils: {
    toArray(selector: string): Element[];
  };
  ticker: {
    add(fn: (time: number) => void): void;
    remove(fn: (time: number) => void): void;
    lagSmoothing(a: number, b?: number): void;
  };
  context(fn: () => void): { revert(): void };
}

interface ScrollTriggerPlugin {
  update: () => void;
}

interface LenisInstance {
  on(event: string, cb: (e: unknown) => void): void;
  raf(time: number): void;
  scrollTo(target: string, opts?: { offset?: number; duration?: number }): void;
  destroy?: () => void;
}

interface LenisConstructor {
  new (opts?: { lerp?: number; wheelMultiplier?: number }): LenisInstance;
}

declare global {
  interface Window {
    gsap?: GSAP;
    ScrollTrigger?: ScrollTriggerPlugin;
    Lenis?: LenisConstructor;
  }
}

function revealFallback() {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    preloader.style.display = 'none';
  }
  document.querySelectorAll<HTMLElement>('.hero h1 .line > span').forEach((el) => {
    el.style.transform = 'translateY(0)';
  });
  document.querySelectorAll<HTMLElement>(
    '.hero h1 .line > span, .hero-eyebrow, .hero-sub, .hero-actions .btn, .hero-portrait-wrap, .hero-stats .stat',
  ).forEach((el) => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
  document.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    if (el.dataset.count) {
      el.textContent = el.dataset.count;
    }
  });
}

export default function FxInit() {
  useEffect(() => {
    let cancelled = false;
    let pollTimer: number | undefined;
    let fallbackTimer: number | undefined;
    let lenis: LenisInstance | undefined;
    let tickerFn: ((t: number) => void) | undefined;
    let ctx: { revert(): void } | undefined;
    const cleanups: Array<() => void> = [];

    // Clone marquee track once
    const marquee = document.getElementById('marquee');
    const track = marquee?.querySelector('.marquee-track');
    if (marquee && track && !marquee.dataset.cloned) {
      marquee.dataset.cloned = 'true';
      marquee.appendChild(track.cloneNode(true));
    }

    // Nav scrolled state
    const nav = document.getElementById('nav');
    const onScroll = () => {
      nav?.classList.toggle('scrolled', window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    cleanups.push(() => window.removeEventListener('scroll', onScroll));

    // Reduced motion users get instant visibility
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      revealFallback();
      return () => {
        cleanups.forEach((fn) => fn());
      };
    }

    // Fail-safe if CDN scripts are slow or blocked offline
    fallbackTimer = window.setTimeout(() => {
      if (!window.gsap || !window.ScrollTrigger) {
        revealFallback();
      }
    }, 1500);

    const initGsap = () => {
      const gsapRef = window.gsap;
      const scrollTriggerRef = window.ScrollTrigger;
      const lenisCtor = window.Lenis;
      if (!gsapRef || !scrollTriggerRef) return false;

      const gsap = gsapRef;
      const ScrollTrigger = scrollTriggerRef;

      if (fallbackTimer) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = undefined;
      }

      gsap.registerPlugin(ScrollTrigger);

      // Smooth scroll (Lenis)
      if (lenisCtor) {
        lenis = new lenisCtor({ lerp: 0.09, wheelMultiplier: 1 });
        lenis.on('scroll', () => {
          ScrollTrigger.update();
        });
        tickerFn = (t: number) => lenis?.raf(t * 1000);
        gsap.ticker.add(tickerFn);
        gsap.ticker.lagSmoothing(0);
      }

      // Smooth anchor links
      document.querySelectorAll<HTMLAnchorElement>('a[href*="#"]').forEach((a) => {
        const onAnchorClick = (e: MouseEvent) => {
          const url = new URL(a.href, window.location.origin);
          if (url.pathname !== window.location.pathname) return;
          const id = url.hash;
          if (!id || id.length <= 1) return;
          const target = document.querySelector(id);
          if (!target) return;
          e.preventDefault();
          if (lenis) {
            lenis.scrollTo(id, { offset: -70, duration: 1.2 });
          } else {
            target.scrollIntoView({ behavior: 'smooth' });
          }
          nav?.classList.remove('menu-open');
        };
        a.addEventListener('click', onAnchorClick);
        cleanups.push(() => a.removeEventListener('click', onAnchorClick));
      });

      ctx = gsap.context(() => {
        function startCounters() {
          document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
            const count = el.dataset.count;
            if (!count) return;
            const target = +count;
            gsap.fromTo(
              el,
              { textContent: 0 },
              {
                textContent: target,
                duration: 1.2,
                ease: 'power2.out',
                snap: { textContent: 1 },
              },
            );
          });
        }

        function heroIntro() {
          gsap
            .timeline()
            .to('.hero h1 .line > span', {
              y: 0,
              duration: 0.85,
              stagger: 0.1,
              ease: 'power3.out',
            })
            .to('.hero-eyebrow', { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, '-=0.7')
            .to('.hero-sub', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.55')
            .to(
              '.hero-actions .btn',
              { opacity: 1, y: 0, stagger: 0.08, duration: 0.55, ease: 'power3.out' },
              '-=0.45',
            )
            .to(
              '.hero-portrait-wrap',
              { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' },
              '-=0.55',
            )
            .to(
              '.hero-stats .stat',
              {
                opacity: 1,
                y: 0,
                stagger: 0.07,
                duration: 0.55,
                ease: 'power3.out',
                onComplete: startCounters,
              },
              '-=0.45',
            );
        }

        const hasHero = Boolean(document.querySelector('.hero'));
        const preloader = document.getElementById('preloader');
        if (preloader && getComputedStyle(preloader).display !== 'none') {
          const tl = gsap
            .timeline()
            .to('.pre-name > span', {
              y: 0,
              opacity: 1,
              duration: 0.55,
              ease: 'power3.out',
            })
            .to('.pre-name > span', {
              opacity: 0,
              duration: 0.4,
              ease: 'power2.out',
              delay: 0.25,
            })
            .set('#preloader', { pointerEvents: 'none' })
            .to(
              '#preloader',
              {
                opacity: 0,
                duration: 0.45,
                ease: 'power2.out',
              },
              '-=0.2',
            )
            .set('#preloader', { display: 'none' });
          if (hasHero) {
            tl.add(heroIntro, '-=0.35');
          }
        } else if (hasHero) {
          heroIntro();
        }

        // Scroll reveals
        gsap.utils.toArray('.reveal').forEach((el) => {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' },
          });
        });
      });

      return true;
    };

    if (!initGsap()) {
      pollTimer = window.setInterval(() => {
        if (cancelled) return;
        if (initGsap() && pollTimer) {
          window.clearInterval(pollTimer);
          pollTimer = undefined;
        }
      }, 50);
    }

    return () => {
      cancelled = true;
      if (pollTimer) window.clearInterval(pollTimer);
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
      if (tickerFn && window.gsap) {
        window.gsap.ticker.remove(tickerFn);
      }
      lenis?.destroy?.();
      ctx?.revert();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
