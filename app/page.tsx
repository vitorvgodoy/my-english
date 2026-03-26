"use client";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Overview from "@/components/Overview";
import Impacts from "@/components/Impacts";
import Carousel from "@/components/Carousel";
import Trends from "@/components/Trends";
import Download from "@/components/Download";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Overview />
      <Impacts />
      <Carousel />
      <Trends />
      <Download />
    </main>
  );
}
