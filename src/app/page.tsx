import React from "react";
import SmoothScrollHero from "@/components/SmoothScrollHero";
import { ScrollVideoHero } from "@/components/sections/ScrollVideoHero";
import { InteractiveMasterplanHero } from "@/components/sections/InteractiveMasterplanHero";
import { BentoGridSection } from "@/components/ui/21st-bento-grid";
import { FeatureSection21st } from "@/components/ui/21st-feature-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black selection:bg-black selection:text-white">
      {/* Scroll Hero Reveal */}
      <SmoothScrollHero />

      {/* 21st.dev Feature Section with Grid Background */}
      <FeatureSection21st />

      {/* 60FPS Video Construction Hero */}
      <ScrollVideoHero />

      {/* 21st.dev Bento Grid Section */}
      <BentoGridSection />

      {/* Interactive Plotted Masterplan Inspector */}
      <InteractiveMasterplanHero />
    </main>
  );
}
