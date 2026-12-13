import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import FxInit from "@/components/FxInit";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: `Experience — ${profile.name}`,
  description:
    "Experience of Abhijit Guragain — Frontend Web Developer at Insight Workshop since March 2023.",
  alternates: { canonical: "/experience" },
  openGraph: {
    type: "website",
    url: `${siteUrl}/experience`,
    title: `Experience — ${profile.name}`,
    description:
      "Experience of Abhijit Guragain — Frontend Web Developer at Insight Workshop.",
    siteName: profile.name,
  },
};

export default function ExperiencePage() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: "3.5rem" }}>
        <Experience />
      </div>
      <Footer />
      <FxInit />
    </>
  );
}
