"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FileDown } from "lucide-react";
import { BrandMarkIcon } from "@/assets/icons";
import ThemeToggle from "@/components/ThemeToggle";

const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "personal-projects", label: "Personal" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const pathname = usePathname();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = navLinks.map((l) => l.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      if (window.scrollY < 160) {
        setActiveId("");
        return;
      }
      let current = "";
      for (const section of sections) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [pathname]);

  const resolvedActive = pathname.startsWith("/projects")
    ? "personal-projects"
    : pathname !== "/"
      ? pathname.slice(1)
      : activeId;

  return (
    <nav id="nav" className={menuOpen ? "menu-open" : ""}>
      <Link href="/#top" className="logo" onClick={() => setMenuOpen(false)}>
        <BrandMarkIcon width={26} height={26} />
        <span>
          abhijit<em>.dev</em>
        </span>
      </Link>

      <ul className="nav-links">
        {navLinks.map((l) => (
          <li key={l.id}>
            <Link
              href={`/#${l.id}`}
              className={resolvedActive === l.id ? "active" : undefined}
              onClick={() => {
                setActiveId(l.id);
                setMenuOpen(false);
              }}
            >
              {l.label}
            </Link>
          </li>
        ))}
        {menuOpen && (
          <li>
            <a
              href="/cv/Abhijit_Guragain_Resume.pdf"
              download="Abhijit_Guragain_Resume.pdf"
              onClick={() => setMenuOpen(false)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <FileDown size={18} strokeWidth={1.8} />
              Download CV
            </a>
          </li>
        )}
      </ul>

      <div className="nav-actions">
        <a
          href="/cv/Abhijit_Guragain_Resume.pdf"
          download="Abhijit_Guragain_Resume.pdf"
          className="nav-cv"
        >
          <FileDown size={14} strokeWidth={1.8} />
          <span>CV</span>
        </a>
        <ThemeToggle />
      </div>

      <div className="nav-mobile-controls">
        <ThemeToggle />
        <button
          type="button"
          className="burger"
          id="burger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
