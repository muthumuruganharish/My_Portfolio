// src/components/About.jsx
import React from "react";
import profileImg from "../assets/profile.jpg";

export default function About() {
  return (
    <section id="about" className="py-20 bg-transparent relative z-10">
      <div className="section-wrap max-w-6xl mx-auto px-6 reveal-on-scroll">
        <p className="section-label font-[Orbitron] text-xs text-[var(--cyan)] tracking-[0.3em] uppercase mb-3">
          About Me
        </p>
        <h2 className="section-title font-[Orbitron] text-3xl md:text-4xl font-bold mb-12 bg-gradient-to-r from-[var(--white)] via-[var(--white)] to-[var(--cyan)] bg-clip-text text-transparent">
          The Developer Space
        </h2>

        {/* Glassmorphic card */}
        <div className="about-grid grid grid-cols-1 md:grid-cols-[300px_1fr] gap-12 items-center bg-[rgba(255,255,255,0.03)] border border-[rgba(0,245,255,0.12)] rounded-2xl p-8 md:p-12 backdrop-blur-lg shadow-[0_10px_40px_rgba(0,0,0,0.3)] relative overflow-hidden">
          {/* Subtle floating background dots inside the card */}
          <div className="absolute inset-0 pointer-events-none opacity-20">
            <div className="absolute w-1 h-1 bg-white rounded-full top-[10%] left-[20%] animate-ping" style={{ animationDuration: '4s' }}></div>
            <div className="absolute w-1 h-1 bg-white rounded-full top-[70%] left-[80%] animate-ping" style={{ animationDuration: '6s' }}></div>
            <div className="absolute w-1.5 h-1.5 bg-[var(--cyan)] rounded-full top-[40%] left-[15%] animate-ping" style={{ animationDuration: '8s' }}></div>
          </div>

          {/* Left: initials avatar in neon orbit */}
          <div className="about-photo-wrap flex justify-center items-center relative h-56 w-56 mx-auto">
            <div className="photo-ring-outer absolute inset-0 rounded-full border border-[rgba(0,245,255,0.4)] animate-spinSlow flex items-center justify-center">
              <div className="absolute w-3 h-3 bg-[var(--cyan)] rounded-full -top-1.5 shadow-[var(--glow-cyan)]"></div>
            </div>
            <div className="photo-ring-inner absolute inset-4 rounded-full border-dashed border-[rgba(191,95,255,0.4)] animate-spinSlow animate-reverse"></div>
            
            <div className="about-avatar flex items-center justify-center w-40 h-40 overflow-hidden bg-[rgba(5,10,20,0.8)] border border-[rgba(0,245,255,0.2)] rounded-full shadow-[0_0_30px_rgba(0,245,255,0.25)] select-none">
              <img
                src={profileImg}
                alt="Muthu Murugan Harish Avatar"
                className="w-full h-full object-cover object-[center_20%]"
              />
            </div>
          </div>


          {/* Right: Biography summary */}
          <div className="about-text text-left space-y-5 relative z-10">
            <p className="text-[var(--gray)] leading-relaxed text-base">
              Hi, I'm <strong className="text-[var(--white)] font-semibold">Muthu Murugan Harish</strong>, a highly motivated and versatile <strong className="text-[var(--cyan)] font-semibold">MERN Stack Developer</strong> who thrives on building scalable, efficient, and beautifully polished applications. I specialize in full-stack JavaScript architectures that live seamlessly on the web.
            </p>
            <p className="text-[var(--gray)] leading-relaxed text-base">
              My engineering approach centers around clean system designs, responsive interfaces, and strict focus on database optimization. With experience in modern database management systems and agile methodologies, I seek to turn abstract ideas into production-ready software solutions.
            </p>

            <div className="about-stats flex flex-wrap gap-8 pt-4">
              <div className="stat text-left">
                <div className="stat-num font-[Orbitron] text-3xl font-extrabold text-[var(--cyan)] drop-shadow-[var(--glow-cyan)]">
                  8.0
                </div>
                <div className="stat-label text-[10px] text-[var(--gray)] uppercase tracking-[0.2em] font-semibold">
                  B.Tech IT CGPA
                </div>
              </div>
              <div className="stat text-left">
                <div className="stat-num font-[Orbitron] text-3xl font-extrabold text-[var(--violet)] drop-shadow-[var(--glow-violet)]">
                  MERN
                </div>
                <div className="stat-label text-[10px] text-[var(--gray)] uppercase tracking-[0.2em] font-semibold">
                  Primary Stack
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
