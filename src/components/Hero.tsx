import Image from "next/image";
import { ArrowRight, FileDown } from "lucide-react";

// Hero — two CTAs (View my work, Download CV), clean portrait placeholder, and above-the-fold stats.
export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-grid">
        <div>
          <div className="hero-eyebrow">
            Frontend Developer · Kathmandu, Nepal
          </div>
          <h1>
            <span className="line">
              <span>Abhijit</span>
            </span>
            <span className="line">
              <span>
                Guragain<span className="accent-dot">.</span>
              </span>
            </span>
          </h1>
          <p className="hero-sub">
            Frontend Developer building <strong>fast, accessible</strong> web
            applications with <strong>React, Next.js &amp; TypeScript</strong> —
            3+ years shipping production systems for schools, government &amp;
            startups.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>View my work</span>
              <ArrowRight
                size={16}
                strokeWidth={2}
                className="arr"
                aria-hidden="true"
              />
            </a>
            <a
              href="/cv/Abhijit_Guragain_Resume.pdf"
              download="Abhijit_Guragain_Resume.pdf"
              className="btn btn-ghost"
            >
              <FileDown size={16} strokeWidth={1.9} aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <div className="num">
                <em data-count="3">3</em>+
              </div>
              <div className="lbl">Years Experience</div>
            </div>
            <div className="stat">
              <div className="num">
                <em data-count="6">6</em>+
              </div>
              <div className="lbl">Projects Shipped</div>
            </div>
            <div className="stat">
              <div className="num">
                <em data-count="5">5</em>
              </div>
              {/* TODO(owner): replace "RBAC Roles Built" with an outcome metric
                 (schools served / users on LMS / forms processed / pages shipped).
                 Owner to confirm the number before it ships — do not invent. */}
              <div className="lbl">RBAC Roles Built</div>
            </div>
            <div className="stat">
              <div className="num">
                <em data-count="3">3</em>
              </div>
              <div className="lbl">Tenant Schools Served</div>
            </div>
          </div>
        </div>

        <div className="hero-portrait-wrap">
          <div className="hero-portrait-card">
            <Image
              src="/images/image.png"
              alt="Abhijit Guragain portrait"
              width={640}
              height={800}
              priority
              className="hero-portrait-img"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
