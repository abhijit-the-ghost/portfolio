// Projects — ported from sample.html. Pure markup; motion is driven by FxInit.
export default function Projects() {
  return (
    <section id="projects">
      <div className="section-head reveal">
        <span className="section-idx">04</span>
        <h2 className="section-title">Featured Projects<span className="dot">.</span></h2>
      </div>
      <div className="projects">
        <article className="proj reveal">
          <div className="proj-visual">
            <div className="browser-mock">
              <div className="bm-bar">
                <span className="dot-r"></span>
                <span className="dot-y"></span>
                <span className="dot-g"></span>
                <span className="bm-url">lisdr.opmcm.gov.np</span>
              </div>
              <div className="bm-body">
                <div
                  className="bm-gradient"
                  style={{ background: 'linear-gradient(135deg,#1b2a6b,#0a3d4f 60%,#0a5c46)' }}
                ></div>
                <div className="bm-title">National Digital Registry</div>
              </div>
            </div>
            <div className="shine"></div>
          </div>
          <div>
            <div className="proj-idx">{'// 01 — Government of Nepal'}</div>
            <h3>Landless & Informal Settler Digital Registry</h3>
            <p>
              A national registry designed around high-volume data entry. I built
              the multi-step forms with runtime Zod validation, managed server
              state with TanStack Query caching & invalidation, and created dense
              headless data tables with TanStack Table — keeping global state
              small and predictable with Zustand.
            </p>
            <div className="chips">
              <span className="chip">React</span>
              <span className="chip">TypeScript</span>
              <span className="chip">TanStack Query</span>
              <span className="chip">TanStack Table</span>
              <span className="chip">Zustand</span>
              <span className="chip">Zod</span>
            </div>
            <a
              className="proj-link"
              href="https://lisdr.opmcm.gov.np"
              target="_blank"
              rel="noopener"
            >
              Visit live site <span className="arr">↗</span>
            </a>
          </div>
        </article>

        <article className="proj reveal">
          <div className="proj-visual">
            <div className="browser-mock">
              <div className="bm-bar">
                <span className="dot-r"></span>
                <span className="dot-y"></span>
                <span className="dot-g"></span>
                <span className="bm-url">northstar.edu.np</span>
              </div>
              <div className="bm-body">
                <div
                  className="bm-gradient"
                  style={{ background: 'linear-gradient(135deg,#4b1d6b,#1b2a6b 55%,#0e5c5c)' }}
                ></div>
                <div className="bm-title">North Star School Suite</div>
              </div>
            </div>
            <div className="shine"></div>
          </div>
          <div>
            <div className="proj-idx">{'// 02 — Education SaaS'}</div>
            <h3>North Star School Management System</h3>
            <p>
              Set up the entire frontend foundation in the first two months —
              folder structure, tooling, package selection. Now developing in a
              3-person team: admin modules for billing, income/expense tracking,
              class schedules and result generation, plus teacher workflows for
              marks entry, attendance and assignments — alongside SEO-optimized
              public pages in a single Next.js codebase.
            </p>
            <div className="chips">
              <span className="chip">Next.js</span>
              <span className="chip">TypeScript</span>
              <span className="chip">Tailwind CSS</span>
              <span className="chip">DaisyUI</span>
              <span className="chip">SSR/CSR</span>
            </div>
            <a
              className="proj-link"
              href="https://northstar.edu.np"
              target="_blank"
              rel="noopener"
            >
              Visit live site <span className="arr">↗</span>
            </a>
          </div>
        </article>

        <article className="proj reveal">
          <div className="proj-visual">
            <div className="browser-mock">
              <div className="bm-bar">
                <span className="dot-r"></span>
                <span className="dot-y"></span>
                <span className="dot-g"></span>
                <span className="bm-url">learnwithspark.com</span>
              </div>
              <div className="bm-body">
                <div
                  className="bm-gradient"
                  style={{ background: 'linear-gradient(135deg,#6b1d3a,#2a1b6b 55%,#0a5c46)' }}
                ></div>
                <div className="bm-title">Multi-tenant Assessment LMS</div>
              </div>
            </div>
            <div className="shine"></div>
          </div>
          <div>
            <div className="proj-idx">{'// 03 — Multi-tenant LMS · Sole FE on V2'}</div>
            <h3>LearnWithSpark</h3>
            <p>
              A content-management and assessment LMS serving 3 tenant schools.
              I designed frontend auth and role-based authorization across 5
              roles, integrated the Zoom Web SDK for live classes, built creator
              & learner interfaces for videos, articles and course/unit/topic-level
              quizzes — then deployed everything to AWS EC2 over SSH with Nginx
              and wildcard SSL. Sole frontend developer on SparkV2’s mobile-first
              learner portal redesign.
            </p>
            <div className="chips">
              <span className="chip">React</span>
              <span className="chip">Zoom Web SDK</span>
              <span className="chip">AWS EC2</span>
              <span className="chip">Nginx</span>
              <span className="chip">5-role RBAC</span>
              <span className="chip">Multi-tenant SSL</span>
            </div>
            <a
              className="proj-link"
              href="https://learnwithspark.com"
              target="_blank"
              rel="noopener"
            >
              Visit live site <span className="arr">↗</span>
            </a>
          </div>
        </article>

        <article className="proj reveal">
          <div className="proj-visual">
            <div className="browser-mock">
              <div className="bm-bar">
                <span className="dot-r"></span>
                <span className="dot-y"></span>
                <span className="dot-g"></span>
                <span className="bm-url">siddharthamodel.edu.np</span>
              </div>
              <div className="bm-body">
                <div
                  className="bm-gradient"
                  style={{ background: 'linear-gradient(135deg,#1d6b4b,#1b3a6b 60%,#4b1d6b)' }}
                ></div>
                <div className="bm-title">School Marketing Platform</div>
              </div>
            </div>
            <div className="shine"></div>
          </div>
          <div>
            <div className="proj-idx">{'// 04 — Public-facing Web'}</div>
            <h3>Siddhartha Model School</h3>
            <p>
              A responsive public marketing site built with file-based routing,
              mixed SSR/CSR rendering per page, and the Next.js Image component
              for optimized media. Project structure and tooling set up in the
              first two months.
            </p>
            <div className="chips">
              <span className="chip">Next.js</span>
              <span className="chip">Tailwind CSS</span>
              <span className="chip">DaisyUI</span>
              <span className="chip">SEO</span>
            </div>
            <a
              className="proj-link"
              href="https://siddharthamodel.edu.np"
              target="_blank"
              rel="noopener"
            >
              Visit live site <span className="arr">↗</span>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
