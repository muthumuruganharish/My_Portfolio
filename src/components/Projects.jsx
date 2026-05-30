// src/components/Projects.jsx
import React from "react";

export default function Projects() {
  const projects = [
    {
      num: "01 / HEALTH TECH",
      title: "GEN AI ASSISTANT FOR HEALTH RECORD MANAGEMENT",
      tags: ["React.js", "Tailwind CSS", "JWT", "Axios"],
      points: [
        "Integrated high-performance Gen AI models to instantly parse complex clinical summaries and history documents.",
        "Built responsive client modules and layouts leveraging custom Tailwind CSS elements and styled UI workflows.",
        "Implemented secured stateless operations protecting patient privacy via JSON Web Tokens and standard headers."
      ],
      link: "https://github.com/muthumuruganharish"
    },
    {
      num: "02 / DATABASE SYSTEM",
      title: "ACADEMIC RECORD MANAGEMENT SYSTEM",
      tags: ["MongoDB", "Express.js", "React.js", "Node.js", "RBAC"],
      points: [
        "Architected clean MERN workflows to organize multi-tier academic grades and administrative configurations.",
        "Engineered secure Role-Based Access Control (RBAC) schemas protecting high-level student records.",
        "Optimized MongoDB data schemas to ensure lightning-fast read operations and transactional safety."
      ],
      link: "https://github.com/muthumuruganharish"
    }
  ];

  // 3D Tilt handler
  const handleMouseMove = (e) => {
    // Disable tilt on touch devices
    if (window.matchMedia("(hover: none)").matches) return;
    
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = -(y - centerY) / 15; // sensitivity adjustment
    const rotateY = (x - centerX) / 15;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <section id="projects" className="py-20 bg-transparent relative z-10">
      <div className="section-wrap max-w-6xl mx-auto px-6 reveal-on-scroll">
        <p className="section-label font-[Orbitron] text-xs text-[var(--cyan)] tracking-[0.3em] uppercase mb-3">
          Portfolio
        </p>
        <h2 className="section-title font-[Orbitron] text-3xl md:text-4xl font-bold mb-12 bg-gradient-to-r from-[var(--white)] via-[var(--white)] to-[var(--cyan)] bg-clip-text text-transparent">
          Featured Projects
        </h2>

        <div className="projects-grid grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className="project-card relative bg-[rgba(255,255,255,0.03)] border border-[rgba(0,245,255,0.12)] rounded-2xl p-8 backdrop-blur-lg transition-transform duration-200 ease-out select-none flex flex-col justify-between"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transformStyle: "preserve-3d",
                transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)"
              }}
            >
              {/* Colored top hover edge */}
              <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[var(--cyan)] to-[var(--violet)] opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-t-2xl"></div>

              <div>
                <p className="proj-num font-[Orbitron] text-[10px] text-[var(--violet)] tracking-[0.2em] mb-3 font-semibold">
                  {proj.num}
                </p>
                <h3 className="proj-title font-[Orbitron] text-base font-bold text-[var(--white)] mb-4 leading-snug drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                  {proj.title}
                </h3>
                
                <div className="proj-tags flex flex-wrap gap-2 mb-6">
                  {proj.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="proj-tag px-3 py-1 bg-[rgba(0,245,255,0.06)] border border-[rgba(0,245,255,0.2)] text-[var(--cyan)] text-[10px] font-semibold rounded-sm tracking-wider uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <ul className="proj-points list-none mb-8 space-y-2">
                  {proj.points.map((pt, pIdx) => (
                    <li
                      key={pIdx}
                      className="text-[var(--gray)] text-sm leading-relaxed pl-4 relative before:content-['▹'] before:absolute before:left-0 before:text-[var(--violet)]"
                    >
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proj-link inline-flex items-center gap-1.5 text-[var(--cyan)] text-xs font-semibold tracking-widest uppercase hover:gap-3 hover:text-shadow-[var(--glow-cyan)] transition-all duration-300 font-[Orbitron]"
                >
                  View Project <span className="text-sm">➔</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
