import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { projects as personalProjects } from '@/content/projects';

type FeaturedProject = {
  id: string;
  tag: string;
  title: string;
  description: string;
  urlLabel: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  chips: string[];
};

const featuredProjects: FeaturedProject[] = [
  {
    id: 'lisdr',
    tag: 'Government of Nepal',
    title: 'Landless & Informal Settler Digital Registry',
    description:
      'A national registry designed around high-volume data entry. I built the multi-step forms with runtime Zod validation, managed server state with TanStack Query caching & invalidation, and created dense headless data tables with TanStack Table — keeping global state small and predictable with Zustand.',
    urlLabel: 'lisdr.opmcm.gov.np',
    href: 'https://lisdr.opmcm.gov.np',
    imageSrc: '/images/projects/lisdr.svg',
    imageAlt: 'National Digital Registry preview placeholder',
    chips: ['React', 'TypeScript', 'TanStack Query', 'TanStack Table', 'Zustand', 'Zod'],
  },
  {
    id: 'northstar',
    tag: 'Education SaaS',
    title: 'North Star School Management System',
    description:
      'Set up the entire frontend foundation in the first two months — folder structure, tooling, package selection. Now developing in a 3-person team: admin modules for billing, income/expense tracking, class schedules and result generation, plus teacher workflows for marks entry, attendance and assignments — alongside SEO-optimized public pages in a single Next.js codebase.',
    urlLabel: 'northstar.edu.np',
    href: 'https://northstar.edu.np',
    imageSrc: '/images/projects/northstar.svg',
    imageAlt: 'North Star School Management System preview placeholder',
    chips: ['Next.js', 'TypeScript', 'Tailwind CSS', 'DaisyUI', 'SSR/CSR'],
  },
  {
    id: 'learnwithspark',
    tag: 'Multi-tenant LMS · Sole FE on V2',
    title: 'LearnWithSpark',
    description:
      'A content-management and assessment LMS serving 3 tenant schools. I designed frontend auth and role-based authorization across 5 roles, integrated the Zoom Web SDK for live classes, built creator & learner interfaces for videos, articles and course/unit/topic-level quizzes — then deployed everything to AWS EC2 over SSH with Nginx and wildcard SSL. Sole frontend developer on SparkV2’s mobile-first learner portal redesign.',
    urlLabel: 'learnwithspark.com',
    href: 'https://learnwithspark.com',
    imageSrc: '/images/projects/learnwithspark.svg',
    imageAlt: 'LearnWithSpark LMS preview placeholder',
    chips: ['React', 'Zoom Web SDK', 'AWS EC2', 'Nginx', '5-role RBAC', 'Multi-tenant SSL'],
  },
  {
    id: 'siddhartha',
    tag: 'Public-facing Web',
    title: 'Siddhartha Model School',
    description:
      'A responsive public marketing site built with file-based routing, mixed SSR/CSR rendering per page, and the Next.js Image component for optimized media. Project structure and tooling set up in the first two months.',
    urlLabel: 'siddharthamodel.edu.np',
    href: 'https://siddharthamodel.edu.np',
    imageSrc: '/images/projects/siddhartha.svg',
    imageAlt: 'Siddhartha Model School preview placeholder',
    chips: ['Next.js', 'Tailwind CSS', 'DaisyUI', 'SEO'],
  },
];

// Projects — Featured production work + Personal Projects grid.
export default function Projects() {
  const realPersonal = personalProjects.filter((p) => !p.slug.includes('TODO'));

  return (
    <section id="projects">
      <div className="section-head reveal">
        <h2 className="section-title">
          Featured Projects<span className="dot">.</span>
        </h2>
      </div>

      <div className="projects">
        {featuredProjects.map((project) => (
          <article key={project.id} className="proj reveal">
            <div className="proj-visual">
              <div className="browser-mock">
                <div className="bm-bar">
                  <span className="dot-r"></span>
                  <span className="dot-y"></span>
                  <span className="dot-g"></span>
                  <span className="bm-url">{project.urlLabel}</span>
                </div>
                <div className="bm-body">
                  <Image
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    width={800}
                    height={500}
                    className="bm-img"
                  />
                </div>
              </div>
            </div>
            <div>
              <div className="proj-idx">{project.tag}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="chips">
                {project.chips.map((chip) => (
                  <span key={chip} className="chip">
                    {chip}
                  </span>
                ))}
              </div>
              <a
                className="proj-link"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Visit live site</span>
                <ArrowUpRight size={16} strokeWidth={2} className="arr" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Personal Projects */}
      <div className="personal-block" id="personal-projects">
        <div className="personal-subhead reveal">
          <div>
            <span className="section-kicker">Side Builds</span>
            <h3>
              Personal Projects<span className="dot">.</span>
            </h3>
            <p>
              Interactive visualizers and front-end tools built outside client work.
            </p>
          </div>
          <Link href="/projects" className="c-link">
            <span>View all projects</span>
            <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>

        <div className="personal-grid">
          {realPersonal.map((p) => (
            <article key={p.slug} className="personal-card reveal">
              <div className="personal-thumb">
                <Image
                  src={p.image?.src ?? '/images/projects/dsa-visualization.svg'}
                  alt={p.image?.alt ?? `${p.title} screenshot placeholder`}
                  width={800}
                  height={500}
                  className="bm-img"
                />
              </div>
              <div className="personal-body">
                <div className="personal-tag">
                  {p.status === 'live' ? 'Live' : 'In Progress'}
                </div>
                <h4>{p.title}</h4>
                <p>{p.summary}</p>
                <div className="chips">
                  {p.stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="personal-links">
                  {p.links.live && (
                    <a
                      href={p.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="proj-link"
                    >
                      <span>Live demo</span>
                      <ArrowUpRight size={15} strokeWidth={2} className="arr" aria-hidden="true" />
                    </a>
                  )}
                  {p.links.code && (
                    <a
                      href={p.links.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="personal-link-muted"
                    >
                      <Github size={14} strokeWidth={1.8} aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}
                  <Link href={`/projects/${p.slug}`} className="personal-link-muted">
                    <span>Details</span>
                    <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
