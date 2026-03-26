"use client";

const rows = [
  { year: "2015", twh: 194, projected: false },
  { year: "2017", twh: 200, projected: false },
  { year: "2019", twh: 210, projected: false },
  { year: "2021", twh: 220, projected: false },
  { year: "2023", twh: 240, projected: false },
  { year: "2026*", twh: 340, projected: true  },
  { year: "2030*", twh: 500, projected: true  },
];

export default function Trends() {
  return (
    <section id="trends" style={{ padding: "96px 24px", maxWidth: 900, margin: "0 auto" }}>
      <span style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "#6b6b6b", fontFamily: "var(--font-body)", display: "block", marginBottom: 56 }}>
        04 — Trends &amp; Future
      </span>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>
        {/* Text */}
        <div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3.5vw, 38px)", fontWeight: 700, color: "#1a1a1a", lineHeight: 1.2, marginBottom: 24 }}>
            The tendency suggests an even greater increase
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.75, color: "#3a3a3a", marginBottom: 20 }}>
            AI model training, 4K video streaming, cloud migration, and IoT devices all
            demand more compute every year. The IEA projects datacenter electricity
            consumption may double by 2026 compared to 2022.
          </p>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.75, color: "#3a3a3a", marginBottom: 32 }}>
            Without action, by 2030 datacenters could consume as much energy as the entire
            European Union does today.
          </p>

          {/* Solutions */}
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "#1a1a1a", marginBottom: 16 }}>
            What can be done?
          </h3>
          {[
            { t: "Renewable energy",    d: "Co-locate datacenters with solar and wind farms" },
            { t: "Water-free cooling",  d: "Cold climates (Iceland, Norway) eliminate evaporative cooling" },
            { t: "Efficient chips",     d: "ARM-based servers use a fraction of traditional x86 power" },
          ].map(s => (
            <div key={s.t} style={{ borderLeft: "2px solid #e0ddd6", paddingLeft: 16, marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a1a", fontFamily: "var(--font-body)", marginBottom: 4 }}>{s.t}</div>
              <div style={{ fontSize: 12, color: "#6b6b6b", fontFamily: "var(--font-body)", lineHeight: 1.5 }}>{s.d}</div>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div>
          <p style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6b6b6b", fontFamily: "var(--font-body)", marginBottom: 24 }}>
            Global energy consumption (TWh) — * projected
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {rows.map(r => (
              <div key={r.year} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontSize: 11, color: "#6b6b6b", fontFamily: "var(--font-body)", width: 40, flexShrink: 0 }}>{r.year}</span>
                <div style={{ flex: 1, height: 14, background: "#e0ddd6", borderRadius: 2, overflow: "hidden" }}>
                  <div style={{
                    height: "100%",
                    width: `${(r.twh / 500) * 100}%`,
                    background: r.projected ? "#c8401a" : "#1a1a1a",
                    borderRadius: 2,
                    opacity: r.projected ? 0.7 : 1,
                  }} />
                </div>
                <span style={{ fontSize: 11, color: r.projected ? "#c8401a" : "#1a1a1a", fontFamily: "var(--font-body)", width: 56, textAlign: "right", fontWeight: r.projected ? 600 : 400, flexShrink: 0 }}>
                  {r.twh} TWh
                </span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 24, marginTop: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "#6b6b6b", fontFamily: "var(--font-body)" }}>
              <div style={{ width: 12, height: 8, background: "#1a1a1a", borderRadius: 2 }} /> Historical
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "#6b6b6b", fontFamily: "var(--font-body)" }}>
              <div style={{ width: 12, height: 8, background: "#c8401a", borderRadius: 2, opacity: 0.7 }} /> Projected
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
