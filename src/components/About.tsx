// About — bio text + developer.ts card (no photo, no numeric heading prefix).
export default function About() {
  return (
    <section id="about">
      <div className="section-head reveal">
        <h2 className="section-title">
          About Me<span className="dot">.</span>
        </h2>
      </div>
      <div className="about-grid">
        <div className="about-text reveal">
          <p>
            I’m a <strong>frontend developer with 3+ years of full-time production experience</strong>{' '}
            building responsive, scalable React and Next.js applications — currently at Insight Workshop, Lalitpur.
          </p>
          <p>
            I’ve shipped a <strong>national government data registry</strong>, a{' '}
            <strong>school management system</strong>, and a <strong>multi-tenant LMS</strong>, working daily with
            TanStack Query, Zustand, React Hook Form, and Zod for REST API integration, state management, and form
            validation.
          </p>
          <p>
            I also handle <strong>deployment end-to-end</strong> — AWS EC2 over SSH key-based access, Nginx
            configurations, and wildcard SSL certificates for multi-tenant systems.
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
            <span className="k">const</span> developer = {'{'}
            <br />
            &nbsp;&nbsp;name: <span className="s">&apos;Abhijit Guragain&apos;</span>,
            <br />
            &nbsp;&nbsp;role: <span className="s">&apos;Frontend Developer&apos;</span>,
            <br />
            &nbsp;&nbsp;stack: [<span className="s">&apos;React&apos;</span>,{' '}
            <span className="s">&apos;Next.js&apos;</span>,{' '}
            <span className="s">&apos;TypeScript&apos;</span>],
            <br />
            &nbsp;&nbsp;experience: <span className="f">&apos;3+ years&apos;</span>,{' '}
            <span className="c">{'// production & counting'}</span>
            <br />
            &nbsp;&nbsp;education: <span className="s">&apos;BCA — graduating 2027&apos;</span>,
            <br />
            &nbsp;&nbsp;hireable: <span className="k">true</span>,
            <br />
            {'}'};
          </div>
        </div>
      </div>
    </section>
  );
}
