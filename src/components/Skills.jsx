// src/components/Skills.jsx
import React from "react";

export default function Skills() {
  const skillCategories = [
    {
      category: "Languages",
      badgeColor: "cyan",
      badges: ["JavaScript", "HTML5", "CSS3", "Java", "SQL"]
    },
    {
      category: "Frontend",
      badgeColor: "violet",
      badges: ["React.js", "Redux Toolkit", "Tailwind CSS", "Bootstrap", "Vanilla JS"]
    },
    {
      category: "Backend",
      badgeColor: "cyan",
      badges: ["Node.js", "Express.js", "RESTful APIs", "JWT", "Axios"]
    },
    {
      category: "Database",
      badgeColor: "violet",
      badges: ["MongoDB", "Mongoose ODM", "MySQL", "PostgreSQL"]
    },
    {
      category: "Tools",
      badgeColor: "white",
      badges: ["Git & GitHub", "VS Code", "Vite", "Postman", "NPM"]
    },
    {
      category: "Concepts",
      badgeColor: "white",
      badges: ["OOPs", "Data Structures", "RBAC", "MVC Architecture", "Agile Methodologies"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-transparent relative z-10">
      <div className="section-wrap max-w-6xl mx-auto px-6 reveal-on-scroll">
        <p className="section-label font-[Orbitron] text-xs text-[var(--cyan)] tracking-[0.3em] uppercase mb-3">
          Abilities
        </p>
        <h2 className="section-title font-[Orbitron] text-3xl md:text-4xl font-bold mb-12 bg-gradient-to-r from-[var(--white)] via-[var(--white)] to-[var(--cyan)] bg-clip-text text-transparent">
          Skills Universe
        </h2>

        <div className="skills-categories flex flex-col gap-10">
          {skillCategories.map((cat, catIdx) => (
            <div key={catIdx} className="skills-category-group text-left">
              <p className="skill-cat-label font-[Orbitron] text-[10px] text-[var(--gray)] tracking-[0.2em] uppercase mb-4 font-semibold">
                {cat.category}
              </p>
              
              <div className="badges flex flex-wrap gap-3">
                {cat.badges.map((badge, bIdx) => {
                  // Determine color classes
                  let badgeClass = "badge-white";
                  if (cat.badgeColor === "cyan") badgeClass = "badge-cyan";
                  else if (cat.badgeColor === "violet") badgeClass = "badge-violet";

                  return (
                    <span
                      key={bIdx}
                      className={`badge ${badgeClass} inline-block px-5 py-2.5 rounded-sm text-sm font-medium tracking-wide border cursor-default select-none transition-all duration-300 hover:scale-105`}
                      style={{
                        animation: "floatBadge 3s ease-in-out infinite",
                        animationDelay: `${(catIdx * 150) + (bIdx * 100)}ms`
                      }}
                    >
                      {badge}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Styled badge styles using standard Tailwind configs, custom selectors inside index.css */}
      <style>{`
        .badge-cyan {
          background: rgba(0, 245, 255, 0.06);
          border-color: rgba(0, 245, 255, 0.25);
          color: var(--cyan);
        }
        .badge-cyan:hover {
          background: rgba(0, 245, 255, 0.18);
          border-color: var(--cyan);
          box-shadow: var(--glow-cyan);
        }
        
        .badge-violet {
          background: rgba(191, 95, 255, 0.06);
          border-color: rgba(191, 95, 255, 0.25);
          color: var(--violet);
        }
        .badge-violet:hover {
          background: rgba(191, 95, 255, 0.18);
          border-color: var(--violet);
          box-shadow: var(--glow-violet);
        }

        .badge-white {
          background: rgba(255, 255, 255, 0.03);
          border-color: rgba(255, 255, 255, 0.15);
          color: rgba(255, 255, 255, 0.85);
        }
        .badge-white:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.5);
          color: var(--white);
        }

        @keyframes floatBadge {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>
    </section>
  );
}
