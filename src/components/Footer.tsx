import Link from "next/link";
import { Mail } from "lucide-react";
import { BrandMarkIcon } from "@/assets/icons";
import { profile } from "@/content/profile";
import { socialLinks } from "@/lib/socials";

const quickLinks = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link
            href="/#top"
            className="footer-logo"
            aria-label={`${profile.name} home`}
          >
            <BrandMarkIcon width={26} height={26} />
            <span>{profile.name}</span>
          </Link>
          <p className="footer-role">{profile.title}</p>
          <p className="footer-location">{profile.location}</p>
        </div>

        <nav className="footer-nav" aria-label="Quick links">
          <ul className="footer-nav-list">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="footer-nav-link">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="/cv/Abhijit_Guragain_Resume.pdf"
                download="Abhijit_Guragain_Resume.pdf"
                className="footer-nav-link"
              >
                Download CV
              </a>
            </li>
          </ul>
        </nav>

        <div className="footer-connect">
          <div className="footer-socials">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="footer-social-btn"
            >
              <Mail size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="footer-social-btn"
              >
                <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="footer-copyright">
            © {year} {profile.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
