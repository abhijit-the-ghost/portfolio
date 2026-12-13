import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Footer from "@/components/Footer";
import FxInit from "@/components/FxInit";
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
      <Navbar />
      <div style={{ paddingTop: "3.5rem" }}>
        <About />
      </div>
      <Footer />
      <FxInit />
    </>
  );
}
