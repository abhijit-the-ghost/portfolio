'use client';

import { motion } from 'framer-motion';
import { profile } from '@/content/profile';

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative z-10 flex items-center justify-center min-h-[100dvh] w-full overflow-hidden"
    >
      {/* Calligraphy name — centered, full focus */}
      <motion.h1
        initial={{ opacity: 0, y: 40, rotateX: 10 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
        className={`font-dancing-script text-[clamp(3.5rem,14vw,7rem)] text-text leading-[1.05] text-center select-none`}
      >
        {profile.name}
      </motion.h1>
    </section>
  );
};

export default Hero;
