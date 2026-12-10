import Image from 'next/image';
import type { Metadata } from 'next';
import { projects } from '@/content/projects';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Full list of projects — React, TypeScript, Tailwind, and more.',
  alternates: { canonical: '/projects' },
  openGraph: {
    type: 'website',
    url: `${siteUrl}/projects`,
    title: 'Projects — Abhijit Guragain',
    description: 'Full list of projects — React, TypeScript, Tailwind, and more.',
  },
};

// Server component — full project list read from src/content/projects.ts.
export default function ProjectsPage() {
  const real = projects.filter((p) => !p.slug.includes('TODO'));
  const featured = real.filter((p) => p.featured);
  const rest = real.filter((p) => !p.featured);

  return (
    <main className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-text md:text-6xl">
          Projects
        </h1>
        <p className="mt-4 max-w-2xl text-xl leading-[1.5] text-muted">
          Full list of work — featured projects first, then everything else.
        </p>

        {featured.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight text-text">Featured</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((p) => (
                <ProjectCard key={p.slug} p={p} />
              ))}
            </div>
          </section>
        )}

        {rest.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-semibold tracking-tight text-text">All work</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((p) => (
                <ProjectCard key={p.slug} p={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

const ProjectCard = ({ p }: { p: typeof projects[number] }) => (
  <article className="rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/50">
    {p.image?.src && (
      <div className="mb-4 h-36 overflow-hidden rounded-xl border border-border">
        <Image
          src={p.image.src}
          alt={p.image?.alt ?? `Screenshot of ${p.title}`}
          width={800}
          height={600}
          loading="lazy"
          className="object-cover object-top w-full h-full"
        />
      </div>
    )}
    <a
      href={`/projects/${p.slug}`}
      className="text-xl font-semibold tracking-tight text-text transition-colors group-hover:text-accent"
    >
      {p.title}
    </a>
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
          Source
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
          Live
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
  </article>
);
