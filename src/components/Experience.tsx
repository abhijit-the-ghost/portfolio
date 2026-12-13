// Experience — ported from sample.html. Pure markup; motion is driven by FxInit.
export default function Experience() {
  return (
    <section id="experience">
      <div className="section-head reveal">
        <span className="section-idx">03</span>
        <h2 className="section-title">Experience<span className="dot">.</span></h2>
      </div>
      <div className="timeline">
        <div className="tl-item reveal">
          <div className="tl-dot"></div>
          <span className="tl-time">March 2023 — Present</span>
          <h3 className="tl-role">
            Frontend Web Developer <span className="exp-badge">Full-time</span>
          </h3>
          <div className="tl-org">Insight Workshop · Lalitpur, Nepal</div>
          <ul className="tl-desc">
            <li>
              Leading frontend on multiple production systems — from national
              government registries to multi-tenant LMS platforms.
            </li>
            <li>
              Set up project foundations (structure, tooling, packages) for two
              Next.js codebases in their first two months.
            </li>
            <li>
              Designed role-based auth across 5 roles; deployed to AWS EC2 with
              Nginx + wildcard SSL.
            </li>
          </ul>
        </div>
        <div className="tl-item reveal">
          <div className="tl-dot"></div>
          <span className="tl-time">Late-stage contributor</span>
          <h3 className="tl-role">LevelUp</h3>
          <div className="tl-org">React · Custom Component Architecture</div>
          <ul className="tl-desc">
            <li>
              Contributed late-stage to a React codebase with custom component
              architecture.
            </li>
            <li>
              Built ECharts activity heatmaps for user analytics visualization.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
