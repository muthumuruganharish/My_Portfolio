// src/App.jsx
import React, { useEffect } from "react";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  useEffect(() => {
    // Scroll-reveal IntersectionObserver logic
    const reveals = document.querySelectorAll(".reveal-on-scroll");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="font-sans bg-[#050A14] text-white overflow-x-hidden min-h-screen relative selection:bg-[#00F5FF]/30 selection:text-white md:cursor-none">
      {/* Custom trailing cursor */}
      <Cursor />

      {/* Floating Space Orbs */}
      <div className="orbs fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="orb absolute rounded-full filter blur-[80px] opacity-18 w-[600px] h-[600px] bg-radial from-[#00F5FF] to-transparent -top-[100px] -left-[150px] animate-drift1"></div>
        <div className="orb absolute rounded-full filter blur-[80px] opacity-18 w-[500px] h-[500px] bg-radial from-[#BF5FFF] to-transparent -bottom-[100px] -right-[100px] animate-drift2"></div>
        <div className="orb absolute rounded-full filter blur-[80px] opacity-18 w-[400px] h-[400px] bg-radial from-[#FF6B6B] to-transparent top-[40%] left-[60%] animate-drift3"></div>
        <div className="orb absolute rounded-full filter blur-[80px] opacity-18 w-[300px] h-[300px] bg-radial from-[#00F5FF] to-transparent bottom-[20%] left-[10%] animate-drift4"></div>
        <div className="orb absolute rounded-full filter blur-[80px] opacity-18 w-[250px] h-[250px] bg-radial from-[#BF5FFF] to-transparent top-[20%] right-[20%] animate-drift5"></div>
      </div>

      {/* Structured Sections */}
      <div className="relative z-10">
        <Nav />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;
