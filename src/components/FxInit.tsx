'use client';

import { useEffect } from 'react';

// GSAP, ScrollTrigger and Lenis are loaded globally via deferred CDN scripts in
// layout.tsx (exactly as in sample.html). They are untyped at runtime, so we
// declare narrow shapes for the members we actually call — no `any` used.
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
}
interface GSAP {
  registerPlugin(plugin: object): void;
  timeline(vars?: GSAPVars): GSAPTimeline;
  to(targets: string | object, vars: GSAPVars): object;
  from(targets: string | object, vars: GSAPVars): object;
  fromTo(targets: string | object, fromVars: GSAPVars, toVars: GSAPVars): object;
  utils: {
    toArray(selector: string): Element[];
  };
  ticker: {
    add(fn: (time: number) => void): void;
    lagSmoothing(a: number, b?: number): void;
  };
}
interface LenisInstance {
  on(event: string, cb: (e: unknown) => void): void;
  raf(time: number): void;
  scrollTo(target: string, opts?: { offset?: number; duration?: number }): void;
}
interface LenisConstructor {
  new (opts?: { lerp?: number; wheelMultiplier?: number }): LenisInstance;
}

declare const gsap: GSAP;
declare const ScrollTrigger: { update: () => void };
declare const Lenis: LenisConstructor;

export default function FxInit() {
  useEffect(() => {
    if (typeof gsap === 'undefined' || typeof Lenis === 'undefined') {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    /* ---------- Smooth scroll (Lenis) ---------- */
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (!id || id.length <= 1) return;
        if (!document.querySelector(id)) return;
        e.preventDefault();
        lenis.scrollTo(id, { offset: -70, duration: 1.4 });
        const nav = document.getElementById('nav');
        nav?.classList.remove('menu-open');
      });
    });

    /* ---------- Preloader ---------- */
    const preCount = document.querySelector('.pre-count') as HTMLElement | null;
    const preFill = document.querySelector('.pre-bar-fill') as HTMLElement | null;
    const counter = { v: 0 };

    function startCounters() {
      document.querySelectorAll('[data-count]').forEach((el) => {
        const count = (el as HTMLElement).dataset.count;
        if (!count) return;
        const target = +count;
        gsap.fromTo(
          el,
          { textContent: 0 },
          {
            textContent: target,
            duration: 1.6,
            ease: 'power2.out',
            snap: { textContent: 1 },
          },
        );
      });
    }

    function heroIntro() {
      gsap
        .timeline()
        .to('.hero h1 .line span', {
          y: 0,
          duration: 1.1,
          stagger: 0.12,
          ease: 'power4.out',
        })
        .from('.hero-eyebrow', {
          opacity: 0,
          x: -30,
          duration: 0.8,
          ease: 'power3.out',
        }, '-=0.9')
        .from('.hero-sub', { opacity: 0, y: 24, duration: 0.8, ease: 'power3.out' }, '-=0.7')
        .from('.hero-actions .btn', {
          opacity: 0,
          y: 24,
          stagger: 0.1,
          duration: 0.7,
          ease: 'power3.out',
        }, '-=0.6')
        .from('.hero-stats .stat', {
          opacity: 0,
          y: 26,
          stagger: 0.09,
          duration: 0.7,
          ease: 'power3.out',
          onComplete: startCounters,
        }, '-=0.5')
        .from('.scroll-hint', { opacity: 0, duration: 0.8 }, '-=0.3');
    }

    const introTl = gsap.timeline();
    introTl
      .to('.pre-name span', { y: 0, duration: 0.9, ease: 'power4.out' })
      .to(counter, {
        v: 100,
        duration: 1.4,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (preCount) {
            preCount.textContent = Math.round(counter.v) + '%';
          }
          if (preFill) {
            preFill.style.width = counter.v + '%';
          }
        },
      }, '-=0.4')
      .to('.pre-name span', { y: '-110%', duration: 0.6, ease: 'power3.in' })
      .to('#preloader', { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '-=0.15')
      .set('#preloader', { display: 'none' })
      .add(heroIntro, '-=0.55');

    /* ---------- Scroll reveals ---------- */
    gsap.utils.toArray('.reveal').forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%' },
      });
    });

    /* ---------- Parallax orbs ---------- */
    gsap.utils.toArray('.orb').forEach((orb, i) => {
      gsap.to(orb, {
        yPercent: (i + 1) * 18,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5,
        },
      });
    });

    /* ---------- Scroll progress + nav scrolled state ---------- */
    const nav = document.getElementById('nav');
    const progress = document.getElementById('progressBar');
    window.addEventListener(
      'scroll',
      () => {
        nav?.classList.toggle('scrolled', window.scrollY > 40);
        const h = document.documentElement;
        const pct =
          (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
        if (progress) {
          progress.style.width = pct + '%';
        }
      },
      { passive: true },
    );

    /* ---------- Custom cursor ---------- */
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) {
      return;
    }
    let mx = innerWidth / 2;
    let my = innerHeight / 2;
    let rx = mx;
    let ry = my;
    addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
    });
    (function loop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      (dot as HTMLElement).style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
      (ring as HTMLElement).style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    })();

    document.querySelectorAll('a,button,.skill-card,.proj-visual,.chip').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        ring.classList.add('hovering');
      });
      el.addEventListener('mouseleave', () => {
        ring.classList.remove('hovering');
      });
    });

    /* ---------- Spotlight on skill cards ---------- */
    document.querySelectorAll('.skill-card').forEach((card) => {
      const c = card as HTMLElement;
      c.addEventListener('mousemove', (e) => {
        const me = e as MouseEvent;
        const r = c.getBoundingClientRect();
        c.style.setProperty('--mx', (me.clientX - r.left) + 'px');
        c.style.setProperty('--my', (me.clientY - r.top) + 'px');
      });
    });

    /* ---------- Marquee duplication ---------- */
    const marquee = document.getElementById('marquee');
    const track = marquee?.querySelector('.marquee-track');
    if (marquee && track) {
      marquee.appendChild(track.cloneNode(true));
    }

    /* ---------- Mobile menu ---------- */
    document.getElementById('burger')?.addEventListener('click', () => {
      nav?.classList.toggle('menu-open');
    });

    /* ---------- Magnetic buttons ---------- */
    document.querySelectorAll('.btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const me = e as MouseEvent;
        const r = btn.getBoundingClientRect();
        gsap.to(btn, {
          x: (me.clientX - r.left - r.width / 2) * 0.25,
          y: (me.clientY - r.top - r.height / 2) * 0.35,
          duration: 0.4,
        });
      });
      btn.addEventListener('mouseleave', () =>
        gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.4)' }),
      );
    });

    /* ---------- Section title char animation ---------- */
    document.querySelectorAll('.section-title').forEach((t) => {
      gsap.from(t, {
        opacity: 0,
        x: -40,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: t, start: 'top 88%' },
      });
    });
  }, []);

  return null;
}
