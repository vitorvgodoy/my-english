"use client";

const builders = [
  {
    tier: "Big Tech",
    color: "#00ff88",
    examples: ["Amazon AWS", "Meta", "Google", "Microsoft", "X (Twitter)", "Apple"],
    desc: "Hyperscale companies operate hundreds of facilities globally. AWS alone has over 100 datacenters across 32 regions worldwide.",
    size: "Hyperscale (50,000+ servers)",
    icon: "🌐",
  },
  {
    tier: "Growing Startups",
    color: "#00c8ff",
    examples: ["Vercel", "Supabase", "Railway", "Render", "Fly.io"],
    desc: "Fast-growing tech companies deploy their own infrastructure or colocation racks as they scale beyond shared cloud platforms.",
    size: "Mid-scale (100–10,000 servers)",
    icon: "🚀",
  },
  {
    tier: "Self-Hosters & Enthusiasts",
    color: "#ffb347",
    examples: ["Home Lab builders", "Small businesses", "University IT", "Gaming servers", "Personal clouds"],
    desc: "Anyone can build a rack with their own server — from development enthusiasts hosting personal projects to small businesses running on-premise solutions.",
    size: "Small scale (1–100 servers)",
    icon: "🔧",
  },
];

export default function WhoBuilds() {
  return (
    <section id="who-builds" className="py-28 px-6 bg-[#0d0f14]">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-8 h-px bg-[#00c8ff]" />
          <span className="tag text-[#00c8ff] bg-[#00c8ff]/10 border border-[#00c8ff]/20">
            02 — Who Builds
          </span>
        </div>

        <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-4">
          Anybody Can Build a{" "}
          <span className="text-[#00c8ff]">Rack</span>
        </h2>
        <p className="text-slate-400 text-sm mb-14 max-w-2xl">
          From the lone enthusiast with a home server to trillion-dollar corporations — the democratization of computing infrastructure means datacenters are everywhere.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {builders.map((b) => (
            <div
              key={b.tier}
              className="card p-6 flex flex-col gap-4 hover:border-[#1e2330] transition-all group"
              style={{ borderTopColor: b.color, borderTopWidth: 2 }}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{b.icon}</span>
                <span
                  className="tag border"
                  style={{ color: b.color, borderColor: `${b.color}33`, background: `${b.color}11` }}
                >
                  {b.size}
                </span>
              </div>

              <h3
                className="font-display text-lg font-bold"
                style={{ color: b.color }}
              >
                {b.tier}
              </h3>

              <p className="text-slate-400 text-xs leading-relaxed">{b.desc}</p>

              <div className="flex flex-wrap gap-2 mt-auto pt-2 border-t border-[#1e2330]">
                {b.examples.map((ex) => (
                  <span
                    key={ex}
                    className="text-[9px] px-2 py-1 bg-[#1e2330] text-slate-400 rounded-sm"
                  >
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Colocation diagram */}
        <div className="card p-8">
          <h3 className="font-display text-sm font-bold text-white tracking-widest uppercase mb-6">
            What a Datacenter Offers
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: "❄️", label: "Refrigeration", desc: "Precision cooling systems to prevent server overheating" },
              { icon: "🌐", label: "Fast Internet", desc: "High-bandwidth, redundant fiber connections" },
              { icon: "⚡", label: "Stable Energy 24/7", desc: "Uninterruptible power with backup generators" },
              { icon: "🔒", label: "Physical Security", desc: "Access control, surveillance, fire suppression" },
            ].map((item) => (
              <div key={item.label} className="text-center p-4 bg-[#0a0c10] rounded-sm">
                <div className="text-3xl mb-3">{item.icon}</div>
                <div className="font-display text-xs font-bold text-white mb-2 uppercase tracking-wider">
                  {item.label}
                </div>
                <div className="text-[10px] text-slate-500 leading-relaxed">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
