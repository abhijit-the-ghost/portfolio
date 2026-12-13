// About — ported from sample.html. Pure markup; motion is driven by FxInit.
export default function About() {
  return (
    <section id="about">
      <div className="section-head reveal">
        <span className="section-idx">01</span>
        <h2 className="section-title">About Me<span className="dot">.</span></h2>
      </div>
      <div className="about-grid">
        <div className="about-text reveal">
          <p>
            I’m a <strong>frontend developer with 3+ years of full-time production experience</strong> building responsive, scalable React and Next.js applications — currently at Insight Workshop, Lalitpur.
          </p>
          <p>
            I’ve shipped a <strong>national government data registry</strong>, a <strong>school management system</strong>, and a <strong>multi-tenant LMS</strong>, working daily with TanStack Query, Zustand, React Hook Form, and Zod for REST API integration, state management, and form validation.
          </p>
          <p>
            I also handle <strong>deployment end-to-end</strong> — AWS EC2 over SSH key-based access, Nginx configurations, and wildcard SSL certificates for multi-tenant systems.
          </p>
          <p>
            Currently pursuing my <strong>BCA (expected early 2027)</strong> while shipping production code every day.
          </p>
        </div>
        <div className="code-card reveal">
          <div className="code-head">
            <span className="dot-r"></span>
            <span className="dot-y"></span>
            <span className="dot-g"></span>
            <span className="code-file">developer.ts</span>
          </div>
          <div className="code-body">
            <span className="k">const</span> developer = {'{'}<br />
            name: <span className="s">`Abhijit Guragain`</span>,<br />
            role: <span className="s">`Frontend Developer`</span>,<br />
            stack: [<span className="s">`React`</span>, <span className="s">`Next.js`</span>, <span className="s">`TypeScript`</span>],<br />
            experience: <span className="f">3+ years</span>, <span className="c">{'// production & counting'}</span><br />
            education: <span className="s">`BCA — graduating 2027`</span>,<br />
            hireable: <span className="k">true</span>,<br />
            {'}'};</div>
        </div>
      </div>
    </section>
  );
}
