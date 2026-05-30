// src/components/Nav.jsx
import React, { useState, useEffect } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const navItems = [
    { label: "About", href: "#about", targetId: "about" },
    { label: "Skills", href: "#skills", targetId: "skills" },
    { label: "Experience", href: "#experience", targetId: "experience" },
    { label: "Projects", href: "#projects", targetId: "projects" },
    { label: "Education", href: "#education", targetId: "education" },
    { label: "Contact", href: "#contact", targetId: "contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150; // offset adjustment
      
      const sections = ["hero", "about", "skills", "experience", "projects", "education", "contact"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-6 py-4 md:px-12 md:py-5 flex items-center justify-between bg-[rgba(5,10,20,0.7)] backdrop-blur-xl border-b border-[rgba(0,245,255,0.08)] select-none">
      <a href="#hero" className="logo font-[Orbitron] font-black text-xl text-[var(--cyan)] tracking-widest drop-shadow-[var(--glow-cyan)] hover:scale-105 transition-transform duration-300">
        MMH
      </a>

      {/* Desktop navigation */}
      <ul className="nav-links hidden md:flex items-center gap-10 list-none">
        {navItems.map((item, idx) => (
          <li key={idx}>
            <a
              href={item.href}
              className={`font-[Orbitron] text-xs font-semibold tracking-widest uppercase transition-colors duration-300 relative py-1 hover:text-[var(--cyan)] ${
                activeSection === item.targetId ? "text-[var(--cyan)]" : "text-[var(--gray)]"
              }`}
            >
              {item.label}
              {/* Cyan active section underline */}
              {activeSection === item.targetId && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[var(--cyan)] shadow-[var(--glow-cyan)] animate-fadeDown"></span>
              )}
            </a>
          </li>
        ))}
      </ul>

      {/* Hamburger icon for mobile view */}
      <button
        className="hamburger flex flex-col gap-1.5 md:hidden focus:outline-none"
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle navigation menu"
      >
        <span className={`block w-6 h-[1.5px] bg-[var(--cyan)] transition-transform duration-300 ${open ? "rotate-45 translate-y-[8px]" : ""}`}></span>
        <span className={`block w-6 h-[1.5px] bg-[var(--cyan)] transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`}></span>
        <span className={`block w-6 h-[1.5px] bg-[var(--cyan)] transition-transform duration-300 ${open ? "-rotate-45 -translate-y-[8px]" : ""}`}></span>
      </button>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed top-[56px] left-0 right-0 bg-[rgba(5,10,20,0.96)] border-b border-[rgba(0,245,255,0.12)] backdrop-blur-xl p-6 transition-all duration-300 ease-in-out ${
          open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col gap-6 list-none text-center">
          {navItems.map((item, idx) => (
            <li key={idx}>
              <a
                href={item.href}
                className={`block font-[Orbitron] text-xs font-semibold tracking-widest uppercase py-2 hover:text-[var(--cyan)] ${
                  activeSection === item.targetId ? "text-[var(--cyan)]" : "text-[var(--gray)]"
                }`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
