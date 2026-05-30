// src/components/Education.jsx
import React from "react";

export default function Education() {
  return (
    <section id="education" className="py-20 bg-transparent relative z-10">
      <div className="section-wrap max-w-6xl mx-auto px-6 reveal-on-scroll">
        <p className="section-label font-[Orbitron] text-xs text-[var(--cyan)] tracking-[0.3em] uppercase mb-3">
          Academic Profile
        </p>
        <h2 className="section-title font-[Orbitron] text-3xl md:text-4xl font-bold mb-12 bg-gradient-to-r from-[var(--white)] via-[var(--white)] to-[var(--cyan)] bg-clip-text text-transparent">
          Education
        </h2>

        {/* Glassmorphic card */}
        <div className="edu-card flex flex-col sm:flex-row gap-8 items-center bg-[rgba(255,255,255,0.03)] border border-[rgba(0,245,255,0.12)] rounded-2xl p-8 md:p-10 backdrop-blur-lg transition-all duration-300 hover:border-[rgba(0,245,255,0.3)] hover:shadow-[0_0_40px_rgba(0,245,255,0.08)] max-w-2xl mx-auto relative overflow-hidden">
          {/* Floating graduation cap decoration */}
          <div className="edu-icon text-5xl flex-shrink-0 animate-floatPhoto select-none">
            🎓
          </div>

          <div className="text-center sm:text-left z-10">
            <h3 className="edu-degree font-[Orbitron] text-base font-bold text-[var(--white)] mb-1 leading-snug">
              Bachelor of Technology in Information Technology
            </h3>
            
            <p className="edu-school text-[var(--cyan)] text-sm mb-1 font-medium tracking-wide">
              Meenakshi College of Engineering
            </p>
            
            <p className="edu-detail text-[var(--gray)] text-xs mb-4 uppercase tracking-wider font-semibold">
              Batch: 2022 – 2026
            </p>
            
            <span className="edu-cgpa inline-block px-4 py-1.5 bg-[rgba(0,245,255,0.08)] border border-[rgba(0,245,255,0.3)] text-[var(--cyan)] font-[Orbitron] text-xs font-semibold rounded-sm">
              CGPA: 8.0 / 10
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
