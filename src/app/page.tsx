import type { Metadata } from "next";
import Hero from "@/components/Hero";
import SoundProvider from "@/components/SoundProvider";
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
      <Hero />
    </>
  );
}
