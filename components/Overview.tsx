"use client";

const S = {
  section: { padding: "96px 24px", maxWidth: 900, margin: "0 auto" } as React.CSSProperties,
  label: { fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase" as const, color: "#6b6b6b", marginBottom: 40, display: "block", fontFamily: "var(--font-body)" },
  h2: { fontFamily: "var(--font-display)", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 700, color: "#1a1a1a", lineHeight: 1.2, marginBottom: 24 },
  body: { fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.75, color: "#3a3a3a", marginBottom: 20 },
  rule: { border: "none", borderTop: "1px solid #e0ddd6", margin: "48px 0" } as React.CSSProperties,
};

export default function Overview() {
  return (
    <section id="overview" style={{ background: "#ede9e0" }}>
      <div style={S.section}>
        <span style={S.label}>01 — Overview</span>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>
          {/* Text */}
          <div>
            <h2 style={S.h2}>The Crescent Expansion of Global Datacenters</h2>
            <p style={S.body}>
              The expansion of datacenters in the world is caused by different needs and demands.
              Anybody can build a rack with their own server — from the development enthusiast and
              growing startup, to big techs like X, Meta, Amazon, and many others.
            </p>
            <p style={S.body}>
              The good side: easy access to hosting with refrigeration, reliable internet, and
              stable energy 24/7. But the cost to the ecosystem can be high — servers require
              enormous amounts of water for cooling, and expend a lot of energy.
            </p>
            <p style={S.body}>
              And the tendency suggests an even greater increase in these expansions around the
              world, consuming a lot of resources from surrounding environments.
            </p>
          </div>

          {/* Stats + who builds */}
          <div>
            {/* Stats */}
            <div style={{ marginBottom: 40 }}>
              {[
                { label: "Annual growth rate",   value: "~20%" },
                { label: "Energy consumed/year", value: "200–250 TWh" },
                { label: "Water used/year",       value: "~660 B liters" },
                { label: "CO₂ emissions share",  value: "~1.8%" },
              ].map(s => (
                <div key={s.label} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #c4c4c4", padding: "14px 0", fontFamily: "var(--font-body)" }}>
                  <span style={{ fontSize: 13, color: "#6b6b6b" }}>{s.label}</span>
                  <span style={{ fontSize: 15, fontWeight: 600, color: "#1a1a1a" }}>{s.value}</span>
                </div>
              ))}
            </div>

            {/* Who builds */}
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "#1a1a1a", marginBottom: 16 }}>
              Who builds them?
            </h3>
            {[
              { tier: "Big Tech", examples: "Amazon, Google, Meta, Microsoft, X", color: "#c8401a" },
              { tier: "Startups", examples: "Vercel, Supabase, Render, Railway",   color: "#1a4fc8" },
              { tier: "Anyone",   examples: "Home labs, small businesses, universities", color: "#1a1a1a" },
            ].map(b => (
              <div key={b.tier} style={{ display: "flex", gap: 16, marginBottom: 14, alignItems: "flex-start" }}>
                <span style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: b.color, fontFamily: "var(--font-body)", minWidth: 60, paddingTop: 3 }}>{b.tier}</span>
                <span style={{ fontSize: 13, color: "#3a3a3a", fontFamily: "var(--font-body)", lineHeight: 1.5 }}>{b.examples}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
