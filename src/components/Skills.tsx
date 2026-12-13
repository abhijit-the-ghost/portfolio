// Skills — ported from sample.html. Pure markup; motion is driven by FxInit.
export default function Skills() {
  return (
    <section id="skills">
      <div className="section-head reveal">
        <span className="section-idx">02</span>
        <h2 className="section-title">Skills & Tools<span className="dot">.</span></h2>
      </div>
      <div className="skills-grid">
        <div className="skill-card reveal">
          <div className="skill-icon">⚛️</div>
          <h3>Core Stack</h3>
          <div className="chips">
            <span className="chip">React.js</span>
            <span className="chip">Next.js</span>
            <span className="chip">TypeScript</span>
            <span className="chip">JavaScript ES6+</span>
            <span className="chip">HTML5</span>
            <span className="chip">CSS3</span>
          </div>
        </div>
        <div className="skill-card reveal">
          <div className="skill-icon">🔄</div>
          <h3>State, Data & APIs</h3>
          <div className="chips">
            <span className="chip">TanStack Query</span>
            <span className="chip">Zustand</span>
            <span className="chip">React Hook Form</span>
            <span className="chip">Zod</span>
            <span className="chip">REST API · Fetch</span>
            <span className="chip">TanStack Table</span>
          </div>
        </div>
        <div className="skill-card reveal">
          <div className="skill-icon">🎨</div>
          <h3>Styling & UI</h3>
          <div className="chips">
            <span className="chip">Tailwind CSS</span>
            <span className="chip">DaisyUI</span>
            <span className="chip">Motion (Framer Motion)</span>
            <span className="chip">ECharts</span>
            <span className="chip">Responsive Design</span>
          </div>
        </div>
        <div className="skill-card reveal">
          <div className="skill-icon">🚀</div>
          <h3>Deployment & Tools</h3>
          <div className="chips">
            <span className="chip">AWS EC2</span>
            <span className="chip">Nginx</span>
            <span className="chip">SSH key access</span>
            <span className="chip">Wildcard SSL</span>
            <span className="chip">Git · GitHub</span>
            <span className="chip">bun · Vite</span>
            <span className="chip">ESLint · Husky</span>
          </div>
        </div>
      </div>
    </section>
  );
}
