"use client";

export default function WaterImpact() {
  return (
    <section id="water" className="py-28 px-6 data-bg">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-8 h-px bg-[#00c8ff]" />
          <span className="tag text-[#00c8ff] bg-[#00c8ff]/10 border border-[#00c8ff]/20">
            03 — Water Impact
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-6">
              Cooling Servers{" "}
              <span className="text-[#00c8ff]">Consumes</span>{" "}
              Billions of Liters
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              To keep servers from overheating, datacenters use water-based cooling systems.
              This process — called evaporative cooling — consumes enormous amounts of fresh water,
              often in regions already facing scarcity.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Microsoft's datacenters consumed over 6.4 million cubic meters of water in 2022 alone.
              Google used 4.3 billion gallons across its operations. That water often doesn't return
              to the local water cycle — it evaporates into the air.
            </p>

            <div className="space-y-3">
              {[
                { company: "Google", liters: "16.3B liters/yr", pct: 85 },
                { company: "Microsoft", liters: "6.4B liters/yr", pct: 65 },
                { company: "Meta", liters: "2.8B liters/yr", pct: 40 },
                { company: "Amazon AWS", liters: "Undisclosed (est. 10B+)", pct: 95 },
              ].map((c) => (
                <div key={c.company} className="card p-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-xs text-white font-bold">{c.company}</span>
                    <span className="text-xs text-[#00c8ff]">{c.liters}</span>
                  </div>
                  <div className="h-1 bg-[#1e2330] rounded-full">
                    <div
                      className="h-full rounded-full bg-[#00c8ff]"
                      style={{ width: `${c.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual representation */}
          <div className="space-y-5">
            {/* WUE metric */}
            <div className="card p-6 border-l-4 border-l-[#00c8ff]">
              <div className="tag text-[#00c8ff] bg-[#00c8ff]/10 border border-[#00c8ff]/20 mb-4 inline-block">
                Key Metric: WUE
              </div>
              <h3 className="font-display text-2xl font-black text-white mb-2">
                Water Usage Effectiveness
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed mb-4">
                WUE = Annual water used ÷ IT equipment energy consumed. A WUE of 1.0 L/kWh means
                1 liter of water per kilowatt-hour used. Industry average: ~1.8 L/kWh.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#0a0c10] p-4 rounded-sm text-center">
                  <div className="font-display text-3xl font-black text-[#00c8ff] mb-1">1.8</div>
                  <div className="text-[9px] text-slate-500 tracking-widest uppercase">Avg L/kWh</div>
                </div>
                <div className="bg-[#0a0c10] p-4 rounded-sm text-center">
                  <div className="font-display text-3xl font-black text-[#ff3b3b] mb-1">0.5</div>
                  <div className="text-[9px] text-slate-500 tracking-widest uppercase">Best-case L/kWh</div>
                </div>
              </div>
            </div>

            {/* Local impact */}
            <div className="card p-6">
              <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-4">
                Real-World Local Impacts
              </h3>
              <div className="space-y-3">
                {[
                  { loc: "Mesa, Arizona (USA)", issue: "Google's datacenter drew from drought-stressed water sources" },
                  { loc: "The Netherlands", issue: "Microsoft plant consumed water equal to 1,000 family homes/day" },
                  { loc: "Santiago, Chile", issue: "Water used by tech parks sparked community protests" },
                  { loc: "Goiás, Brazil", issue: "Datacenter expansions strain local water aquifers" },
                ].map((item) => (
                  <div key={item.loc} className="flex gap-3 text-xs">
                    <span className="text-[#00c8ff] mt-0.5 shrink-0">📍</span>
                    <div>
                      <span className="text-white font-bold">{item.loc}: </span>
                      <span className="text-slate-400">{item.issue}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Comparison */}
            <div className="card p-6 bg-[#00c8ff]/5 border-[#00c8ff]/20">
              <div className="font-display text-4xl font-black text-[#00c8ff] mb-2">660B</div>
              <div className="text-xs text-slate-400">
                Liters of water consumed by global datacenters annually —
                enough to supply <span className="text-white font-bold">10 million people</span> for an entire year.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
