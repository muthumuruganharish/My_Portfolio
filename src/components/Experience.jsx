// src/components/Experience.jsx
import React from "react";

export default function Experience() {
  const experiences = [
    {
      title: "MERN Stack Developer Intern",
      company: "Top Tech Developer",
      date: "2025 - Present",
      points: [
        "Architected full-stack enterprise modules using React.js, Node.js, Express.js, and MongoDB.",
        "Created secured role-based authorization modules incorporating modern JSON Web Tokens (JWT).",
        "Streamlined API consumption logic with Axios and Redux Toolkit, decreasing client payload sizes.",
        "Optimized MongoDB data schemas to ensure lightning-fast read operations and transactional safety."
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-transparent relative z-10">
      <div className="section-wrap max-w-6xl mx-auto px-6 reveal-on-scroll">
        <p className="section-label font-[Orbitron] text-xs text-[var(--cyan)] tracking-[0.3em] uppercase mb-3">
          Journey
        </p>
        <h2 className="section-title font-[Orbitron] text-3xl md:text-4xl font-bold mb-12 bg-gradient-to-r from-[var(--white)] via-[var(--white)] to-[var(--cyan)] bg-clip-text text-transparent">
          Experience
        </h2>

        {/* Timeline block */}
        <div className="timeline relative pl-8 border-l border-gradient-y from-transparent via-[var(--cyan)] to-transparent">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="timeline-item relative mb-8 p-6 bg-[rgba(255,255,255,0.03)] border border-[rgba(0,245,255,0.12)] rounded-md backdrop-blur-md transition-all duration-300 hover:border-[rgba(0,245,255,0.4)] hover:shadow-[0_0_30px_rgba(0,245,255,0.08)] hover:translate-x-1.5"
            >
              {/* Radar pulse radar timeline node */}
              <div className="absolute left-[-2.5rem] top-7 w-2.5 h-2.5 bg-[var(--cyan)] rounded-full shadow-[var(--glow-cyan)]">
                <span className="absolute inset-0 rounded-full bg-[var(--cyan)] opacity-75 animate-ping"></span>
              </div>

              <h3 className="tl-title font-[Orbitron] text-sm font-semibold text-[var(--white)] mb-1">
                {exp.title}
              </h3>
              
              <p className="tl-company text-[var(--cyan)] text-xs font-semibold mb-1 tracking-wider">
                {exp.company}
              </p>
              
              <p className="tl-date text-[var(--gray)] text-[10px] tracking-widest uppercase mb-4">
                {exp.date}
              </p>

              <ul className="tl-points list-none space-y-2">
                {exp.points.map((pt, pIdx) => (
                  <li
                    key={pIdx}
                    className="text-[var(--gray)] text-sm leading-relaxed pl-4 relative before:content-['▹'] before:absolute before:left-0 before:text-[var(--cyan)]"
                  >
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
