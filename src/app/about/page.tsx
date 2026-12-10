import type { Metadata } from "next";
import About from "@/components/About";
import SoundProvider from "@/components/SoundProvider";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: `About — ${profile.name}`,
  description:
    "About Abhijit Guragain — Frontend Engineer building creative, interactive and maintainable UI.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    url: `${siteUrl}/about`,
    title: `About — ${profile.name}`,
    description:
      "About Abhijit Guragain — Frontend Engineer building creative, interactive and maintainable UI.",
    siteName: profile.name,
  },
};

export default function AboutPage() {
  return (
    <>
      <SoundProvider />
      <About />
    </>
  );
}
