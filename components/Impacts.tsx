"use client";

const label = (text: string, color = "#c8401a") => (
  <span style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase" as const, color, fontFamily: "var(--font-body)", display: "block", marginBottom: 20 }}>
    {text}
  </span>
);

const body = { fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.75, color: "#3a3a3a", marginBottom: 16 } as React.CSSProperties;
const h3 = { fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700, color: "#1a1a1a", marginBottom: 16, lineHeight: 1.2 } as React.CSSProperties;

export default function Impacts() {
  return (
    <section id="impacts" style={{ padding: "96px 24px", maxWidth: 900, margin: "0 auto" }}>
      <span style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "#6b6b6b", fontFamily: "var(--font-body)", display: "block", marginBottom: 56 }}>
        02 — Environmental Impacts
      </span>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64 }}>
        {/* Water */}
        <div>
          {label("Water", "#1a4fc8")}
          <h3 style={h3}>Cooling servers drains billions of liters</h3>
          <p style={body}>
            To prevent overheating, datacenters use evaporative cooling — a process that
            consumes enormous quantities of fresh water, often in regions already under stress.
          </p>
          <p style={body}>
            Google used 16.3 billion liters in 2022 alone. Microsoft consumed 6.4 billion.
            Much of this water evaporates and never returns to the local water cycle.
          </p>
          <div style={{ marginTop: 28 }}>
            {[
              { co: "Google",    v: "16.3 B L/yr", w: 90 },
              { co: "Microsoft", v: "6.4 B L/yr",  w: 55 },
              { co: "Meta",      v: "2.8 B L/yr",  w: 30 },
            ].map(r => (
              <div key={r.co} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6b6b6b", marginBottom: 6, fontFamily: "var(--font-body)" }}>
                  <span>{r.co}</span><span>{r.v}</span>
                </div>
                <div style={{ height: 2, background: "#e0ddd6", borderRadius: 2 }}>
                  <div style={{ height: 2, width: `${r.w}%`, background: "#1a4fc8", borderRadius: 2 }} />
                </div>
              </div>
            ))}
          </div>
          <p style={{ ...body, marginTop: 24, fontSize: 13, color: "#6b6b6b", borderLeft: "2px solid #1a4fc8", paddingLeft: 14 }}>
            660 billion liters consumed globally per year — enough to supply 10 million
            people for an entire year.
          </p>
        </div>

        {/* Energy */}
        <div>
          {label("Energy", "#c8401a")}
          <h3 style={h3}>A consumption equal to entire countries</h3>
          <p style={body}>
            Datacenters consume 200–250 TWh of electricity per year globally — roughly
            comparable to the entire electricity demand of Argentina or the Netherlands.
          </p>
          <p style={body}>
            Much of that energy still comes from fossil fuels, contributing around 1.8% of
            global CO₂ emissions — similar to the aviation industry. And AI is making this
            worse fast.
          </p>
          <div style={{ marginTop: 28 }}>
            {[
              { label: "Training GPT-4",              v: "~50 GWh" },
              { label: "ChatGPT vs Google Search",    v: "10× more energy" },
              { label: "Global datacenter CO₂ share", v: "~1.8%" },
              { label: "IEA projection by 2026",      v: "Demand doubles" },
            ].map(r => (
              <div key={r.label} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #e0ddd6", padding: "11px 0", fontFamily: "var(--font-body)" }}>
                <span style={{ fontSize: 12, color: "#6b6b6b" }}>{r.label}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#c8401a" }}>{r.v}</span>
              </div>
            ))}
          </div>
          <p style={{ ...body, marginTop: 24, fontSize: 13, color: "#6b6b6b", borderLeft: "2px solid #c8401a", paddingLeft: 14 }}>
            The average datacenter wastes 50% of its energy intake on cooling and overhead
            before a single computation runs.
          </p>
        </div>
      </div>

      {/* Damage strip */}
      <div style={{ marginTop: 72, padding: "40px 0", borderTop: "1px solid #e0ddd6", borderBottom: "1px solid #e0ddd6" }}>
        <p style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#6b6b6b", fontFamily: "var(--font-body)", marginBottom: 28 }}>
          Real-world damage cases
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 28 }}>
          {[
            { icon: "🏜️", title: "Land clearing",       desc: "Virginia's 17M sq ft of forest cleared for datacenters" },
            { icon: "💧", title: "Water scarcity",      desc: "Arizona & Chile communities face freshwater shortages" },
            { icon: "🌡️", title: "Thermal pollution",  desc: "Warm water discharge harms rivers and aquatic life" },
            { icon: "⚡", title: "Grid strain",         desc: "Ireland: datacenters now use 21% of national electricity" },
          ].map(d => (
            <div key={d.title}>
              <div style={{ fontSize: 24, marginBottom: 10 }}>{d.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#1a1a1a", fontFamily: "var(--font-body)", marginBottom: 6 }}>{d.title}</div>
              <div style={{ fontSize: 12, color: "#6b6b6b", fontFamily: "var(--font-body)", lineHeight: 1.5 }}>{d.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
