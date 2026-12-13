// Education — ported from sample.html. Pure markup; motion is driven by FxInit.
export default function Education() {
  return (
    <section id="education">
      <div className="section-head reveal">
        <span className="section-idx">05</span>
        <h2 className="section-title">Education<span className="dot">.</span></h2>
      </div>
      <div className="edu-card reveal">
        <div className="edu-icon">🎓</div>
        <div>
          <h3>Bachelor of Computer Application (BCA)</h3>
          <p>Arniko Multiple Campus, Kathmandu</p>
          <span className="tl-time">Dec 2022 — Early 2027 (expected)</span>
        </div>
      </div>
    </section>
  );
}
