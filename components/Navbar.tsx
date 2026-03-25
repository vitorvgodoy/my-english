"use client";
import { useState, useEffect } from "react";

const sections = [
  { id: "intro", label: "Overview" },
  { id: "who-builds", label: "Who Builds" },
  { id: "water", label: "Water" },
  { id: "energy", label: "Energy" },
  { id: "gallery", label: "Gallery" },
  { id: "trends", label: "Trends" },
  { id: "download", label: "Download" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0a0c10]/95 backdrop-blur border-b border-[#1e2330]" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <span className="font-display text-xs font-bold text-[#00ff88] tracking-[0.2em]">
          DC_IMPACT
        </span>
        <div className="hidden md:flex items-center gap-6">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-[10px] tracking-[0.15em] uppercase text-slate-400 hover:text-[#00ff88] transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
