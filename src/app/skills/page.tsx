import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Skills from "@/components/Skills";
import Footer from "@/components/Footer";
import FxInit from "@/components/FxInit";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: `Skills — ${profile.name}`,
  description:
    "Skills of Abhijit Guragain — Frontend Engineer. Core: React, TypeScript, Next.js, Tailwind CSS, TanStack Query, Zustand, React Hook Form, Zod.",
  alternates: { canonical: "/skills" },
  openGraph: {
    type: "website",
    url: `${siteUrl}/skills`,
    title: `Skills — ${profile.name}`,
    description: "Skills of Abhijit Guragain — Frontend Engineer.",
    siteName: profile.name,
  },
};

export default function SkillsPage() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: "3.5rem" }}>
        <Skills />
      </div>
      <Footer />
      <FxInit />
    </>
  );
}
