"use client";

export default function Trends() {
  const growthData = [
    { year: "2015", twh: 194, dc: 4000 },
    { year: "2017", twh: 200, dc: 5500 },
    { year: "2019", twh: 210, dc: 7200 },
    { year: "2021", twh: 220, dc: 8900 },
    { year: "2023", twh: 240, dc: 10900 },
    { year: "2025*", twh: 300, dc: 13000 },
    { year: "2030*", twh: 500, dc: 18000 },
  ];

  const maxTwh = 500;

  return (
    <section id="trends" className="py-28 px-6 data-bg">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-8 h-px bg-[#ffb347]" />
          <span className="tag text-[#ffb347] bg-[#ffb347]/10 border border-[#ffb347]/20">
            07 — Future Trends
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-6">
              The Tendency Suggests{" "}
              <span className="text-[#ffb347]">Even Greater Growth</span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              The expansion of datacenters shows no signs of slowing. AI model training,
              video streaming at 4K/8K, cloud computing, autonomous vehicles, and the
              proliferation of IoT devices all require more compute power every year.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              The International Energy Agency (IEA) projects that datacenter electricity
              consumption may double by 2026 compared to 2022 levels — largely driven by
              AI infrastructure demands.
            </p>

            {/* Key drivers */}
            <div className="space-y-3">
              {[
                { driver: "Generative AI & LLMs", impact: "10x energy per query vs search", icon: "🤖" },
                { driver: "4K/8K Video Streaming", impact: "+40% data traffic annually", icon: "📺" },
                { driver: "Cloud Migration", impact: "85% of enterprises by 2025", icon: "☁️" },
                { driver: "Edge Computing & IoT", impact: "75B devices by 2025", icon: "📡" },
              ].map((item) => (
                <div key={item.driver} className="card p-4 flex items-center gap-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div className="flex-1">
                    <div className="text-xs font-bold text-white">{item.driver}</div>
                    <div className="text-[10px] text-slate-500">{item.impact}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chart */}
          <div className="card p-6">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-1">
              Global Datacenter Energy Consumption
            </h3>
            <div className="text-[10px] text-slate-600 mb-6 tracking-widest">* projected / estimated values</div>
            <div className="space-y-3">
              {growthData.map((row) => (
                <div key={row.year} className="flex items-center gap-3">
                  <div className="text-[10px] text-slate-500 w-12 shrink-0">{row.year}</div>
                  <div className="flex-1 h-5 bg-[#0a0c10] rounded-sm overflow-hidden relative">
                    <div
                      className="h-full rounded-sm transition-all duration-1000 flex items-center"
                      style={{
                        width: `${(row.twh / maxTwh) * 100}%`,
                        background: row.year.includes("*")
                          ? "linear-gradient(90deg, #ffb347, #ff3b3b)"
                          : "#00ff88",
                      }}
                    />
                  </div>
                  <div
                    className="text-[10px] font-bold w-16 text-right shrink-0"
                    style={{ color: row.year.includes("*") ? "#ffb347" : "#00ff88" }}
                  >
                    {row.twh} TWh
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-[#1e2330] flex gap-4">
              <div className="flex items-center gap-2 text-[9px] text-slate-500">
                <div className="w-3 h-2 rounded-sm bg-[#00ff88]" /> Historical
              </div>
              <div className="flex items-center gap-2 text-[9px] text-slate-500">
                <div className="w-3 h-2 rounded-sm bg-[#ffb347]" /> Projected
              </div>
            </div>
          </div>
        </div>

        {/* Solutions section */}
        <div className="p-8 card border-t-4 border-t-[#00ff88]">
          <h3 className="font-display text-lg font-bold text-[#00ff88] uppercase tracking-wider mb-6">
            What Can Be Done?
          </h3>
          <div className="grid md:grid-cols-3 gap-6 text-sm text-slate-400">
            <div>
              <div className="text-[#00ff88] font-bold mb-2 text-xs tracking-widest uppercase">Renewable Energy</div>
              Tech companies are pledging 100% renewable energy — Google matched all consumption with renewables in 2017. Offshore wind and solar are being co-located with datacenters.
            </div>
            <div>
              <div className="text-[#00c8ff] font-bold mb-2 text-xs tracking-widest uppercase">Water-Free Cooling</div>
              Air cooling, liquid immersion cooling, and locating datacenters in cold climates (Iceland, Norway, Finland) drastically reduce water usage.
            </div>
            <div>
              <div className="text-[#ffb347] font-bold mb-2 text-xs tracking-widest uppercase">Efficient Hardware</div>
              Next-gen chips (ARM, RISC-V) use a fraction of the power of older x86 processors. Software optimization reduces unnecessary compute cycles.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
