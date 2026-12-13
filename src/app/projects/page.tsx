import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FxInit from '@/components/FxInit';
import { projects } from '@/content/projects';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Personal and open-source projects — React, TypeScript, Tailwind, and more.',
  alternates: { canonical: '/projects' },
  openGraph: {
    type: 'website',
    url: `${siteUrl}/projects`,
    title: 'Projects — Abhijit Guragain',
    description: 'Personal and open-source projects — React, TypeScript, Tailwind, and more.',
  },
};

export default function ProjectsPage() {
  const real = projects.filter((p) => !p.slug.includes('TODO'));

  return (
    <>
      <Navbar />

      <section style={{ paddingTop: '7.5rem', minHeight: '85vh' }}>
        <div className="section-head reveal">
          <h1 className="section-title">
            Personal Projects<span className="dot">.</span>
          </h1>
        </div>

        <p
          className="reveal"
          style={{
            color: 'var(--muted)',
            maxWidth: '42rem',
            marginBottom: '2.5rem',
            fontWeight: 400,
          }}
        >
          Side builds, interactive visualizers, and open-source tools. View production client
          work on the{' '}
          <Link href="/#projects" style={{ color: 'var(--accent2)' }}>
            homepage
          </Link>
          .
        </p>

        <div className="personal-grid">
          {real.map((p) => (
            <article key={p.slug} className="personal-card reveal">
              {p.image?.src && (
                <div className="personal-thumb">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt ?? `${p.title} screenshot placeholder`}
                    width={800}
                    height={500}
                    className="bm-img"
                  />
                </div>
              )}
              <div className="personal-body">
                <div className="personal-tag">
                  {p.status === 'live' ? 'Live' : 'In Progress'}
                </div>
                <h4>{p.title}</h4>
                <p>{p.summary}</p>
                <div className="chips">
                  {p.stack.map((t) => (
                    <span key={t} className="chip">
                      {t}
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
                    <span>Case study</span>
                    <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
      <FxInit />
    </>
  );
}
