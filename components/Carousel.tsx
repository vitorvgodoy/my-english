"use client";
import { useState } from "react";

const datacenterImages = [
  {
    url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    caption: "Server racks in a modern hyperscale datacenter",
    location: "United States",
  },
  {
    url: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&q=80",
    caption: "Blue-lit server corridors showing scale of compute infrastructure",
    location: "Europe",
  },
  {
    url: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80",
    caption: "Network switches and cabling in a datacenter facility",
    location: "Asia-Pacific",
  },
  {
    url: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&q=80",
    caption: "Aerial view of a large datacenter campus complex",
    location: "North America",
  },
  {
    url: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?w=800&q=80",
    caption: "Cooling infrastructure: CRAC units keeping servers at temperature",
    location: "Germany",
  },
  {
    url: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    caption: "Circuit boards and computing hardware — the heart of every server",
    location: "Global",
  },
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + datacenterImages.length) % datacenterImages.length);
  const next = () => setCurrent((c) => (c + 1) % datacenterImages.length);

  const img = datacenterImages[current];

  return (
    <section id="gallery" className="py-28 px-6 data-bg">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-8 h-px bg-[#00ff88]" />
          <span className="tag text-[#00ff88] bg-[#00ff88]/10 border border-[#00ff88]/20">
            05 — Datacenter Gallery
          </span>
        </div>

        <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-12">
          Inside the{" "}
          <span className="text-[#00ff88]">Machine Rooms</span>
        </h2>

        {/* Main carousel */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-sm aspect-video bg-[#111318] border border-[#1e2330]">
            <img
              key={current}
              src={img.url}
              alt={img.caption}
              className="w-full h-full object-cover opacity-90 transition-opacity duration-500"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10] via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <div className="tag bg-[#00ff88]/20 text-[#00ff88] border border-[#00ff88]/30 mb-2">
                📍 {img.location}
              </div>
              <p className="text-sm text-white font-bold max-w-lg">{img.caption}</p>
            </div>
            {/* Counter */}
            <div className="absolute top-4 right-4 card px-3 py-1 text-xs text-slate-400">
              {current + 1} / {datacenterImages.length}
            </div>
          </div>

          {/* Controls */}
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 card flex items-center justify-center hover:border-[#00ff88]/40 hover:text-[#00ff88] transition-all text-slate-400"
          >
            ‹
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 card flex items-center justify-center hover:border-[#00ff88]/40 hover:text-[#00ff88] transition-all text-slate-400"
          >
            ›
          </button>
        </div>

        {/* Thumbnails */}
        <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
          {datacenterImages.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`shrink-0 w-24 h-16 overflow-hidden rounded-sm border-2 transition-all ${
                i === current
                  ? "border-[#00ff88] opacity-100"
                  : "border-[#1e2330] opacity-50 hover:opacity-70"
              }`}
            >
              <img
                src={img.url}
                alt=""
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
