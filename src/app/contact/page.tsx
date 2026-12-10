import type { Metadata } from "next";
import Contact from "@/components/Contact";
import SoundProvider from "@/components/SoundProvider";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact — ${profile.name}`,
  description:
    "Contact Abhijit Guragain — Frontend Engineer. Email, phone, LinkedIn, GitHub, CodePen.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: `${siteUrl}/contact`,
    title: `Contact — ${profile.name}`,
    description: "Contact Abhijit Guragain — Frontend Engineer.",
    siteName: profile.name,
  },
};

export default function ContactPage() {
  return (
    <>
      <SoundProvider />
      <Contact />
    </>
  );
}
