"use client";
import { useState } from "react";

export default function DownloadSection() {
  const [loading, setLoading] = useState(false);

  const downloadText = () => {
    const text = `THE EXPANSION OF DATACENTERS IN THE WORLD AND THE IMPACTS IN THE NATURE AROUND IT
==================================================================================

The crescent expansion of the datacenters in the world is caused by different needs and demands.

Anybody can build a rack with your own server, from the enthusiast of development, growing startup to big techs like X, Meta, Amazon and many others, the good side of it is the easy access to this kind of service and host your servers and data in a specific location with refrigeration, good internet connection, stable energy 24h, but the cost of doing that in the eco-system around it could be high, because to the servers cooling, it's used a lot of water, expend a lot of energy and money with that causing a high impact in the nature.

And the tendency suggests an even greater increase in these expansions of datacenters around the world consuming a lot of resources around them.

---

KEY DATA POINTS:

• Global datacenters: 10,978+
• Water consumed annually: ~660 billion liters
• Energy consumed: 200–250 TWh/year (≈1–2% of global electricity)
• CO₂ emissions: ~1.8% of global emissions (similar to aviation)
• Annual growth rate: ~20%

WHO BUILDS DATACENTERS:
- Hyperscale (Big Tech): Amazon AWS, Google, Microsoft, Meta, X, Apple
- Growing startups: Vercel, Supabase, Railway, Render
- Self-hosters: Home lab builders, small businesses, universities

WATER IMPACT:
- Servers use water-based evaporative cooling systems
- Google uses ~16.3 billion liters/year
- Microsoft: 6.4 billion liters/year
- Some communities face water scarcity due to datacenter demand

ENERGY IMPACT:
- Average PUE (Power Usage Effectiveness): 1.5 industry average
- Training GPT-4 consumed ~50 GWh
- A ChatGPT query uses ~10x more energy than a Google search
- IEA projects datacenter energy to double by 2026

ENVIRONMENTAL DAMAGE:
- Land clearing and deforestation (Virginia's "Data Center Alley")
- Water scarcity in drought-prone regions (Arizona, Chile)
- Air quality impacts from diesel backup generators
- Thermal pollution in rivers and lakes
- Grid strain causing energy poverty in local communities

FUTURE TRENDS:
- AI, 4K streaming, cloud migration, and IoT all driving demand higher
- Energy consumption could reach 500 TWh by 2030
- Solutions: renewable energy, water-free cooling, efficient chips

---
Presentation created for English School | 2025
`;

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "datacenters-nature-impact.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadPDF = async () => {
    setLoading(true);
    try {
      // Dynamically import jsPDF
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({ unit: "mm", format: "a4" });

      const W = 210;
      const margin = 20;
      const contentW = W - margin * 2;
      let y = margin;

      const addText = (text: string, size: number, color: [number, number, number], bold = false, indent = 0) => {
        doc.setFontSize(size);
        doc.setTextColor(...color);
        if (bold) doc.setFont("helvetica", "bold");
        else doc.setFont("helvetica", "normal");

        const lines = doc.splitTextToSize(text, contentW - indent);
        lines.forEach((line: string) => {
          if (y > 270) {
            doc.addPage();
            y = margin;
          }
          doc.text(line, margin + indent, y);
          y += size * 0.45;
        });
        return y;
      };

      // Cover / Title
      doc.setFillColor(10, 12, 16);
      doc.rect(0, 0, 210, 297, "F");

      // Green accent bar
      doc.setFillColor(0, 255, 136);
      doc.rect(0, 0, 6, 297, "F");

      y = 50;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(0, 255, 136);
      doc.text("Celebration Language Institute ", margin, y);
      y += 14;

      doc.setFontSize(22);
      doc.setTextColor(255, 255, 255);
      doc.text("The Expansion of", margin, y);
      y += 12;
      doc.setFontSize(28);
      doc.setTextColor(0, 255, 136);
      doc.text("Datacenters", margin, y);
      y += 12;
      doc.setFontSize(16);
      doc.setTextColor(200, 200, 200);
      doc.text("& The Impacts on Nature", margin, y);
      y += 30;

      // Divider
      doc.setDrawColor(30, 35, 48);
      doc.line(margin, y, W - margin, y);
      y += 12;

      // Main text
      const mainText = "The crescent expansion of the datacenters in the world is caused by different needs and demands. Anybody can build a rack with your own server, from the enthusiast of development, growing startup to big techs like X, Meta, Amazon and many others. The good side of it is the easy access to this kind of service and host your servers and data in a specific location with refrigeration, good internet connection, stable energy 24/7.";
      doc.setFontSize(10);
      doc.setTextColor(180, 180, 190);
      doc.setFont("helvetica", "normal");
      const mainLines = doc.splitTextToSize(mainText, contentW);
      mainLines.forEach((line: string) => { doc.text(line, margin, y); y += 5.5; });
      y += 5;

      const mainText2 = "But the cost of doing that in the eco-system around it could be high, because for the servers cooling, it's used a lot of water, expending a lot of energy and money — causing a high impact on nature. And the tendency suggests an even greater increase in these expansions of datacenters around the world, consuming a lot of resources around them.";
      const lines2 = doc.splitTextToSize(mainText2, contentW);
      lines2.forEach((line: string) => { doc.text(line, margin, y); y += 5.5; });
      y += 10;

      // --- Page 2: Data
      doc.addPage();
      doc.setFillColor(10, 12, 16);
      doc.rect(0, 0, 210, 297, "F");
      doc.setFillColor(0, 255, 136);
      doc.rect(0, 0, 6, 297, "F");
      y = margin;

      // Section: Stats
      doc.setFontSize(7);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(0, 255, 136);
      doc.text("KEY DATA POINTS", margin, y);
      y += 8;

      const stats = [
        ["Global Datacenters", "10,978+"],
        ["Water Consumed Annually", "~660 billion liters"],
        ["Energy Consumption", "200–250 TWh/year"],
        ["CO₂ Share", "~1.8% of global emissions"],
        ["Annual Growth Rate", "~20%"],
      ];
      stats.forEach(([label, val]) => {
        doc.setFontSize(9);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(255, 255, 255);
        doc.text(`${label}:`, margin, y);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(0, 200, 255);
        doc.text(val, margin + 70, y);
        y += 6;
      });
      y += 8;

      // Water section
      doc.setFontSize(7);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(0, 200, 255);
      doc.text("WATER IMPACT", margin, y);
      y += 8;
      const waterItems = [
        "Servers use water-based evaporative cooling systems",
        "Google uses ~16.3 billion liters/year",
        "Microsoft uses ~6.4 billion liters/year",
        "Communities in Arizona, Chile face water scarcity due to datacenters",
        "Some facilities use up to 5 million gallons per day",
      ];
      waterItems.forEach((item) => {
        doc.setFontSize(9);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(180, 180, 190);
        const ls = doc.splitTextToSize(`• ${item}`, contentW - 5);
        ls.forEach((l: string) => { doc.text(l, margin + 3, y); y += 5; });
      });
      y += 6;

      // Energy section
      doc.setFontSize(7);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(255, 59, 59);
      doc.text("ENERGY IMPACT", margin, y);
      y += 8;
      const energyItems = [
        "Industry average PUE (Power Usage Effectiveness): 1.5",
        "Training GPT-4 consumed ~50 GWh",
        "A ChatGPT query uses ~10x more energy than a Google search",
        "IEA projects datacenter energy demand to double by 2026",
        "Datacenters emit CO₂ comparable to the aviation industry",
      ];
      energyItems.forEach((item) => {
        doc.setFontSize(9);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(180, 180, 190);
        const ls = doc.splitTextToSize(`• ${item}`, contentW - 5);
        ls.forEach((l: string) => { doc.text(l, margin + 3, y); y += 5; });
      });
      y += 6;

      // Environmental Damage
      doc.setFontSize(7);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(255, 179, 71);
      doc.text("ENVIRONMENTAL DAMAGE", margin, y);
      y += 8;
      const dmgItems = [
        "Land clearing and deforestation (Virginia's 'Data Center Alley' — 17M+ sq ft)",
        "Water scarcity in drought-prone regions (Arizona, Chile, Netherlands)",
        "Air quality impacts from diesel backup generators",
        "Thermal pollution: warm water discharge harms aquatic ecosystems",
        "Grid strain causing energy poverty (Ireland: 21% of national electricity)",
      ];
      dmgItems.forEach((item) => {
        doc.setFontSize(9);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(180, 180, 190);
        const ls = doc.splitTextToSize(`• ${item}`, contentW - 5);
        ls.forEach((l: string) => { doc.text(l, margin + 3, y); y += 5; });
      });
      y += 8;

      // Future
      doc.setFontSize(7);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(0, 255, 136);
      doc.text("TRENDS & SOLUTIONS", margin, y);
      y += 8;
      const trendItems = [
        "Energy consumption projected to reach 500 TWh by 2030",
        "AI, streaming, cloud & IoT are main growth drivers",
        "Solutions: renewable energy co-location, water-free cooling, ARM chips",
        "Google matched 100% consumption with renewables since 2017",
        "Iceland, Norway & Finland attract datacenters with natural cold-air cooling",
      ];
      trendItems.forEach((item) => {
        doc.setFontSize(9);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(180, 180, 190);
        const ls = doc.splitTextToSize(`• ${item}`, contentW - 5);
        ls.forEach((l: string) => { doc.text(l, margin + 3, y); y += 5; });
      });

      // Footer
      doc.setFontSize(7);
      doc.setTextColor(50, 55, 70);
      doc.text("Celebration Language Institute   |  Datacenters & Nature Impact  |  2025", margin, 287);

      doc.save("datacenters-nature-impact.pdf");
    } catch (err) {
      console.error("PDF generation error:", err);
      alert("Error generating PDF. Make sure jsPDF is installed: npm install jspdf");
    }
    setLoading(false);
  };

  return (
    <section id="download" className="py-28 px-6 bg-[#0d0f14]">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="w-8 h-px bg-[#00ff88]" />
          <span className="tag text-[#00ff88] bg-[#00ff88]/10 border border-[#00ff88]/20">
            08 — Download
          </span>
          <div className="w-8 h-px bg-[#00ff88]" />
        </div>

        <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-4">
          Save This{" "}
          <span className="text-[#00ff88]">Presentation</span>
        </h2>
        <p className="text-slate-400 text-sm mb-12 max-w-lg mx-auto">
          Download the full presentation text and data as a formatted PDF or plain text file for your records.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          {/* PDF */}
          <button
            onClick={downloadPDF}
            disabled={loading}
            className="flex items-center gap-3 px-8 py-4 bg-[#00ff88] text-[#0a0c10] font-display font-black text-sm tracking-widest uppercase rounded-sm hover:bg-[#00dd77] transition-all disabled:opacity-50 min-w-[220px] justify-center"
          >
            {loading ? (
              <>
                <span className="animate-spin">⟳</span> Generating...
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1v9M4 7l4 4 4-4M1 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Download PDF
              </>
            )}
          </button>

          {/* TXT */}
          <button
            onClick={downloadText}
            className="flex items-center gap-3 px-8 py-4 card text-[#00ff88] font-display font-black text-sm tracking-widest uppercase rounded-sm hover:border-[#00ff88]/40 hover:bg-[#00ff88]/5 transition-all min-w-[220px] justify-center"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M9 1H3a1 1 0 00-1 1v12a1 1 0 001 1h10a1 1 0 001-1V6M9 1l5 5M9 1v5h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Download Text
          </button>
        </div>

        {/* Footer credits */}
        <div className="border-t border-[#1e2330] pt-10 text-[10px] text-slate-600 tracking-[0.15em] uppercase">
          <div className="font-display text-[#00ff88]/30 text-3xl font-black mb-4">DC_IMPACT</div>
          Presentation on Datacenter Expansion & Environmental Impact
          <br />
          English School — 2025
          <br />
          <br />
          Data sourced from IEA, Google Sustainability Reports, Microsoft ESG Report, Uptime Institute
        </div>
      </div>
    </section>
  );
}
