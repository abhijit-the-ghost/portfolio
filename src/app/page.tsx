import type { Metadata } from "next";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import SoundProvider from "@/components/SoundProvider";
import { profile } from "@/content/profile";
import { skills } from "@/content/skills";
import { siteUrl } from "@/lib/site";

// Canonical for the home page (title/description come from the layout defaults).
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// schema.org Person — every value is a fact from src/content/*.ts.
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

// Section order per memory.md: Hero → About → Selected work → Skills → Experience → Contact.
// Selected Work renders only featured projects (DSA Visualization featured first).
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SoundProvider />
      <Hero />
      <About />
      <Projects featured heading="Selected Work" intro="Featured work — DSA Visualization leads the grid." />
      <Skills />
      <Experience />
      <Contact />
    </>
  );
}
