"use client";
import { useEffect, useState } from "react";

const links = [
  { href: "#overview", label: "Overview" },
  { href: "#impacts",  label: "Impacts"  },
  { href: "#gallery",  label: "Gallery"  },
  { href: "#trends",   label: "Trends"   },
  { href: "#download", label: "Download" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        background: scrolled ? "rgba(247,245,240,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        borderBottom: scrolled ? "1px solid #e0ddd6" : "1px solid transparent",
        transition: "all 0.3s ease",
      }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "14px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 15, color: "#1a1a1a", letterSpacing: "0.01em" }}>
          DC & Nature
        </span>
        <div style={{ display: "flex", gap: 28 }}>
          {links.map(l => (
            <a key={l.href} href={l.href} style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6b6b6b", textDecoration: "none" }}
               onMouseEnter={e => (e.currentTarget.style.color = "#1a1a1a")}
               onMouseLeave={e => (e.currentTarget.style.color = "#6b6b6b")}>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
