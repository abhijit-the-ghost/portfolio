import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FxInit from '@/components/FxInit';
import { projects } from '@/content/projects';
import { caseStudyFor } from '@/content/caseStudies';
import { siteUrl } from '@/lib/site';

export function generateStaticParams() {
  return projects
    .filter((p) => !p.slug.includes('TODO'))
    .map((p) => ({ slug: p.slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const url = `${siteUrl}/projects/${project.slug}`;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: 'website',
      url,
      title: project.title,
      description: project.summary,
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.summary,
    },
  };
}

const label =
  'font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted';
const section = 'mt-14 border-t border-border pt-10';
const body = 'mt-4 text-base leading-[1.6] text-muted';

const isReal = (v: string | undefined): v is string =>
  typeof v === 'string' && !v.startsWith('TODO(owner)');

export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const cs = caseStudyFor(slug);

  return (
    <>
      <Navbar />

      <article style={{ position: 'relative', padding: '7.5rem clamp(20px, 6vw, 80px) 5rem' }}>
        <div className="mx-auto max-w-5xl">
          <Link
            href="/#personal-projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-text"
          >
            <ArrowLeft size={14} strokeWidth={1.8} aria-hidden="true" />
            <span>Back to projects</span>
          </Link>

          {project.status === 'in-progress' && (
            <p className="mt-8 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
              In progress
            </p>
          )}
          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.12] tracking-tight text-text md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-[1.6] text-muted">{project.summary}</p>

          <div className="chips mt-8">
            {project.stack.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>

          {(project.links.live || project.links.code) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>Live site</span>
                  <ArrowUpRight size={16} strokeWidth={2} className="arr" aria-hidden="true" />
                </a>
              )}
              {project.links.code && (
                <a
                  href={project.links.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <Github size={16} strokeWidth={1.9} aria-hidden="true" />
                  <span>Source</span>
                  <ArrowUpRight size={16} strokeWidth={1.9} className="arr" aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          {project.image?.src && (
            <div className="proj-visual mt-10">
              <div className="browser-mock">
                <div className="bm-bar">
                  <span className="dot-r"></span>
                  <span className="dot-y"></span>
                  <span className="dot-g"></span>
                  <span className="bm-url">{project.links.live ?? project.slug}</span>
                </div>
                <div className="bm-body">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    width={800}
                    height={500}
                    className="bm-img"
                  />
                </div>
              </div>
            </div>
          )}

          {cs && (
            <>
              {Object.values(cs.context).some(isReal) && (
                <div className={section}>
                  <h2 className={label}>Context</h2>
                  <dl className="mt-4 grid grid-cols-1 gap-4 text-base text-muted sm:grid-cols-2">
                    {isReal(cs.context.product) && (
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Product</dt>
                        <dd className="mt-1 text-text">{cs.context.product}</dd>
                      </div>
                    )}
                    {isReal(cs.context.role) && (
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Role</dt>
                        <dd className="mt-1 text-text">{cs.context.role}</dd>
                      </div>
                    )}
                    {isReal(cs.context.team) && (
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Team</dt>
                        <dd className="mt-1 text-text">{cs.context.team}</dd>
                      </div>
                    )}
                    {isReal(cs.context.dates) && (
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Dates</dt>
                        <dd className="mt-1 text-text">{cs.context.dates}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              )}

              {isReal(cs.problemAndConstraints) && (
                <div className={section}>
                  <h2 className={label}>Problem &amp; constraints</h2>
                  <p className={body}>{cs.problemAndConstraints}</p>
                </div>
              )}

              {cs.decisions.some((d) => isReal(d.decision)) && (
                <div className={section}>
                  <h2 className={label}>Key decisions</h2>
                  <ol className="mt-4 space-y-6">
                    {cs.decisions
                      .filter((d) => isReal(d.decision))
                      .map((d, i) => (
                        <li key={i} className="rounded-2xl border border-border bg-surface p-6">
                          {isReal(d.title) && (
                            <h3 className="text-base font-semibold text-text">{d.title}</h3>
                          )}
                          <p className="mt-2 text-base leading-[1.6] text-muted">{d.decision}</p>
                          {(isReal(d.rejectedAlternative) || isReal(d.tradeoff)) && (
                            <dl className="mt-3 space-y-2 text-sm leading-[1.6] text-muted">
                              {isReal(d.rejectedAlternative) && (
                                <div>
                                  <dt className="inline font-semibold text-text">Rejected alternative — </dt>
                                  <dd className="inline">{d.rejectedAlternative}</dd>
                                </div>
                              )}
                              {isReal(d.tradeoff) && (
                                <div>
                                  <dt className="inline font-semibold text-text">Tradeoff — </dt>
                                  <dd className="inline">{d.tradeoff}</dd>
                                </div>
                              )}
                            </dl>
                          )}
                        </li>
                      ))}
                  </ol>
                </div>
              )}

              {cs.changesNow.some(isReal) && (
                <div className={section}>
                  <h2 className={label}>What I would change now</h2>
                  <ul className="mt-4 space-y-2">
                    {cs.changesNow.filter(isReal).map((c, i) => (
                      <li key={i} className="flex gap-3 text-base leading-[1.6] text-muted">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {cs.evidence.some(isReal) && (
                <div className={section}>
                  <h2 className={label}>Evidence</h2>
                  <ul className="mt-4 space-y-2">
                    {cs.evidence.filter(isReal).map((e, i) => (
                      <li key={i} className="flex gap-3 text-base leading-[1.6] text-muted">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{e}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </article>

      <Footer />
      <FxInit />
    </>
  );
}
