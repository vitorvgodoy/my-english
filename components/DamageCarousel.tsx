"use client";
import { useState } from "react";

const damageCards = [
  {
    icon: "🏜️",
    title: "Land Clearing & Deforestation",
    location: "Virginia, USA — Data Center Alley",
    img: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80",
    text: "Northern Virginia hosts the largest concentration of datacenters in the world. Thousands of acres of forest and farmland have been cleared to build facilities, fragmenting wildlife habitats and reducing tree cover that previously absorbed CO₂.",
    stat: "17M+ sq ft of datacenter space in Northern Virginia alone",
    color: "#ffb347",
  },
  {
    icon: "💧",
    title: "Water Scarcity & Aquifer Stress",
    location: "Arizona & Chile",
    img: "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=800&q=80",
    text: "In drought-prone regions like Arizona, datacenters compete with local agriculture and residents for scarce freshwater. In Chile, communities near tech parks protested water withdrawals affecting local rivers and groundwater levels.",
    stat: "Some facilities use up to 5 million gallons per day",
    color: "#00c8ff",
  },
  {
    icon: "🌫️",
    title: "Air Quality & Carbon Emissions",
    location: "Global",
    img: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=800&q=80",
    text: "Backup diesel generators — standard equipment in all large datacenters — emit nitrogen oxides and particulate matter during testing and outages. In aggregate, these emissions impact local air quality and contribute to global CO₂ levels.",
    stat: "Equivalent to global aviation industry in CO₂ output",
    color: "#ff3b3b",
  },
  {
    icon: "🌊",
    title: "Thermal Pollution in Waterways",
    location: "Netherlands & Ireland",
    img: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&q=80",
    text: "Some facilities discharge warm water into rivers and lakes used for cooling, raising local water temperatures. This thermal pollution stresses aquatic ecosystems, reducing oxygen levels and harming fish populations.",
    stat: "Water discharge can be 5–10°C warmer than intake",
    color: "#00c8ff",
  },
  {
    icon: "⚡",
    title: "Grid Strain & Energy Poverty",
    location: "Ireland & Texas",
    img: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80",
    text: "Ireland's datacenters now consume 21% of national electricity — and regulators have paused new connections near Dublin. In Texas, datacenter expansion contributes to grid strain that led to rolling blackouts affecting millions of residents.",
    stat: "Ireland: datacenter energy share may reach 32% by 2026",
    color: "#ff3b3b",
  },
];

export default function DamageCarousel() {
  const [current, setCurrent] = useState(0);

  const card = damageCards[current];

  return (
    <section className="py-28 px-6 bg-[#0d0f14]">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-8 h-px bg-[#ff3b3b]" />
          <span className="tag text-[#ff3b3b] bg-[#ff3b3b]/10 border border-[#ff3b3b]/20">
            06 — Environmental Damage
          </span>
        </div>

        <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-4">
          The Cost to{" "}
          <span className="text-[#ff3b3b]">Nature</span>
        </h2>
        <p className="text-slate-400 text-sm mb-12 max-w-xl">
          Behind every click, stream, and AI response — real environmental consequences in communities around the world.
        </p>

        {/* Card */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Image */}
          <div className="relative aspect-video overflow-hidden rounded-sm border border-[#1e2330]">
            <img
              key={current}
              src={card.img}
              alt={card.title}
              className="w-full h-full object-cover opacity-80 transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10]/80 to-transparent" />
            <div className="absolute top-4 left-4 text-4xl">{card.icon}</div>
          </div>

          {/* Content */}
          <div className="card p-8 flex flex-col justify-between" style={{ borderLeftColor: card.color, borderLeftWidth: 3 }}>
            <div>
              <div className="tag mb-3 inline-block" style={{ color: card.color, background: `${card.color}11`, borderColor: `${card.color}33`, border: "1px solid" }}>
                📍 {card.location}
              </div>
              <h3 className="font-display text-xl font-black text-white mb-4">{card.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">{card.text}</p>
            </div>
            <div className="p-4 bg-[#0a0c10] rounded-sm border border-[#1e2330]">
              <div className="text-[9px] text-slate-600 uppercase tracking-widest mb-1">Key stat</div>
              <div className="text-xs font-bold" style={{ color: card.color }}>{card.stat}</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrent((c) => (c - 1 + damageCards.length) % damageCards.length)}
            className="card px-5 py-2 text-xs text-slate-400 hover:text-[#ff3b3b] hover:border-[#ff3b3b]/30 transition-all flex items-center gap-2"
          >
            ← Previous
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {damageCards.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === current ? "bg-[#ff3b3b] w-6" : "bg-[#1e2330]"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrent((c) => (c + 1) % damageCards.length)}
            className="card px-5 py-2 text-xs text-slate-400 hover:text-[#ff3b3b] hover:border-[#ff3b3b]/30 transition-all flex items-center gap-2"
          >
            Next →
          </button>
        </div>
      </div>
    </section>
  );
}
