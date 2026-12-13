import { ArrowRight, FileDown, Mail, Phone } from "lucide-react";
import { profile } from "@/content/profile";
import { socialLinks } from "@/lib/socials";

// Contact — clean heading, direct contact + CV + social links (no website URL).
export default function Contact() {
  return (
    <section id="contact">
      <div className="section-head reveal">
        <h2 className="section-title">
          Contact<span className="dot">.</span>
        </h2>
      </div>
      <div className="contact-box reveal">
        <div className="contact-title">
          Let’s build something <span className="accent-dot">great</span>{" "}
          together.
        </div>
        <p className="contact-sub">
          I’m open to new opportunities, freelance projects, and interesting
          conversations about frontend engineering. My inbox is always open —
          I’ll get back to you within a day.
        </p>
        <div className="contact-links">
          <a className="c-link" href={`mailto:${profile.email}`}>
            <Mail size={16} strokeWidth={1.8} aria-hidden="true" />
            <span>{profile.email}</span>
          </a>
          <a
            className="c-link"
            href={`tel:${profile.phone.replace(/\s+/g, "")}`}
          >
            <Phone size={16} strokeWidth={1.8} aria-hidden="true" />
            <span>{profile.phone}</span>
          </a>
          <a
            className="c-link"
            href="/cv/Abhijit_Guragain_Resume.pdf"
            download="Abhijit_Guragain_Resume.pdf"
          >
            <FileDown size={16} strokeWidth={1.8} aria-hidden="true" />
            <span>Download CV</span>
          </a>
          {socialLinks.map(({ label, href, Icon }) => (
            <a
              key={label}
              className="c-link"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
              <span>{label}</span>
            </a>
          ))}
        </div>
        <a className="big-mail" href={`mailto:${profile.email}`}>
          <span>Say hello</span>
          <ArrowRight size={22} strokeWidth={2} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
