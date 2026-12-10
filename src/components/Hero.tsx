'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';
import { profile } from '@/content/profile';
import { playSound } from '@/lib/sound';

const Hero = () => {
  // Mouse-following ambient glow for cinematic interactivity
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 25 });
  const halfW = typeof window !== 'undefined' ? window.innerWidth / 2 : 0;
  const halfH = typeof window !== 'undefined' ? window.innerHeight / 2 : 0;
  const glowX = useTransform(springX, (x) => x - halfW);
  const glowY = useTransform(springY, (y) => y - halfH);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY]);

  const handleButtonHover = () => playSound('hover');
  const handleButtonPress = () => playSound('press');

  return (
    <section
      id="hero"
      className="relative overflow-hidden px-6 pt-24 pb-32 md:pt-40 md:pb-40 min-h-[100dvh] flex items-center justify-center"
    >
      {/* Cinematic ambient glow that softly follows the cursor */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent/8 blur-[140px] rounded-full"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center text-center gap-8">
        {/* Calligraphy name — the hero focal point */}
        <motion.h1
          initial={{ opacity: 0, y: 40, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
          className={`font-dancing-script text-[clamp(3.5rem,14vw,7rem)] text-text leading-[1.05] select-none`}
        >
          {profile.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="mt-6 max-w-2xl text-lg leading-[1.7] text-muted"
        >
          {profile.headline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="mt-12 flex flex-col sm:flex-row items-center gap-5"
        >
          <a
            href="#projects"
            onMouseEnter={handleButtonHover}
            onClick={handleButtonPress}
            className="inline-flex h-13 items-center justify-center rounded-2xl bg-accent px-10 text-sm font-semibold text-[#0B0F14] transition-colors duration-200 hover:bg-accent/90 active:scale-[0.96] focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            View Work
          </a>
          <a
            href="#contact"
            onMouseEnter={handleButtonHover}
            onClick={handleButtonPress}
            className="inline-flex h-13 items-center justify-center rounded-2xl border border-border px-10 text-sm font-semibold text-text transition-colors duration-200 hover:border-accent hover:text-accent active:scale-[0.96] focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Download CV
          </a>
        </motion.div>

        {/* Subtle location line without icon */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="mt-8 text-xs font-mono uppercase tracking-[0.3em] text-muted"
        >
          Based in {profile.location}
        </motion.p>
      </div>
    </section>
  );
};

export default Hero;
