'use client';

import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '@/content/profile';
import { socialLinks } from '@/lib/socials';
import { playSound } from '@/lib/sound';

// Client component — sound on contact actions.
const Contact = () => {
  return (
    <section id="contact" className="px-6 py-16 border-t border-border">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          number="06"
          title="Contact"
          intro="Open to work, collaborations, and conversations."
        />
        <Reveal delay={0.06}>
          <div className="mt-8 flex flex-col gap-8 rounded-xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex flex-col gap-4">
              <a
                href={`mailto:${profile.email}`}
                onClick={() => playSound('press')}
                className="inline-flex h-11 w-fit items-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-[#0B0F14] transition-colors hover:bg-accent/85"
              >
                <Mail className="h-4 w-4" /> {profile.email}
              </a>
              <p className="flex items-center gap-2 text-sm text-muted">
                <Phone className="h-4 w-4 text-accent" /> {profile.phone}
              </p>
              <p className="flex items-center gap-2 text-sm text-muted">
                <MapPin className="h-4 w-4 text-accent" /> {profile.location}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound('select')}
                  aria-label={label}
                  className="rounded-xl border border-border p-3 text-muted transition-colors hover:border-accent/50 hover:text-text"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
              {/* TODO(owner): add a real CV file and wire this "Download CV" link to it */}
              <a
                href="#"
                onClick={() => playSound('press')}
                className="flex h-11 w-fit items-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-[#0B0F14] transition-colors hover:bg-accent/85"
                aria-label="Download CV"
              >
                Download CV
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
