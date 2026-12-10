'use client';

import { useEffect } from 'react';
import { setSoundEnabled } from '@/lib/sound';

// Mount-once sound state sync: honours prefers-reduced-motion changes and
// persists the on/off choice in localStorage. Mounted once at the top of the page.
export default function SoundProvider() {
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => {
      setSoundEnabled(!media.matches);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return null;
}
