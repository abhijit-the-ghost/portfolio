'use client';

import { motion } from 'framer-motion';
import { profile } from '@/content/profile';

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative z-10 flex items-center justify-center min-h-[100dvh] w-full overflow-hidden"
    >
      {/* Pixelated name — centered both vertically and horizontally relative to the window */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
        className={`font-pixel text-[clamp(2.5rem,12vw,6rem)] text-text leading-[1] text-center select-none tracking-wider`}
      >
        {profile.name}
      </motion.h1>
    </section>
  );
};

export default Hero;
