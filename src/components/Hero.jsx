// src/components/Hero.jsx
import React from "react";
import profileImg from "../assets/profile.jpg";

export default function Hero() {

  const firstName = "".split("");
  const lastName = "HARISH".split("");

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center p-6 md:p-24 overflow-hidden bg-transparent text-[var(--white)] relative z-10"
    >
      <div className="hero-inner max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Side: Staggered animated name and text */}
        <div className="hero-text text-left select-none z-10">
          <p className="hero-greeting text-xs text-[var(--cyan)] uppercase tracking-[0.25em] mb-3 font-semibold animate-fadeDown">
            👋 Hello World, I’m
          </p>
          <h1 className="hero-name text-4xl sm:text-6xl font-[Orbitron] font-black leading-none mb-4 flex flex-col gap-2">
            <span className="flex flex-wrap gap-x-3 gap-y-1">
              {firstName.map((char, index) => (
                <span
                  key={index}
                  className="inline-block animate-fadeUp hover:text-[var(--cyan)] hover:scale-110 transition-all cursor-default"
                  style={{
                    animationDelay: `${index * 50}ms`,
                    animationFillMode: "both"
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </span>
            <span className="flex flex-wrap gap-x-3 gap-y-1">
              {lastName.map((char, index) => (
                <span
                  key={index}
                  className="inline-block animate-fadeUp hover:text-[var(--violet)] hover:scale-110 transition-all cursor-default"
                  style={{
                    animationDelay: `${(firstName.length + index) * 50}ms`,
                    animationFillMode: "both"
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </span>
          </h1>

          <p className="hero-title text-lg md:text-xl text-[var(--violet)] font-semibold mb-6 tracking-wide drop-shadow-[var(--glow-violet)] animate-fadeUp animate-delay-1000">
            MERN Stack Developer
          </p>
          
          <p className="hero-tagline text-[var(--gray)] text-base leading-relaxed max-w-[460px] mb-8 animate-fadeUp animate-delay-1000">
            I build things that live on the web — and defy gravity.
          </p>

          <div className="hero-btns flex flex-wrap gap-4 animate-fadeUp animate-delay-1000">
            <a
              href="#projects"
              className="btn-primary inline-block px-8 py-3 border border-[var(--cyan)] text-[var(--cyan)] font-[Orbitron] text-xs font-semibold uppercase tracking-widest rounded transition-all duration-300 relative overflow-hidden before:absolute before:inset-0 before:bg-[var(--cyan)] before:-translate-x-full before:hover:translate-x-0 before:transition-transform before:duration-300 hover:text-[#050A14] hover:shadow-[var(--glow-cyan)] hover:scale-105"
            >
              <span className="relative z-10">View Projects</span>
            </a>
            <a
              href="#contact"
              className="btn-secondary inline-block px-8 py-3 bg-[rgba(191,95,255,0.1)] border border-[rgba(191,95,255,0.4)] text-[var(--violet)] font-[Orbitron] text-xs font-semibold uppercase tracking-widest rounded transition-all duration-300 hover:bg-[rgba(191,95,255,0.2)] hover:shadow-[var(--glow-violet)] hover:scale-105"
            >
              Contact Me
            </a>
          </div>

          <div className="hero-links flex gap-6 mt-8 animate-fadeUp animate-delay-1000">
            <a href="https://github.com/muthumuruganharish" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[var(--gray)] text-sm hover:text-[var(--cyan)] transition-colors duration-300">
              <span className="font-[Orbitron]">⌥</span> GitHub
            </a>
            <a href="https://linkedin.com/in/muthumuruganharish" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[var(--gray)] text-sm hover:text-[var(--cyan)] transition-colors duration-300">
              <span className="font-[Orbitron]">◈</span> LinkedIn
            </a>
          </div>
        </div>

        {/* Right Side: Orb / levitating profile with orbiting ring decorations */}
        <div className="hero-visual flex justify-center items-center relative z-10 animate-fadeUp animate-delay-700">
          <div className="photo-container w-64 h-[360px] sm:w-80 sm:h-[420px] relative">
            {/* Pulsing orbital rings */}
            <div className="photo-ring-outer absolute inset-[-25px] rounded-full border border-[rgba(0,245,255,0.2)] animate-spinSlow"></div>
            <div className="photo-ring-inner absolute inset-[-10px] rounded-full border-dashed border-[rgba(191,95,255,0.3)] animate-spinSlow animate-reverse"></div>
            
            {/* Decorative orbit nodes */}
            <div className="absolute w-3 h-3 bg-[var(--cyan)] rounded-full -top-4 left-1/2 -translate-x-1/2 shadow-[var(--glow-cyan)] animate-ping"></div>
            <div className="absolute w-2 h-2 bg-[var(--violet)] rounded-full -bottom-2 left-1/4 shadow-[var(--glow-violet)]"></div>

            {/* Glassmorphic photo frame with anti-gravity drift */}
            <div className="photo-frame w-full h-full overflow-hidden rounded-2xl border-2 border-[rgba(0,245,255,0.35)] shadow-[0_0_40px_rgba(0,245,255,0.2),0_0_80px_rgba(191,95,255,0.1)] animate-floatPhoto">
              <img
                src={profileImg}
                alt="Muthu Murugan Harish Profile"
                className="w-full h-full object-cover object-[center_20%] select-none pointer-events-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
