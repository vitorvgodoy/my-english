"use client";

export default function Introduction() {
  return (
    <section id="intro" className="py-28 px-6 data-bg">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-12">
          <div className="w-8 h-px bg-[#00ff88]" />
          <span className="tag text-[#00ff88] bg-[#00ff88]/10 border border-[#00ff88]/20">
            01 — Overview
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-black text-white leading-tight mb-8">
              The Crescent Expansion of{" "}
              <span className="text-[#00c8ff]">Global Datacenters</span>
            </h2>
            <p className="text-slate-400 leading-relaxed text-sm mb-6">
              The expansion of datacenters in the world is caused by different needs and demands.
              Every byte of data stored, every video streamed, every AI query processed —
              all require physical infrastructure running around the clock.
            </p>
            <p className="text-slate-400 leading-relaxed text-sm mb-6">
              The good side: easy access to hosting services with refrigeration, reliable
              internet connection, and stable energy 24/7. But the cost to the ecosystem
              around these facilities is significant.
            </p>
            <p className="text-slate-400 leading-relaxed text-sm">
              And the tendency suggests an even greater increase in these expansions around
              the world — consuming enormous resources from surrounding environments.
            </p>
          </div>

          {/* Visual stats */}
          <div className="space-y-5">
            {[
              { label: "Annual datacenter growth rate", value: "20%", pct: 80, color: "#00ff88" },
              { label: "Energy consumed globally", value: "200–250 TWh/yr", pct: 65, color: "#00c8ff" },
              { label: "Water used for cooling", value: "~660B L/yr", pct: 90, color: "#ff3b3b" },
              { label: "CO₂ emissions share", value: "~1.8%", pct: 40, color: "#ffb347" },
            ].map((item) => (
              <div key={item.label} className="card p-5">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] tracking-[0.12em] uppercase text-slate-400">
                    {item.label}
                  </span>
                  <span
                    className="font-display text-sm font-bold"
                    style={{ color: item.color }}
                  >
                    {item.value}
                  </span>
                </div>
                <div className="h-1 bg-[#1e2330] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: `${item.pct}%`,
                      background: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What is a datacenter */}
        <div className="mt-20 p-8 card border-l-4 border-l-[#00c8ff]">
          <h3 className="font-display text-lg font-bold text-[#00c8ff] mb-4 tracking-wide">
            WHAT IS A DATACENTER?
          </h3>
          <div className="grid md:grid-cols-3 gap-8 text-sm text-slate-400">
            <div>
              <div className="text-[#00ff88] font-bold mb-2 text-xs tracking-widest uppercase">Infrastructure</div>
              A facility housing computer systems, servers, storage equipment, networking gear, and the power systems to support them — all in a controlled environment.
            </div>
            <div>
              <div className="text-[#00c8ff] font-bold mb-2 text-xs tracking-widest uppercase">Why They Exist</div>
              Every app, website, cloud service, and AI system you use runs on servers housed in datacenters. Without them, the modern internet simply stops.
            </div>
            <div>
              <div className="text-[#ff3b3b] font-bold mb-2 text-xs tracking-widest uppercase">The Problem</div>
              Their physical footprint demands massive amounts of water for cooling, and electricity — much of it still from fossil fuel sources — 24 hours a day.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
