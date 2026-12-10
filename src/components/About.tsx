import Image from 'next/image';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { profile } from '@/content/profile';

// About — personality first, then the facts. Photo is a stock picsum placeholder
// (owner to replace with a real photo). Copy comes from src/content/profile.ts.
const About = () => (
  <section id="about" className="px-6 py-16 border-t border-border">
    <div className="mx-auto max-w-5xl">
      <SectionHeading number="02" title="About" />
      <Reveal delay={0.06}>
        <div className="mt-8 flex flex-col lg:flex-row lg:items-start lg:gap-12 gap-8">
          <div className="shrink-0 lg:w-64">
            <div className="relative h-56 w-56 overflow-hidden rounded-2xl border border-border">
              <Image
                src={`https://picsum.photos/seed/abhijit-about/500/500`}
                alt={profile.name}
                width={500}
                height={500}
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="flex-1 space-y-5">
            <p className="text-base leading-[1.7] text-muted">
              {profile.about}
            </p>
            <p className="mt-2 flex items-start gap-3 text-sm text-muted">
              <span className="shrink-0 text-accent">{profile.location}</span>
              <span>Frontend Engineer at Insight Workshop since March 2023.</span>
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default About;
