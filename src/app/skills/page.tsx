import type { Metadata } from "next";
import Skills from "@/components/Skills";
import SoundProvider from "@/components/SoundProvider";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: `Skills — ${profile.name}`,
  description:
    "Skills of Abhijit Guragain — Frontend Engineer. Core: React, TypeScript, Next.js, Tailwind CSS, TanStack Query, Zustand, React Hook Form, Zod. Working knowledge: JavaScript, Vite, Bun, Node.js, Python, Django, PostgreSQL, Elysia, Express, MongoDB, Git, GitHub Actions, NGINX.",
  alternates: { canonical: "/skills" },
  openGraph: {
    type: "website",
    url: `${siteUrl}/skills`,
    title: `Skills — ${profile.name}`,
    description:
      "Skills of Abhijit Guragain — Frontend Engineer.",
    siteName: profile.name,
  },
};

export default function SkillsPage() {
  return (
    <>
      <SoundProvider />
      <Skills />
    </>
  );
}
