import { HeroAcademicCapIcon } from '@/assets/icons';

// Education — clean heading without numeric prefix.
export default function Education() {
  return (
    <section id="education">
      <div className="section-head reveal">
        <h2 className="section-title">
          Education<span className="dot">.</span>
        </h2>
      </div>
      <div className="edu-card reveal">
        <div className="edu-icon">
          <HeroAcademicCapIcon width={26} height={26} />
        </div>
        <div>
          <h3>Bachelor of Computer Application (BCA)</h3>
          <p>Arniko Multiple Campus, Kathmandu</p>
          <span className="tl-time">Dec 2022 — Early 2027 (expected)</span>
        </div>
      </div>
    </section>
  );
}
