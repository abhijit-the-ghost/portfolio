'use client';

import { useState } from 'react';

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav id="nav" className={menuOpen ? 'menu-open' : ''}>
      <a href="#top" className="logo">
        abhijit<em>.dev</em>
      </a>
      <ul className="nav-links">
        {navLinks.map((l) => (
          <li key={l.id}>
            <a href={`#${l.id}`}>{l.label}</a>
          </li>
        ))}
      </ul>
      <a href="#contact" className="nav-cta">Let’s talk →</a>
      <button
        className="burger"
        id="burger"
        aria-label="Menu"
        onClick={() => setMenuOpen((p) => !p)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}
