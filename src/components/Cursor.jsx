// src/components/Cursor.jsx
import { useEffect, useRef } from "react";

export default function Cursor() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    // Check if device supports touch
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const moveCursor = (e) => {
      if (cursorRef.current && ringRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;

        ringRef.current.style.left = `${e.clientX}px`;
        ringRef.current.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="hidden md:block fixed w-2 h-2 bg-[#00F5FF] rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 shadow-[0_0_20px_rgba(0,245,255,0.8)]"
        style={{ left: "-100px", top: "-100px" }}
      />
      <div
        ref={ringRef}
        className="hidden md:block fixed w-8 h-8 border-2 border-[rgba(0,245,255,0.5)] rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-[left_top] duration-75 ease-out"
        style={{ left: "-100px", top: "-100px" }}
      />
    </>
  );
}
