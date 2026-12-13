// Contact — ported from sample.html. Pure markup; motion is driven by FxInit.
export default function Contact() {
  return (
    <section id="contact">
      <div className="section-head reveal">
        <span className="section-idx">06</span>
        <h2 className="section-title">Contact<span className="dot">.</span></h2>
      </div>
      <div className="contact-box reveal">
        <div className="contact-title">
          Let’s build something <span className="grad">great</span> together.
        </div>
        <p className="contact-sub">
          I’m open to new opportunities, freelance projects, and interesting
          conversations about frontend engineering. My inbox is always open —
          I’ll get back to you within a day.
        </p>
        <div className="contact-links">
          <a className="c-link" href="mailto:abhijitguragain546@gmail.com">
            ✉️ abhijitguragain546@gmail.com
          </a>
          <a className="c-link" href="tel:+9779843999079">
            📞 +977 9843999079
          </a>
          <a
            className="c-link"
            href="https://github.com/abhijit-the-ghost"
            target="_blank"
            rel="noopener"
          >
            💻 GitHub
          </a>
          <a
            className="c-link"
            href="https://www.linkedin.com/in/abhijit-guragain"
            target="_blank"
            rel="noopener"
          >
            🔗 LinkedIn
          </a>
          <a
            className="c-link"
            href="https://abhijitguragain.com.np"
            target="_blank"
            rel="noopener"
          >
            🌐 abhijitguragain.com.np
          </a>
        </div>
        <a
          className="big-mail"
          href="mailto:abhijitguragain546@gmail.com"
        >
          Say hello →
        </a>
      </div>
    </section>
  );
}
