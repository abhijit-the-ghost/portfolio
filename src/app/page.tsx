import type { Metadata } from "next";
import SoundProvider from "@/components/SoundProvider";
import AntigravityBackground from "@/components/AntigravityBackground";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import { profile } from "@/content/profile";
import { skills } from "@/content/skills";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: `${profile.name} — Frontend Engineer`,
  description:
    "Frontend Engineer building creative, interactive and maintainable UI. Based in Kathmandu, Nepal.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: `${siteUrl}/`,
    title: `${profile.name} — Frontend Engineer`,
    description:
      "Frontend Engineer building creative, interactive and maintainable UI. Based in Kathmandu, Nepal.",
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Frontend Engineer`,
    description:
      "Frontend Engineer building creative, interactive and maintainable UI. Based in Kathmandu, Nepal.",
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
      <SoundProvider />
      <main className="flex flex-col min-h-screen bg-bg text-text">
        {/* Antigravity particle background — fills the viewport, theme-aware */}
        <div className="fixed inset-0 z-0 w-full h-full">
          <AntigravityBackground className="w-full h-full" />
        </div>

        {/* Hero content — sits on top of the particle field */}
        <section
          id="hero"
          className="relative z-10 flex items-center justify-center min-h-[100dvh] w-full overflow-hidden px-6 pt-24 pb-32 md:pt-40 md:pb-40"
        >
          <Hero />
        </section>

        {/* Scroll-down cue */}
        <section className="relative z-10 px-6 py-24 text-center">
          <p className="text-sm font-mono uppercase tracking-[0.3em] text-muted mb-6">
            scroll down
          </p>
          <div className="flex justify-center">
            <div className="w-1 h-16 bg-border animate-pulse" />
          </div>
        </section>

        {/* Scrollable sections — each is a full viewport step */}
        <About />
        <Skills />
        <Projects featured heading="Selected Work" intro="Featured work — DSA Visualization leads the grid." />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
