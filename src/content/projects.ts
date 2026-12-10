import type { Project } from './types';

// Source of truth for project data. Kept consistent with src/content/projects.json
// (owner-edited). `role` did not exist on the old site -> TODO(owner). Slugs are
// derived from project names for /projects/[slug].
// NOTE: Aninfo's `github` link in the old site points at the lofi-digital-clock repo — copied
// verbatim, flagged TODO(owner); likely a paste error, not corrected here.

export const projects: Project[] = [
  {
    slug: 'dsa-visualization',
    title: 'DSA Visualization',
    summary:
      'A browser-based workspace for learning data structures and algorithms through interactive visual explanations.',
    role: 'TODO(owner): your role on this project',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'DaisyUI'],
    status: 'live',
    featured: true,
    links: {
      live: 'https://dsa-visualization-delta.vercel.app/',
      code: 'https://github.com/abhijit-the-ghost/dsa-visualization',
    },
    image: {
      src: 'https://picsum.photos/seed/dsa-visualization/800/600',
      alt: 'DSA Visualization project screenshot',
    },
  },
  {
    slug: 'lofi-digital-clock',
    title: 'Lofi Digital Clock',
    summary:
      'A lofi-themed digital clock that changes theme based on time of day.',
    role: 'TODO(owner): your role on this project',
    stack: ['React', 'Tailwind CSS'],
    status: 'live',
    featured: true,
    links: {
      live: 'https://abhijit-the-ghost.github.io/lofi-digital-clock',
      code: 'https://github.com/abhijit-the-ghost/lofi-digital-clock',
    },
    image: {
      src: 'https://picsum.photos/seed/lofi-clock/800/600',
      alt: 'Lofi Digital Clock project screenshot',
    },
  },
  {
    slug: 'TODO(owner): slug',
    title: 'TODO(owner): project title',
    summary: 'TODO(owner): one sentence what this project does',
    role: 'TODO(owner): your role',
    stack: [],
    status: 'in-progress',
    featured: false,
    links: {
      live: undefined,
      code: 'https://github.com/abhijit-the-ghost/',
      codepen: 'https://codepen.io/Abhijit-Guragain-the-lessful/',
    },
    image: {
      src: 'https://picsum.photos/seed/todo/800/600',
      alt: 'TODO(owner): project screenshot',
    },
  },
];
