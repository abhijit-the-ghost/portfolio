// Hero — ported from sample.html. Pure markup; motion is driven by FxInit
// (Lenis + GSAP) so this stays a server component.
export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-eyebrow">
        <span className="pulse-dot"></span> Available for opportunities — Kathmandu, Nepal
      </div>
      <h1>
        <span className="line">
          <span>Abhijit</span>
        </span>
        <span className="line">
          <span>Guragain<span className="grad">.</span></span>
        </span>
      </h1>
      <p className="hero-sub">
        Frontend Developer crafting{' '}
        <strong style={{ color: 'var(--text)' }}>fast, accessible &amp; scalable</strong>{' '}
        web experiences with{' '}
        <strong style={{ color: 'var(--text)' }}>React, Next.js &amp; TypeScript</strong> — 3+ years shipping
        production apps for schools, government &amp; startups.
      </p>
      <div className="hero-actions">
        <a href="#projects" className="btn btn-primary">
          View my work <span className="arr">&rarr;</span>
        </a>
        <a href="#contact" className="btn btn-ghost">
          Get in touch <span className="arr">&rarr;</span>
        </a>
      </div>
      <div className="hero-stats">
        <div className="stat">
          <div className="num"><em data-count="3">0</em>+</div>
          <div className="lbl">Years Experience</div>
        </div>
        <div className="stat">
          <div className="num"><em data-count="6">0</em>+</div>
          <div className="lbl">Projects Shipped</div>
        </div>
        <div className="stat">
          <div className="num"><em data-count="5">0</em></div>
          <div className="lbl">RBAC Roles Built</div>
        </div>
        <div className="stat">
          <div className="num"><em data-count="3">0</em></div>
          <div className="lbl">Tenant Schools Served</div>
        </div>
      </div>
      <div className="scroll-hint">
        <span>Scroll</span>
        <div className="wheel"></div>
      </div>
    </header>
  );
}
