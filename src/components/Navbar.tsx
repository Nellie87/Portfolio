"use client";
import { useState, useEffect } from "react";

const links = ["About", "Experience", "Projects", "Hackathons", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#hero" className="font-display font-bold text-xl text-[#0d3d34]">
          NN<span className="text-[#1a6b5c]">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="nav-link text-sm font-medium text-gray-700 hover:text-[#1a6b5c] transition-colors"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="mailto:nelliwndungu@gmail.com"
          className="hidden md:inline-flex items-center gap-2 bg-[#1a6b5c] text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-[#155e50] transition-colors"
        >
          Hire Me
        </a>

        {/* Hamburger */}
        <button
          className="md:hidden text-[#1a6b5c]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-[#e4f0ec] px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-gray-700 font-medium hover:text-[#1a6b5c]"
              onClick={() => setOpen(false)}
            >
              {l}
            </a>
          ))}
          <a
            href="mailto:nelliwndungu@gmail.com"
            className="bg-[#1a6b5c] text-white text-sm font-semibold px-5 py-2 rounded-full text-center"
            onClick={() => setOpen(false)}
          >
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
}
