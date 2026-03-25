"use client";

import { useRef } from "react";
import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import WaterImpact from "@/components/WaterImpact";
import EnergyImpact from "@/components/EnergyImpact";
import WhoBuilds from "@/components/WhoBuilds";
import Carousel from "@/components/Carousel";
import DamageCarousel from "@/components/DamageCarousel";
import Trends from "@/components/Trends";
import DownloadSection from "@/components/DownloadSection";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="bg-[#0a0c10] text-white min-h-screen font-mono">
      <Navbar />
      <Hero />
      <Introduction />
      <WhoBuilds />
      <WaterImpact />
      <EnergyImpact />
      <Carousel />
      <DamageCarousel />
      <Trends />
      <DownloadSection />
    </main>
  );
}
