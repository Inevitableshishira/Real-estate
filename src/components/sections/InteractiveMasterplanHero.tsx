"use client";

import React, { useState } from "react";
import { ShimmerButton } from "@/components/ui/ShimmerButton";
import { Compass, ShieldCheck, MapPin, Layers, CheckCircle2, PhoneCall, Filter, Sparkles } from "lucide-react";

interface Plot {
  id: string;
  number: string;
  size: string;
  dimensions: string;
  facing: string;
  price: string;
  status: "Available" | "Reserved" | "Sold";
  category: "Standard" | "Corner Premium" | "Park Facing";
}

const PLOTS: Plot[] = [
  { id: "101", number: "Plot 101", size: "1,200 sq.ft", dimensions: "30' x 40'", facing: "East Facing", price: "₹1.08 Cr", status: "Available", category: "Standard" },
  { id: "102", number: "Plot 102", size: "1,500 sq.ft", dimensions: "30' x 50'", facing: "North Facing", price: "₹1.35 Cr", status: "Available", category: "Standard" },
  { id: "103", number: "Plot 103", size: "2,400 sq.ft", dimensions: "40' x 60'", facing: "East Corner", price: "₹2.28 Cr", status: "Reserved", category: "Corner Premium" },
  { id: "104", number: "Plot 104", size: "2,400 sq.ft", dimensions: "40' x 60'", facing: "North Facing", price: "₹2.16 Cr", status: "Available", category: "Park Facing" },
  { id: "105", number: "Plot 105", size: "4,000 sq.ft", dimensions: "50' x 80'", facing: "East Facing", price: "₹3.80 Cr", status: "Available", category: "Corner Premium" },
  { id: "106", number: "Plot 106", size: "1,200 sq.ft", dimensions: "30' x 40'", facing: "West Facing", price: "₹1.02 Cr", status: "Sold", category: "Standard" },
  { id: "107", number: "Plot 107", size: "1,500 sq.ft", dimensions: "30' x 50'", facing: "East Facing", price: "₹1.38 Cr", status: "Available", category: "Park Facing" },
  { id: "108", number: "Plot 108", size: "3,000 sq.ft", dimensions: "50' x 60'", facing: "North East Corner", price: "₹2.85 Cr", status: "Available", category: "Corner Premium" },
];

const LAYOUT_STAGES = [
  { step: "01", title: "Topography & Land Survey", desc: "Drone GIS mapping and soil load bearing analysis." },
  { step: "02", title: "Perimeter Security & Grand Gate", desc: "10ft compound wall with 3-tier RFID access entry." },
  { step: "03", title: "100% Concealed Underground Grid", desc: "Power cables, fiber optic, and sewage lines buried underground." },
  { step: "04", title: "60ft Arterial Asphalted Avenues", desc: "Heavy-load paved roads with rainwater drainage channels." },
  { step: "05", title: "Clubhouse & Central Park", desc: "30,000 sq.ft luxury amenity hub & botanical gardens." },
  { step: "06", title: "RERA Plot Handover & Registration", desc: "Individual khata & immediate villa construction clearance." }
];

export function InteractiveMasterplanHero() {
  const [selectedPlot, setSelectedPlot] = useState<Plot>(PLOTS[0]);
  const [filterCategory, setFilterCategory] = useState<string>("All");
  const [activeStage, setActiveStage] = useState(3);

  const filteredPlots = PLOTS.filter((plot) => {
    if (filterCategory === "All") return true;
    if (filterCategory === "Available") return plot.status === "Available";
    if (filterCategory === "Corner") return plot.category === "Corner Premium";
    return true;
  });

  return (
    <section className="relative w-full bg-zinc-950 text-white py-16 px-6 md:px-16 overflow-hidden">
      {/* Background Subtle Radar Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Hero Headline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-zinc-900 pb-12">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Plotted Masterplan Experience</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white tracking-tight leading-tight">
              Aura Sovereign <span className="text-amber-400">Plotted Enclave</span>
            </h1>
            <p className="text-zinc-400 font-light text-base md:text-lg leading-relaxed">
              Explore Bangalore's finest BDA/RERA-approved villa plot layout. Click any plot boundary on the masterplan below to inspect dimensions, orientation, pricing, and live availability.
            </p>
          </div>

          <div className="flex flex-col space-y-3 shrink-0">
            <ShimmerButton onClick={() => window.location.href = "/contact"}>
              <PhoneCall className="w-4 h-4" />
              <span>Book Priority Plot Selection</span>
            </ShimmerButton>
            <span className="text-[11px] font-mono text-zinc-500 text-center">📍 Devanahalli Airport Corridor • RERA PRM/KA/2026/109</span>
          </div>
        </div>

        {/* Interactive Masterplan View Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Masterplan Map View (Left Column) */}
          <div className="lg:col-span-8 rounded-3xl bg-zinc-900/90 border border-zinc-800 p-6 space-y-6 shadow-2xl relative overflow-hidden backdrop-blur-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800/80 pb-4">
              <div className="flex items-center space-x-2">
                <Layers className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-serif font-bold text-white uppercase tracking-wider">Aerial Layout Map (Interactive Drone Grid)</span>
              </div>

              {/* Filter Tabs */}
              <div className="flex items-center space-x-2">
                {["All", "Available", "Corner"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`px-3 py-1 rounded-full text-[11px] font-mono transition-all ${
                      filterCategory === cat
                        ? "bg-amber-500 text-zinc-950 font-bold"
                        : "bg-zinc-950 text-zinc-400 hover:text-white border border-zinc-800"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Plotted Layout Canvas / Grid */}
            <div className="relative w-full h-[400px] rounded-2xl bg-zinc-950 border border-zinc-800/80 overflow-hidden flex flex-col justify-between p-6">
              {/* Layout Road System Background Graphic */}
              <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#b88a44_1px,transparent_1px)] [background-size:16px_16px]" />
              
              {/* Road Labels */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-400">
                60FT MAIN ARTERIAL BOULEVARD
              </div>
              <div className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 px-3 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-400">
                40FT NORTH AVENUE
              </div>

              {/* Interactive Plots Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10 my-auto">
                {filteredPlots.map((plot) => {
                  const isSelected = selectedPlot.id === plot.id;
                  const isAvailable = plot.status === "Available";
                  const isReserved = plot.status === "Reserved";

                  return (
                    <button
                      key={plot.id}
                      onClick={() => setSelectedPlot(plot)}
                      className={`p-4 rounded-xl border text-left transition-all duration-300 flex flex-col justify-between relative overflow-hidden group ${
                        isSelected
                          ? "bg-amber-500/20 border-amber-400 shadow-lg shadow-amber-500/20 scale-[1.03]"
                          : isAvailable
                          ? "bg-zinc-900/90 border-zinc-800 hover:border-amber-500/60 hover:bg-zinc-800/60"
                          : isReserved
                          ? "bg-zinc-900/40 border-amber-900/30 opacity-75"
                          : "bg-zinc-950 border-zinc-900 opacity-40 cursor-not-allowed"
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className={`text-xs font-mono font-bold ${isSelected ? "text-amber-400" : "text-white"}`}>
                          {plot.number}
                        </span>
                        <span className={`w-2 h-2 rounded-full ${isAvailable ? "bg-emerald-400" : isReserved ? "bg-amber-500" : "bg-zinc-600"}`} />
                      </div>

                      <div className="mt-3 space-y-0.5">
                        <span className="text-[10px] font-mono text-zinc-400 block">{plot.dimensions}</span>
                        <span className="text-[11px] font-semibold text-amber-300 block">{plot.price}</span>
                      </div>

                      {isSelected && (
                        <div className="absolute inset-0 border-2 border-amber-400 rounded-xl pointer-events-none animate-pulse" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Legend Bar */}
              <div className="flex items-center space-x-6 text-[11px] font-mono text-zinc-400 pt-4 border-t border-zinc-900 z-10">
                <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /><span>Available Plot</span></span>
                <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /><span>Reserved</span></span>
                <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-zinc-600" /><span>Registered/Sold</span></span>
              </div>
            </div>
          </div>

          {/* Plot Inspector Sidebar (Right Column) */}
          <div className="lg:col-span-4 rounded-3xl bg-zinc-900 border border-zinc-800 p-6 space-y-6 shadow-xl">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest">Selected Plot Details</span>
              <h3 className="text-2xl font-serif font-bold text-white">{selectedPlot.number}</h3>
            </div>

            <div className="space-y-4 divide-y divide-zinc-800 text-xs font-mono">
              <div className="pt-2 flex justify-between">
                <span className="text-zinc-400">Dimensions:</span>
                <span className="text-white font-semibold">{selectedPlot.dimensions} ({selectedPlot.size})</span>
              </div>
              <div className="pt-3 flex justify-between">
                <span className="text-zinc-400">Orientation:</span>
                <span className="text-amber-400 font-semibold">{selectedPlot.facing}</span>
              </div>
              <div className="pt-3 flex justify-between">
                <span className="text-zinc-400">Category:</span>
                <span className="text-white font-semibold">{selectedPlot.category}</span>
              </div>
              <div className="pt-3 flex justify-between">
                <span className="text-zinc-400">Status:</span>
                <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 font-bold border border-amber-500/30">
                  {selectedPlot.status}
                </span>
              </div>
              <div className="pt-3 flex justify-between items-center">
                <span className="text-zinc-400">Investment Price:</span>
                <span className="text-xl font-serif font-bold text-amber-400">{selectedPlot.price}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2 text-xs font-light text-zinc-400">
              <p className="flex items-center space-x-1.5 text-white font-medium">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Immediate Khata & Villa Registration</span>
              </p>
              <p>Includes pre-connected underground electricity line, water meter, and fiber optic connection at plot boundary.</p>
            </div>

            <ShimmerButton onClick={() => window.location.href = "/contact"} className="w-full">
              <span>Hold Plot {selectedPlot.number} Now</span>
            </ShimmerButton>
          </div>
        </div>

        {/* Development Timeline (Land to Plotted Layout) */}
        <div className="space-y-8 pt-8">
          <div className="space-y-2">
            <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block">Standard Operating Procedure</span>
            <h2 className="text-3xl font-serif font-bold text-white">How We Transform Raw Acreage into Luxury Layouts</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LAYOUT_STAGES.map((stg, i) => (
              <div key={i} className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3 hover:border-amber-500/40 transition-colors">
                <span className="text-2xl font-mono font-bold text-amber-400 block">{stg.step}</span>
                <h3 className="text-lg font-serif font-bold text-white">{stg.title}</h3>
                <p className="text-xs font-light text-zinc-400 leading-relaxed">{stg.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
