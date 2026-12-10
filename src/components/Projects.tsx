'use client';
import Image from 'next/image';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { projects } from '@/content/projects';
import type { Project } from '@/content/types';
import { playSound } from '@/lib/sound';

type ProjectCardProps = {
  p: Project;
  delay?: number;
};

const cardClass =
  'group block h-full rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/50';

const ProjectCard = ({ p, delay = 0 }: ProjectCardProps) => {
  // No invented URLs: card is interactive only when a live/code link exists.
  const href = p.links.live ?? p.links.code;
  const thumb = p.image?.src ?? `https://picsum.photos/seed/project-${p.slug}/600/400`;
  const thumbAlt = p.image?.alt ?? `Screenshot of ${p.title}`;

  const inner = (
    <>
      <div className="relative h-36 mb-4 overflow-hidden rounded-xl border border-border">
        <Image
          src={thumb}
          alt={thumbAlt}
          width={600}
          height={400}
          className="object-cover object-top"
          sizes="(min-width: 640px) 280px, 100vw"
        />
      </div>
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl font-semibold tracking-tight text-text transition-colors group-hover:text-accent">
          {p.title}
        </h3>
        {href && (
          <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-text" />
        )}
      </div>
      {p.status === 'in-progress' && (
        <p className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
          In progress
        </p>
      )}
      <p className="mt-2 text-base leading-[1.6] text-muted">{p.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {p.stack.map((t) => (
          <span key={t} className="rounded-xl border border-border px-2.5 py-0.5 text-xs text-muted">
            {t}
          </span>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium text-muted">
        {p.links.code && (
          <a
            href={p.links.code}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-xl border border-border px-2.5 py-1 text-text transition-colors hover:border-accent hover:text-accent"
            aria-label={`Source for ${p.title}`}
          >
            <Github className="h-3.5 w-3.5" /> Source
          </a>
        )}
        {p.links.live && (
          <a
            href={p.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-xl border border-border px-2.5 py-1 text-text transition-colors hover:border-accent hover:text-accent"
            aria-label={`Live site for ${p.title}`}
          >
            <ArrowRight className="h-3.5 w-3.5" /> Live
          </a>
        )}
        {p.links.codepen && (
          <a
            href={p.links.codepen}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-xl border border-border px-2.5 py-1 text-text transition-colors hover:border-accent hover:text-accent"
            aria-label={`CodePen for ${p.title}`}
          >
            CodePen
          </a>
        )}
      </div>
    </>
  );

  if (href) {
    return (
      <Reveal delay={delay} className="h-full">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => playSound('hover')}
          className={cardClass}
        >
          {inner}
        </a>
      </Reveal>
    );
  }
  return (
    <Reveal delay={delay} className="h-full">
      <div onMouseEnter={() => playSound('hover')} className={cardClass}>
        {inner}
      </div>
    </Reveal>
  );
};

type Props = {
  /** When true, render only featured projects (Selected Work on the homepage). */
  featured?: boolean;
  heading?: string;
  intro?: string;
};

export default function Projects({ featured, heading = 'Projects', intro }: Props) {
  const list = featured ? projects.filter((p) => p.featured) : projects;

  return (
    <section id="projects" className="px-6 py-16 border-t border-border">
      <div className="mx-auto max-w-5xl">
        <SectionHeading number="03" title={heading} intro={intro} />

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <ProjectCard key={p.slug} p={p} delay={i * 0.06} />
          ))}
        </div>
      </div>
    </section>
  );
}
