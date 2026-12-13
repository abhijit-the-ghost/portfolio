import type { Profile } from "./types";

// Content supplied by the owner. Keep wording as given — never invent copy.
export const profile: Profile = {
  name: "Abhijit Guragain",
  title: "Frontend Engineer @Insight Workshop",
  headline:
    "Frontend Engineer @Insight Workshop | React, TypeScript, Tailwind | Clean UI/UX Systems, Lightweight State (Zustand), & Maintainable Web Architectures",
  about:
    "I code, game, binge-watch series, overthink, and joke a lot. I like building creative, interactive and maintainable UI and I want users to have better user interfaces.",
  location: "Kathmandu, Nepal",
  email: "abhijitguragain546@gmail.com",
  phone: "+977 9843999079",
  links: [
    { label: "GitHub", href: "https://github.com/abhijit-the-ghost/" },
    { label: "LinkedIn", href: "https://linkedin.com/in/abhijit-guragain/" },
    { label: "Instagram", href: "https://instagram.com/ig_abhijit.4/" },
    { label: "YouTube", href: "https://youtube.com/@abhijitguragain" },
    {
      label: "CodePen",
      href: "https://codepen.io/Abhijit-Guragain-the-lessful",
    },
  ],
};

// Short bio carried over from legacy/src/data/site.js (kept; Profile type has no field for it).
export const bioShort =
  "Frontend Engineer with 3+ years building web apps — React, TypeScript, Tailwind, Zustand, TanStack Query.";
