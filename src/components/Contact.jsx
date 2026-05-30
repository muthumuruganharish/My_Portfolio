// src/components/Contact.jsx
import React from "react";

export default function Contact() {
  const contactLinks = [
    {
      label: "Email",
      icon: "✉",
      href: "mailto:muthumuruganharish426@gmail.com",
      colorClass: "hover:border-[var(--cyan)] hover:text-[var(--cyan)] hover:shadow-[var(--glow-cyan)]"
    },
    {
      label: "LinkedIn",
      icon: "◈",
      href: "https://linkedin.com/in/muthumuruganharish",
      colorClass: "hover:border-[var(--violet)] hover:text-[var(--violet)] hover:shadow-[var(--glow-violet)]"
    },
    {
      label: "GitHub",
      icon: "⌥",
      href: "https://github.com/muthumuruganharish",
      colorClass: "hover:border-[var(--cyan)] hover:text-[var(--cyan)] hover:shadow-[var(--glow-cyan)]"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-transparent relative z-10">
      <div className="section-wrap max-w-6xl mx-auto px-6 reveal-on-scroll">
        <div className="contact-inner text-center max-w-2xl mx-auto flex flex-col items-center">
          <p className="section-label font-[Orbitron] text-xs text-[var(--cyan)] tracking-[0.3em] uppercase mb-3">
            Get In Touch
          </p>
          
          <h2 className="section-title font-[Orbitron] text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-[var(--white)] via-[var(--white)] to-[var(--cyan)] bg-clip-text text-transparent">
            Let's build something extraordinary
          </h2>

          {/* Floating envelope icon */}
          <div className="contact-envelope text-5xl mb-8 animate-floatPhoto select-none">
            ✉️
          </div>

          <p className="contact-tagline text-[var(--gray)] text-base leading-relaxed max-w-lg mb-10">
            Have a question, an opportunity, or want to collaborate on a MERN stack project? Feel free to reach out and drop a message.
          </p>

          <div className="contact-links flex flex-wrap justify-center gap-4">
            {contactLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`contact-link flex items-center gap-2 px-6 py-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(0,245,255,0.12)] text-[var(--white)] text-sm font-semibold rounded-full backdrop-blur-md transition-all duration-300 hover:-translate-y-1 ${link.colorClass}`}
              >
                <span className="text-sm font-[Orbitron]">{link.icon}</span>
                <span className="font-sans tracking-wide">{link.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
