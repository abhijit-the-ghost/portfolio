import type { SkillGroup } from './types';

// Tiered per memory.md (owner-confirmed). The old 0–100 levels were dropped.
// Core = frontend stack the owner is confident in.
// Working knowledge = backend, scripting, DevOps — added Elysia, Express, MongoDB per owner.
export const skills: SkillGroup[] = [
  {
    tier: 'core',
    items: [
      'React',
      'TypeScript',
      'Next.js',
      'Tailwind CSS',
      'TanStack Query',
      'Zustand',
      'React Hook Form',
      'Zod',
    ],
  },
  {
    tier: 'working',
    items: [
      'JavaScript',
      'Vite',
      'Bun',
      'Node.js',
      'Python',
      'Django',
      'PostgreSQL',
      'Elysia',
      'Express',
      'MongoDB',
      'Git',
      'GitHub Actions',
      'NGINX',
    ],
  },
];
