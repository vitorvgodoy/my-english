"use client";
import { useState } from "react";

const slides = [
  // Datacenters
  { url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&q=80", caption: "Server racks inside a hyperscale facility", tag: "Infrastructure" },
  { url: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=900&q=80", caption: "Cooling corridors — the backbone of server uptime", tag: "Cooling" },
  { url: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=900&q=80", caption: "Dense network switching equipment", tag: "Network" },
  { url: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=900&q=80", caption: "Aerial view of a datacenter campus", tag: "Scale" },
  // Environmental
  { url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=900&q=80", caption: "Land cleared for infrastructure construction", tag: "Land Use" },
  { url: "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=900&q=80", caption: "Water-stressed landscape near a tech corridor", tag: "Water" },
  { url: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=900&q=80", caption: "Industrial emissions and air quality impact", tag: "Emissions" },
];

export default function Carousel() {
  const [i, setI] = useState(0);
  const prev = () => setI(c => (c - 1 + slides.length) % slides.length);
  const next = () => setI(c => (c + 1) % slides.length);

  return (
    <section id="gallery" style={{ background: "#ede9e0", padding: "96px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <span style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "#6b6b6b", fontFamily: "var(--font-body)", display: "block", marginBottom: 40 }}>
          03 — Gallery
        </span>

        {/* Image */}
        <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden", background: "#c4c4c4" }}>
          <img
            key={i}
            src={slides[i].url}
            alt={slides[i].caption}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
          {/* Caption bar */}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(247,245,240,0.92)", padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13, color: "#1a1a1a", fontFamily: "var(--font-body)" }}>{slides[i].caption}</span>
            <span style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "#c8401a", fontFamily: "var(--font-body)" }}>{slides[i].tag}</span>
          </div>
        </div>

        {/* Controls */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 20 }}>
          <button onClick={prev} style={{ background: "none", border: "1px solid #e0ddd6", padding: "8px 20px", cursor: "pointer", fontSize: 13, color: "#3a3a3a", fontFamily: "var(--font-body)" }}>
            ← Prev
          </button>
          <div style={{ display: "flex", gap: 8 }}>
            {slides.map((_, idx) => (
              <button key={idx} onClick={() => setI(idx)} style={{ width: idx === i ? 24 : 8, height: 8, borderRadius: 4, background: idx === i ? "#1a1a1a" : "#c4c4c4", border: "none", cursor: "pointer", transition: "all 0.2s", padding: 0 }} />
            ))}
          </div>
          <button onClick={next} style={{ background: "none", border: "1px solid #e0ddd6", padding: "8px 20px", cursor: "pointer", fontSize: 13, color: "#3a3a3a", fontFamily: "var(--font-body)" }}>
            Next →
          </button>
        </div>

        <p style={{ fontSize: 11, color: "#c4c4c4", fontFamily: "var(--font-body)", textAlign: "center", marginTop: 12 }}>
          {i + 1} of {slides.length}
        </p>
      </div>
    </section>
  );
}
