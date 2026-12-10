import Reveal from '@/components/Reveal';
import { Mail, Phone } from 'lucide-react';
import { profile } from '@/content/profile';
import { socialLinks } from '@/lib/socials';

const Contact = () => (
  <section id="contact" className="px-6 py-16">
    <div className="mx-auto max-w-5xl">
      <Reveal>
        <div className="flex items-baseline gap-3">
          <span aria-hidden="true" className="font-mono text-xs text-muted">05</span>
          <h2 className="text-2xl font-semibold tracking-tight text-text">Contact</h2>
        </div>
        <p className="mt-2 text-base text-muted">
          Open to work, collaborations, and conversations.
        </p>
      </Reveal>

      <Reveal delay={0.06}>
        <div className="mt-8 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-[#0B0F14] transition-colors hover:bg-accent/90 active:scale-[0.97]"
            >
              <Mail className="h-4 w-4" /> {profile.email}
            </a>
            <a
              href={`tel:${profile.phone}`}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-border px-5 text-sm font-semibold text-text transition-colors hover:border-accent hover:text-text active:scale-[0.97]"
            >
              <Phone className="h-4 w-4" /> {profile.phone}
            </a>
          </div>

          <div className="mt-6 flex gap-3 sm:mt-0">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-xl border border-border p-3 text-muted transition-colors hover:border-accent hover:text-text active:scale-[0.95]"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Contact;
