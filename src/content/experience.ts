import type { ExperienceItem } from './types';

// All project names are real and confirmed OK to use publicly by the owner.
// Bullets follow verb + what + result; no marketing words unless the owner supplied them.
export const experience: ExperienceItem[] = [
  {
    company: 'Insight Workshop',
    role: 'Frontend Web Developer',
    start: 'Mar 2023',
    end: 'Present',
    location: 'Bhanimandal-04 Lalitpur',
    projects: [
      {
        name: 'LearnWithSpark',
        bullets: [
          'Created and deployed a multi-tenant learning management system at learnwithspark.com.',
          'Fixed wildcard SSL issues with Certbot, connecting the platform to Cloudflare.',
          'Integrated the Zoom Web SDK into the LMS.',
          'Built a maintainable admin panel with a professional dashboard and chart libraries.',
        ],
      },
      {
        name: 'LevelUp',
        bullets: [
          'Worked on design-to-code transformation for levelup.com.np, a code learning platform.',
          'Built a pixel-perfect responsive reference implementation from provided designs.',
          'Implemented a responsive YouTube-recommendation-badge-style playlist in the learning platform.',
        ],
      },
      {
        name: 'NASSUSA',
        bullets: [
          'Created Django templates for nassusa.org, a Django-based organization website.',
          'Built the contact page, donation page, and latest work page showcasing contributions.',
        ],
      },
      {
        name: 'Northstar School',
        bullets: [
          'Created and deployed the full frontend of northstar.edu.np — marketing and admin pages.',
          'Built the admin page handling payroll, financials, student, teacher, staff, and result management.',
        ],
      },
      {
        name: 'Siddhartha Model School',
        bullets: [
          'Developed and deployed the marketing website at siddharthamodel.edu.np.',
        ],
      },
      {
        name: 'LISDR (Landless and Informal Settler Digital Registry)',
        bullets: [
          'Handled frontend development on lisdr.opmcm.gov.np, a Nepal government portal.',
          'Resolved merge conflicts and wrote validation and schemas for all forms and nested forms.',
        ],
      },
    ],
  },
];
