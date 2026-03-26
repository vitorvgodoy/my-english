"use client";

export default function Hero() {
  return (
    <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 24px 72px", maxWidth: 900, margin: "0 auto", paddingTop: 120 }}>
      {/* Eyebrow */}
      <p style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "#c8401a", marginBottom: 28, fontFamily: "var(--font-body)" }}>
        Celebration Language Institute - 2026
      </p>

      {/* Main title */}
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(42px, 8vw, 86px)", fontWeight: 900, lineHeight: 1.0, color: "#1a1a1a", marginBottom: 32, maxWidth: 700 }}>
        The Expansion<br />
        of Datacenters<br />
        <em style={{ color: "#c8401a" }}>&amp; Nature</em>
      </h1>

      <hr style={{ border: "none", borderTop: "1px solid #e0ddd6", marginBottom: 32, width: "100%" }} />

      {/* Three key numbers */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
        {[
          { value: "10,978+", label: "Datacenters worldwide" },
          { value: "~2%",     label: "Of global electricity consumed" },
          { value: "660B L",  label: "Water used per year" },
        ].map(s => (
          <div key={s.label}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 700, color: "#1a1a1a", lineHeight: 1 }}>
              {s.value}
            </div>
            <div style={{ fontSize: 12, color: "#6b6b6b", marginTop: 6, lineHeight: 1.4, fontFamily: "var(--font-body)" }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Scroll cue */}
      <a href="#overview" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 56, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#6b6b6b", textDecoration: "none" }}>
        <span>Read on</span>
        <span style={{ fontSize: 16 }}>↓</span>
      </a>
    </section>
  );
}
