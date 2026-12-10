export type Project = {
  slug: string;
  title: string;
  summary: string;
  description?: string;
  role: string;
  stack: string[];
  status: 'live' | 'private' | 'in-progress';
  featured: boolean;
  links: { live?: string; code?: string; codepen?: string };
  image?: { src: string; alt: string };
};

export type SkillGroup = {
  tier: 'core' | 'working';
  items: string[];
};

export type ExperienceItem = {
  company: string;
  role: string;
  start: string;
  end: string | 'Present';
  location: string;
  projects: { name: string; bullets: string[] }[];
};

export type Profile = {
  name: string;
  title: string;
  headline: string;
  about: string;
  location: string;
  email: string;
  phone: string;
  links: { label: string; href: string }[];
};

export type CaseStudyDecision = {
  title: string;
  decision: string;
  rejectedAlternative: string;
  tradeoff: string;
};

export type CaseStudy = {
  context: { product: string; role: string; team: string; dates: string };
  problemAndConstraints: string;
  decisions: CaseStudyDecision[];
  changesNow: string[];
  evidence: string[];
};
