import type { CaseStudy } from './types';
import lofiDigitalClock from './case-studies/lofi-digital-clock.json';
import aninfo from './case-studies/aninfo.json';
import dsaVisualization from './case-studies/dsa-visualization.json';

// Case-study notes per project. Each file is a copy of the owner's phase-8 template; every
// value still marked TODO(owner) is filtered out at render time (AGENTS.md §8 — owner
// decision 2026-12-01: hide unfinished sections; filling JSON with real content re-enables them).
// Stack and links are NOT duplicated here — they come from src/content/projects.ts.
const caseStudies: Record<string, CaseStudy> = {
  'lofi-digital-clock': lofiDigitalClock,
  aninfo,
  'dsa-visualization': dsaVisualization,
};

export function caseStudyFor(slug: string): CaseStudy | undefined {
  return caseStudies[slug];
}
