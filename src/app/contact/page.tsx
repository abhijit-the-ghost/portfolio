import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FxInit from "@/components/FxInit";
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
      <Navbar />
      <div style={{ paddingTop: "3.5rem" }}>
        <Contact />
      </div>
      <Footer />
      <FxInit />
    </>
  );
}
