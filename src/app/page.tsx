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

      {/* Text-only preloader (no progress bar or counter) */}
      <div id="preloader">
        <div className="pre-name">
          <span>
            Abhijit&nbsp;Guragain<span className="accent-dot">.</span>
          </span>
        </div>
      </div>

      <Navbar />
      {/* Centered content container — caps width on large screens so content
         doesn't spread edge-to-edge, leaving a gap on the left and right. */}
      <div className="mx-auto max-w-7xl">
        <Hero />
      </div>
      <Marquee />
      <div className="mx-auto max-w-7xl">
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </div>
      <Footer />

      <FxInit />
    </>
  );
}
