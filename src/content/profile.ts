import type { Profile } from './types';

// Content copied verbatim from the old site (legacy/src/lib/site.js + legacy/src/data/site.js,
// merged). Marketing wording kept as supplied — see open questions in PROGRESS.md / Q5.

export const profile: Profile = {
  name: 'Abhijit Guragain',
  title: 'Frontend Engineer @Insight Workshop',
  // Same owner-supplied words as the old pipe-separated headline, split into hierarchy:
  // role (strong) → stack (mono) → focus (muted). Nothing added or removed.
  headline: {
    role: 'Frontend Engineer @Insight Workshop',
    stack: 'React, TypeScript, Tailwind',
    focus:
      'Clean UI/UX Systems, Lightweight State (Zustand), & Maintainable Web Architectures',
  },
  location: 'Kathmandu, Nepal',
  email: 'abhijitguragain546@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/abhijit-the-ghost/' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/abhijit-guragain/' },
    { label: 'Instagram', href: 'https://instagram.com/ig_abhijit.4/' },
    { label: 'YouTube', href: 'https://youtube.com/@abhijitguragain8639' },
    { label: 'CodePen', href: 'https://codepen.io/Abhijit-Guragain-the-lessful' },
  ],
};

// Short bio carried over from legacy/src/data/site.js (kept; Profile type has no field for it).
export const bioShort =
  'Frontend Engineer with 3+ years building web apps — React, TypeScript, Tailwind, Zustand, TanStack Query.';
