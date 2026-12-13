import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { ThemeProvider } from "@/components/ThemeProvider";
import ThemeToggle from "@/components/ThemeToggle";
import { profile, bioShort } from "@/content/profile";
import { skills } from "@/content/skills";
import { siteUrl } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

// JetBrains Mono (the JetBrains IDE font) is loaded once — it powers the mono labels.

/* Hero name face — Orenza Bold (Sigit Dwipa Raharjo / Nirmana Visual), self-hosted
   from src/app/fonts because it is not on Google Fonts. The file is the free
   "Demo" cut, licensed for personal use, and declares usWeightClass 400, so it is
   mapped to weight 400 and must NOT be paired with font-bold (that would trigger
   synthetic emboldening on a face that is already drawn bold). */
const orenza = localFont({
  src: "./fonts/OrenzaBoldDemoRegular-XGzEP.otf",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-orenza",
});

const defaultTitle = `${profile.name} — Frontend Engineer`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s — ${profile.name}`,
  },
  description: bioShort,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    profile.name,
    "Frontend Engineer",
    "Insight Workshop",
    ...skills.flatMap((group) => group.items),
    profile.location,
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: defaultTitle,
    description: bioShort,
    siteName: profile.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: bioShort,
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0F14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${orenza.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <ThemeProvider>
      <head>
        {/* Fonts — matches sample.html exactly */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        {/* Motion libraries — matches sample.html exactly (CDN, deferred) */}
        <script
          src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"
          defer
        ></script>
        <script
          src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"
          defer
        ></script>
        <script src="https://unpkg.com/lenis@1.1.14/dist/lenis.min.js" defer></script>
      </head>
      <body className="min-h-full flex flex-col lg:flex-row overflow-x-hidden">
        {/* No-JS fallback: Reveal mounts with inline opacity:0 */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Sidebar />
        {/* Theme switcher — top right corner of the window */}
        <ThemeToggle className="fixed top-6 right-6 z-50" />
        {/* Document is the scroller so Lenis + ScrollTrigger can drive it (sample.html
            scrolls the document, not a nested container). `scroll-smooth` keeps hash
            links gliding; reduced-motion falls back to auto via globals.css. */}
        <main className="flex-1 flex flex-col bg-bg scroll-smooth">
          {children}
        </main>
      </body>
    </ThemeProvider>
    </html>
  );
}
