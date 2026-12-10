'use client';

import { useTheme } from '@/components/ThemeProvider';
import Antigravity from '@/components/Antigravity';

// Theme-aware color palettes so particles stay visible on both light and dark.
const darkColors = ['#5227FF', '#FF9FFC', '#B497CF'];
const lightColors = ['#4C1D95', '#DB2777', '#7C3AED'];

export default function AntigravityBackground({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  return (
    <Antigravity
      className={className}
      style={{ ...style, zIndex: 0 }}
      count={1200}
      magnetRadius={9}
      ringRadius={7}
      particleSize={0.9}
      particleVariance={1}
      waveAmplitude={1}
      waveCount={3}
      waveSpeed={0.4}
      rotationSpeed={0.1}
      pulseSpeed={3}
      depthFactor={1}
      ambient={0.25}
      opacity={isDark ? 0.9 : 0.6}
      particleShape="capsule"
      fieldStrength={10}
      colorMode="conic"
      colorSpeed={0.03}
      autoAnimate={true}
      interactive={true}
      clickBurst={true}
      intro={true}
      lightMode={!isDark}
      colors={isDark ? darkColors : lightColors}
    />
  );
}
