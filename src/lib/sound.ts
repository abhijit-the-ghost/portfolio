'use client';

import { createUISFX, type CueName } from 'uisfx';

// uisfx player singleton — created lazily on first play so it only runs in the
// browser (AudioContext / localStorage / matchMedia are unavailable in SSR).
let player: ReturnType<typeof createUISFX> | null = null;

function ensurePlayer() {
  if (player) return player;
  if (typeof window === 'undefined') return null;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saved = localStorage.getItem('portfolio-sfx');
  const enabled = saved !== null ? saved === 'true' : !reduced;

  player = createUISFX({
    pack: 'zen',
    enabled,
    // cooldown stops hover spam when the mouse sweeps across project cards.
    cooldownMs: 60,
  });

  return player;
}

export function playSound(cue: CueName) {
  const p = ensurePlayer();
  p?.play(cue);
}

export function setSoundEnabled(next: boolean) {
  const p = ensurePlayer();
  if (p) p.setEnabled(next);
  if (typeof window !== 'undefined') {
    localStorage.setItem('portfolio-sfx', String(next));
  }
}

export function isSoundEnabled() {
  return player?.isEnabled() ?? false;
}
