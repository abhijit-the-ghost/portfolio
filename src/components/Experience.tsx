import { FileDown } from "lucide-react";

// Experience — LevelUp merged into Insight Workshop's timeline entry.
export default function Experience() {
  return (
    <section id="experience">
      <div className="section-head section-head-between reveal">
        <h2 className="section-title">
          Experience<span className="dot">.</span>
        </h2>
        <a
          href="/cv/Abhijit_Guragain_Resume.pdf"
          download="Abhijit_Guragain_Resume.pdf"
          className="c-link"
        >
          <FileDown size={16} strokeWidth={1.8} aria-hidden="true" />
          <span>Download CV</span>
        </a>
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
              Leading frontend development across production systems — including
              a national government digital registry (<strong>LISDR</strong>),
              school management suite (<strong>North Star</strong>), and
              multi-tenant LMS (<strong>LearnWithSpark</strong>).
            </li>
            <li>
              Set up project foundations (folder structure, tooling, packages)
              for two Next.js codebases in their first two months.
            </li>
            <li>
              Contributed late-stage to the <strong>LevelUp</strong> React
              platform (custom component architecture) and built ECharts
              activity heatmaps for user analytics visualization.
            </li>
            <li>
              Designed role-based authorization across 5 roles, integrated Zoom
              Web SDK, and deployed apps to AWS EC2 with Nginx and wildcard SSL.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
