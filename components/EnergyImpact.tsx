"use client";

export default function EnergyImpact() {
  return (
    <section id="energy" className="py-28 px-6 bg-[#0d0f14]">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-8 h-px bg-[#ff3b3b]" />
          <span className="tag text-[#ff3b3b] bg-[#ff3b3b]/10 border border-[#ff3b3b]/20">
            04 — Energy Impact
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-6">
              A{" "}
              <span className="text-[#ff3b3b]">Massive Energy</span>{" "}
              Appetite
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Datacenters consume approximately 200–250 TWh of electricity per year globally —
              about 1–2% of all electricity used on Earth. As AI workloads surge, that number
              is growing rapidly.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              The energy is used not just for computing, but also for cooling, lighting, and
              power redundancy systems. Much of this energy still comes from fossil fuels,
              contributing to carbon emissions and climate change.
            </p>

            {/* PUE explanation */}
            <div className="card p-6 border-l-4 border-l-[#ff3b3b] mb-6">
              <div className="tag text-[#ff3b3b] bg-[#ff3b3b]/10 border border-[#ff3b3b]/20 mb-3 inline-block">
                Key Metric: PUE
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-2">
                Power Usage Effectiveness
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                PUE = Total facility energy ÷ IT equipment energy. A PUE of 1.0 is perfect.
                The global average is around 1.5 — meaning 50% extra energy is wasted on
                cooling and overhead for every unit used by servers.
              </p>
              <div className="mt-4 flex gap-4">
                <div className="flex-1 bg-[#0a0c10] p-3 rounded-sm text-center">
                  <div className="font-display text-2xl font-black text-[#00ff88]">1.12</div>
                  <div className="text-[9px] text-slate-500 uppercase tracking-wider mt-1">Google Avg PUE</div>
                </div>
                <div className="flex-1 bg-[#0a0c10] p-3 rounded-sm text-center">
                  <div className="font-display text-2xl font-black text-[#ffb347]">1.5</div>
                  <div className="text-[9px] text-slate-500 uppercase tracking-wider mt-1">Industry Average</div>
                </div>
                <div className="flex-1 bg-[#0a0c10] p-3 rounded-sm text-center">
                  <div className="font-display text-2xl font-black text-[#ff3b3b]">2.0+</div>
                  <div className="text-[9px] text-slate-500 uppercase tracking-wider mt-1">Older Facilities</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-5">
            {/* Energy comparison */}
            <div className="card p-6">
              <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-5">
                Datacenter Energy = Entire Countries
              </h3>
              <div className="space-y-4">
                {[
                  { label: "Global Datacenters", twh: 250, ref: null, color: "#ff3b3b" },
                  { label: "Argentina (whole country)", twh: 125, ref: "for comparison", color: "#ffb347" },
                  { label: "Netherlands (whole country)", twh: 118, ref: "for comparison", color: "#ffb347" },
                  { label: "US Datacenters alone", twh: 73, ref: null, color: "#ff3b3b" },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">{row.label}</span>
                      <span style={{ color: row.color }} className="font-bold">{row.twh} TWh</span>
                    </div>
                    <div className="h-2 bg-[#1e2330] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(row.twh / 250) * 100}%`,
                          background: row.color,
                        }}
                      />
                    </div>
                    {row.ref && (
                      <div className="text-[9px] text-slate-600 mt-1">{row.ref}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* AI accelerating demand */}
            <div className="card p-6 bg-[#ff3b3b]/5 border border-[#ff3b3b]/20">
              <h3 className="font-display text-sm font-bold text-[#ff3b3b] uppercase tracking-wider mb-3">
                AI Is Accelerating This
              </h3>
              <div className="space-y-2 text-xs text-slate-400">
                <p>• Training GPT-4 consumed ~50 GWh — equivalent to 5,000 US homes for a year</p>
                <p>• A single ChatGPT query uses ~10x more energy than a Google search</p>
                <p>• By 2026, AI datacenters may consume 10% of global electricity</p>
                <p>• IEA projects datacenter energy demand to double by 2026</p>
              </div>
            </div>

            {/* Carbon */}
            <div className="card p-6">
              <div className="font-display text-4xl font-black text-[#ff3b3b] mb-2">~1.8%</div>
              <div className="text-xs text-slate-400 leading-relaxed">
                Share of global CO₂ emissions from datacenters —{" "}
                <span className="text-white">comparable to the entire aviation industry.</span>{" "}
                And growing fast as demand for cloud services and AI accelerates.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
