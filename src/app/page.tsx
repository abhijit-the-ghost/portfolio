import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FxInit from "@/components/FxInit";
import { profile } from "@/content/profile";
import { skills } from "@/content/skills";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: `${profile.name} — Frontend Developer`,
  description:
    "Abhijit Guragain — Frontend Developer with 3+ years of experience building React & Next.js applications. Kathmandu, Nepal.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: `${siteUrl}/`,
    title: `${profile.name} — Frontend Developer`,
    description:
      "Abhijit Guragain — Frontend Developer with 3+ years of experience building React & Next.js applications. Kathmandu, Nepal.",
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Frontend Developer`,
    description:
      "Abhijit Guragain — Frontend Developer with 3+ years of experience building React & Next.js applications. Kathmandu, Nepal.",
  },
};

// schema.org Person
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: `${siteUrl}/`,
  image: `${siteUrl}/opengraph-image`,
  worksFor: {
    "@type": "Organization",
    name: "Insight Workshop",
  },
  knowsAbout: skills.flatMap((group) => group.items),
  sameAs: profile.links
    .filter((l) => l.href.startsWith("http"))
    .map((l) => l.href),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div id="progressBar"></div>
      <div className="cursor-dot"></div>
      <div className="cursor-ring"></div>
      <div className="grain"></div>
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>

      <div id="preloader">
        <div className="pre-name">
          <span>Abhijit&nbsp;Guragain<span className="grad">.</span></span>
        </div>
        <div className="pre-bar">
          <div className="pre-bar-fill"></div>
        </div>
        <div className="pre-count">0%</div>
      </div>

      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />

      {/* Initializes Lenis + GSAP (loaded via CDN in layout.tsx) and runs all
          sample.html motion: preloader, hero entrance, stat counters, scroll
          reveals, parallax orbs, scroll progress, custom cursor, magnetic
          buttons, marquee loop, mobile menu. */}
      <FxInit />
    </>
  );
}
