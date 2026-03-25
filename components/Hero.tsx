"use client";
import { useEffect, useState } from "react";

export default function Hero() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick((p) => p + 1), 80);
    return () => clearInterval(t);
  }, []);

  const chars = "01アイウエオカキクケコ#$%&";
  const rand = () => chars[Math.floor(Math.random() * chars.length)];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden scanline" id="hero">
      {/* Grid background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,255,136,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#00ff88]/5 blur-3xl" />

      {/* Random char matrix top-right */}
      <div className="absolute top-24 right-8 text-[8px] text-[#00ff88]/20 font-mono leading-tight hidden lg:block">
        {Array.from({ length: 20 }).map((_, r) => (
          <div key={r}>
            {Array.from({ length: 30 }).map((_, c) => (
              <span key={c}>{tick % 3 === 0 && Math.random() > 0.8 ? rand() : "0"}</span>
            ))}
          </div>
        ))}
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className="mb-6">
          <span className="tag bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/30">
            English School Presentation
          </span>
        </div>

        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-4 glitch">
          <span className="text-white">The Expansion of</span>
          <br />
          <span className="text-[#00ff88]">Datacenters</span>
        </h1>

        <p className="font-display text-lg md:text-2xl text-slate-400 font-bold tracking-widest uppercase mb-2">
          & The Impacts on
        </p>
        <p className="font-display text-2xl md:text-4xl font-black text-[#ff3b3b] tracking-wider mb-10">
          Nature
        </p>

        {/* Live counters */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          {[
            { label: "Global Datacenters", value: "10,978+", color: "#00ff88" },
            { label: "Water Used Daily (L)", value: "500B+", color: "#00c8ff" },
            { label: "Global Energy Share", value: "~2%", color: "#ff3b3b" },
          ].map((stat) => (
            <div key={stat.label} className="card px-6 py-4 text-center min-w-[140px]">
              <div
                className="font-display text-2xl font-black mb-1"
                style={{ color: stat.color }}
              >
                {stat.value}
              </div>
              <div className="text-[9px] tracking-[0.15em] uppercase text-slate-500">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <a
          href="#intro"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#00ff88]/10 border border-[#00ff88]/40 text-[#00ff88] text-xs tracking-widest uppercase hover:bg-[#00ff88]/20 transition-all rounded-sm pulse-green"
        >
          <span>Explore</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 1v10M1 7l5 4 5-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </a>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00ff88]/40 to-transparent" />
    </section>
  );
}
