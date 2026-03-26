"use client";
import { useState } from "react";

export default function Download() {
  const [loading, setLoading] = useState(false);

  const downloadPDF = async () => {
    setLoading(true);
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({ unit: "mm", format: "a4" });
      const W = 210;
      const M = 22;
      const CW = W - M * 2;
      let y = M;

      const rule = () => {
        doc.setDrawColor(210, 207, 200);
        doc.line(M, y, W - M, y);
        y += 8;
      };

      const text = (str: string, size: number, color: [number,number,number], bold = false, maxW = CW, indent = 0) => {
        doc.setFontSize(size);
        doc.setTextColor(...color);
        doc.setFont("times", bold ? "bold" : "normal");
        const lines = doc.splitTextToSize(str, maxW - indent);
        lines.forEach((line: string) => {
          if (y > 272) { doc.addPage(); y = M; }
          doc.text(line, M + indent, y);
          y += size * 0.43;
        });
      };

      // ── PAGE 1 ──────────────────────────────────────────────────
      // White background
      doc.setFillColor(255, 255, 255);
      doc.rect(0, 0, 210, 297, "F");

      // Red accent bar top
      doc.setFillColor(200, 64, 26);
      doc.rect(0, 0, 210, 6, "F");
      y = 20;

      // Eyebrow
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 140);
      doc.text("Vitor Vieira Godoy - Celebration Language Institute - 2026", M, y);
      y += 14;

      // Title
      doc.setFont("times", "bold");
      doc.setFontSize(28);
      doc.setTextColor(26, 26, 26);
      doc.text("The Expansion of Datacenters", M, y);
      y += 11;
      doc.setFontSize(28);
      doc.setTextColor(200, 64, 26);
      doc.text("& The Impacts on Nature", M, y);
      y += 16;

      rule();

      // Three stats
      const stats = [
        ["10,978+", "Datacenters worldwide"],
        ["~2%",     "Of global electricity consumed"],
        ["660B L",  "Water consumed per year"],
      ];
      const colW = CW / 3;
      stats.forEach(([val, lbl], idx) => {
        const x = M + idx * colW;
        doc.setFont("times", "bold");
        doc.setFontSize(20);
        doc.setTextColor(26, 26, 26);
        doc.text(val, x, y);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(100, 100, 90);
        const ls = doc.splitTextToSize(lbl, colW - 6);
        ls.forEach((l: string, i: number) => doc.text(l, x, y + 6 + i * 4));
      });
      y += 22;
      rule();

      // Main body text
      text("The crescent expansion of the datacenters in the world is caused by different needs and demands. Anybody can build a rack with their own server. from the development enthusiast and growing startup, to big techs like X, Meta, Amazon, and many others.", 10.5, [50, 50, 50]);
      y += 4;
      text("The good side is easy access to hosting services with refrigeration, reliable internet connection, and stable energy 24 hours a day. But the cost to the ecosystem around it could be high: servers require enormous amounts of water for cooling, expend a lot of energy and money. causing a high impact on nature.", 10.5, [50, 50, 50]);
      y += 4;
      text("And the tendency suggests an even greater increase in these expansions of datacenters around the world, consuming a lot of resources from surrounding environments.", 10.5, [50, 50, 50]);
      y += 10;
      rule();

      // ── PAGE 2 ──────────────────────────────────────────────────
      doc.addPage();
      doc.setFillColor(255, 255, 255);
      doc.rect(0, 0, 210, 297, "F");
      doc.setFillColor(200, 64, 26);
      doc.rect(0, 0, 210, 4, "F");
      y = 18;

      // Water section
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7);
      doc.setTextColor(26, 79, 200);
      doc.text("WATER IMPACT", M, y);
      y += 7;

      doc.setFont("times", "bold");
      doc.setFontSize(16);
      doc.setTextColor(26, 26, 26);
      doc.text("Cooling servers drains billions of liters", M, y);
      y += 8;

      text("Datacenters use evaporative cooling to prevent server overheating, consuming enormous quantities of freshwater — often in drought-prone regions.", 10, [70, 70, 70]);
      y += 2;

      // Water stats table
      [["Google","16.3 B liters/yr"],["Microsoft","6.4 B liters/yr"],["Meta","2.8 B liters/yr"]].forEach(([co, v]) => {
        doc.setFont("helvetica","normal");
        doc.setFontSize(9);
        doc.setTextColor(100,100,90);
        doc.text(co, M + 4, y);
        doc.setTextColor(26,79,200);
        doc.text(v, M + 60, y);
        doc.setDrawColor(220,218,212);
        doc.line(M, y + 1.5, W - M, y + 1.5);
        y += 7;
      });

      y += 4;

      // Energy section
      doc.setFont("helvetica","bold");
      doc.setFontSize(7);
      doc.setTextColor(200, 64, 26);
      doc.text("ENERGY IMPACT", M, y);
      y += 7;

      doc.setFont("times","bold");
      doc.setFontSize(16);
      doc.setTextColor(26,26,26);
      doc.text("A consumption equal to entire countries", M, y);
      y += 8;

      text("Datacenters consume 200–250 TWh per year globally — comparable to the electricity demand of Argentina or the Netherlands. AI workloads are rapidly accelerating this.", 10, [70,70,70]);
      y += 4;

      [
        ["Training GPT-4", "~50 GWh"],
        ["ChatGPT vs Google Search","10× more energy per query"],
        ["Global CO₂ share","~1.8% (similar to aviation)"],
        ["IEA projection, 2026","Energy demand doubles"],
      ].forEach(([lbl, v]) => {
        doc.setFont("helvetica","normal");
        doc.setFontSize(9);
        doc.setTextColor(100,100,90);
        doc.text(lbl, M + 4, y);
        doc.setTextColor(200,64,26);
        doc.text(v, M + 80, y);
        doc.setDrawColor(220,218,212);
        doc.line(M, y + 1.5, W - M, y + 1.5);
        y += 7;
      });

      y += 6;

      // Damage
      doc.setFont("helvetica","bold");
      doc.setFontSize(7);
      doc.setTextColor(80,80,80);
      doc.text("REAL-WORLD DAMAGE CASES", M, y);
      y += 7;

      [
        "Land clearing: Virginia's 17M+ sq ft of forest cleared for datacenter expansion",
        "Water scarcity: Arizona and Chile communities face freshwater shortages",
        "Thermal pollution: Warm water discharge harms rivers and aquatic ecosystems",
        "Grid strain: Ireland — datacenters now consume 21% of national electricity",
      ].forEach(item => {
        text(`• ${item}`, 10, [60,60,60]);
        y += 1;
      });

      y += 6;

      // Trends
      doc.setFont("helvetica","bold");
      doc.setFontSize(7);
      doc.setTextColor(80,80,80);
      doc.text("FUTURE TRENDS", M, y);
      y += 7;

      text("Energy consumption is projected to reach 500 TWh by 2030, driven by AI, streaming, cloud computing, and IoT devices. Solutions include renewable energy co-location, water-free cooling in cold climates, and next-generation energy-efficient chips.", 10, [70,70,70]);

      // Footer
      doc.setFont("helvetica","normal");
      doc.setFontSize(7);
      doc.setTextColor(180,178,172);
      doc.text("Datacenters & Nature  |  Celebration Language Institute  2026  |  Data: IEA, Google & Microsoft Sustainability Reports", M, 285);
      doc.setFillColor(200,64,26);
      doc.rect(0, 291, 210, 6, "F");

      doc.save("datacenters-nature-impact.pdf");
    } catch (err) {
      console.error(err);
      alert("Install jsPDF first: npm install jspdf");
    }
    setLoading(false);
  };

  const downloadText = () => {
    const content = `THE EXPANSION OF DATACENTERS IN THE WORLD
AND THE IMPACTS IN THE NATURE AROUND IT
==========================================

The crescent expansion of the datacenters in the world is caused by different needs and demands. Anybody can build a rack with your own server, from the enthusiast of development, growing startup to big techs like X, Meta, Amazon and many others.

The good side of it is the easy access to this kind of service and host your servers and data in a specific location with refrigeration, good internet connection, stable energy 24h. But the cost of doing that in the eco-system around it could be high, because to the servers cooling, it's used a lot of water, expend a lot of energy and money with that causing a high impact in the nature.

And the tendency suggests an even greater increase in these expansions of datacenters around the world consuming a lot of resources around them.

---
KEY DATA

Global datacenters:     10,978+
Annual growth rate:     ~20%
Energy consumed/yr:     200–250 TWh (~2% of global electricity)
Water consumed/yr:      ~660 billion liters
CO2 emissions share:    ~1.8% (comparable to aviation)

WATER IMPACT
- Google:     16.3 billion liters/yr
- Microsoft:  6.4 billion liters/yr
- Meta:       2.8 billion liters/yr
- 660B liters globally = enough for 10M people for a full year

ENERGY IMPACT
- Training GPT-4: ~50 GWh
- ChatGPT uses 10× more energy than a Google search
- IEA: demand may double by 2026

DAMAGE CASES
- Virginia: 17M+ sq ft of forest cleared
- Arizona/Chile: communities face water scarcity
- Thermal pollution in rivers from warm water discharge
- Ireland: datacenters use 21% of national electricity

SOLUTIONS
- Renewable energy co-location
- Water-free cooling (Iceland, Norway)
- Energy-efficient ARM chips

---
Celebration Language Institute - 2026
`;
    const blob = new Blob([content], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "datacenters-nature.txt";
    a.click();
  };

  return (
    <section id="download" style={{ background: "#ede9e0", padding: "96px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <span style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "#6b6b6b", fontFamily: "var(--font-body)", display: "block", marginBottom: 48 }}>
          05 — Download
        </span>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3.5vw, 38px)", fontWeight: 700, color: "#1a1a1a", lineHeight: 1.2, marginBottom: 16 }}>
              Save this presentation
            </h2>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "#6b6b6b", lineHeight: 1.7, marginBottom: 32 }}>
              Download the full text and data as a clean PDF or plain text file.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              <button
                onClick={downloadPDF}
                disabled={loading}
                style={{ padding: "12px 28px", background: "#1a1a1a", color: "#f7f5f0", border: "none", cursor: loading ? "wait" : "pointer", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--font-body)", opacity: loading ? 0.6 : 1 }}
              >
                {loading ? "Generating…" : "Download PDF"}
              </button>
              <button
                onClick={downloadText}
                style={{ padding: "12px 28px", background: "none", color: "#1a1a1a", border: "1px solid #c4c4c4", cursor: "pointer", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--font-body)" }}
              >
                Download Text
              </button>
            </div>
          </div>

          {/* Summary */}
          <div style={{ borderLeft: "1px solid #e0ddd6", paddingLeft: 40 }}>
            <p style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6b6b6b", fontFamily: "var(--font-body)", marginBottom: 16 }}>
              PDF includes
            </p>
            {[
              "Full original presentation text",
              "Key statistics & data points",
              "Water & energy impact data",
              "Real-world damage cases",
              "Future projections to 2030",
            ].map(item => (
              <div key={item} style={{ display: "flex", gap: 12, marginBottom: 10, fontFamily: "var(--font-body)", fontSize: 13, color: "#3a3a3a" }}>
                <span style={{ color: "#c8401a" }}>—</span> {item}
              </div>
            ))}
          </div>
        </div>

        <hr style={{ border: "none", borderTop: "1px solid #e0ddd6", margin: "64px 0 28px" }} />
        <p style={{ fontSize: 11, color: "#c4c4c4", fontFamily: "var(--font-body)", textAlign: "center", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Celebration Language Institute - 2026
        </p>
      </div>
    </section>
  );
}
