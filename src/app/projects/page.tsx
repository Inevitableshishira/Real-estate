import React from "react";
import Link from "next/link";
import { Search, MapPin, ArrowUpRight, ShieldCheck } from "lucide-react";

const PROJECTS = [
  {
    id: "aura-sovereign-enclave",
    title: "Aura Sovereign Enclave",
    tagline: "Ultra-luxury gated enclave near Kempegowda International Airport",
    location: "North Bangalore • Devanahalli",
    plotSizes: "1,200 - 4,000 sq.ft",
    priceRange: "Starting ₹1.2 Cr*",
    status: "Ready for Registration",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    highlights: ["100% Underground Utilities", "35,000 sq.ft Clubhouse", "BDA Approved", "Ready Villa Construction"]
  },
  {
    id: "the-celestial-estate",
    title: "The Celestial Estate",
    tagline: "Eco-centric luxury plotted enclave along the IT Tech Corridor",
    location: "East Bangalore • Sarjapur - Whitefield Road",
    plotSizes: "1,500 - 5,000 sq.ft",
    priceRange: "Starting ₹1.8 Cr*",
    status: "Pre-Launch Privilege",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Organic Farming Zones", "Olympic-size Infinity Pool", "RERA Registered", "EV Charging Grid"]
  },
  {
    id: "aura-crest-meadows",
    title: "Aura Crest Meadows",
    tagline: "High-elevation hillside luxury plots overlooking Bannerghatta Reserve",
    location: "South Bangalore • Bannerghatta Main Road",
    plotSizes: "2,400 - 6,000 sq.ft",
    priceRange: "Starting ₹2.5 Cr*",
    status: "Immediate Handover",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Private Forest Trails", "Helipad Access", "Acoustic Noise Barriers", "24/7 Biometric Security"]
  }
];

export default function ProjectsPage() {
  return (
    <div className="py-16 px-6 md:px-16 max-w-7xl mx-auto space-y-16">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block">Portfolio Collection</span>
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight">
          Signature Plotted Communities
        </h1>
        <p className="text-zinc-400 font-light text-lg leading-relaxed">
          Every Aura Landmarks project combines strategic location appreciation, 100% clear titles, and international-standard infrastructure.
        </p>
      </div>

      {/* Filter / Search Bar */}
      <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by location (e.g. Airport, Whitefield)..."
            className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex items-center space-x-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <button className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-semibold text-xs whitespace-nowrap">All Locations</button>
          <button className="px-4 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-300 hover:text-white text-xs whitespace-nowrap">North Bangalore</button>
          <button className="px-4 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-300 hover:text-white text-xs whitespace-nowrap">East Bangalore</button>
          <button className="px-4 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-300 hover:text-white text-xs whitespace-nowrap">South Bangalore</button>
        </div>
      </div>

      {/* Project Cards Grid */}
      <div className="space-y-12">
        {PROJECTS.map((project) => (
          <div key={project.id} className="group rounded-3xl bg-zinc-900/50 border border-zinc-800 overflow-hidden hover:border-amber-500/50 transition-all duration-500 grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 lg:p-8">
            {/* Image */}
            <div className="lg:col-span-5 relative h-72 lg:h-full rounded-2xl overflow-hidden min-h-[300px]">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-zinc-950/90 border border-amber-500/30 text-amber-400 text-xs font-mono">
                {project.status}
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{project.location}</span>
                </div>

                <h2 className="text-2xl md:text-3xl font-serif font-bold text-white group-hover:text-amber-400 transition-colors">
                  {project.title}
                </h2>

                <p className="text-zinc-400 font-light text-sm">
                  {project.tagline}
                </p>
              </div>

              {/* Specs & Highlights */}
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-zinc-800/80">
                <div>
                  <span className="text-xs text-zinc-500 font-mono block">Plot Dimensions</span>
                  <span className="text-sm text-white font-medium">{project.plotSizes}</span>
                </div>
                <div>
                  <span className="text-xs text-zinc-500 font-mono block">Pricing Label</span>
                  <span className="text-sm text-amber-400 font-semibold">{project.priceRange}</span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs text-zinc-400 font-mono uppercase tracking-wider block">Infrastructure Highlights</span>
                <div className="flex flex-wrap gap-2">
                  {project.highlights.map((h, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs flex items-center space-x-1.5">
                      <ShieldCheck className="w-3 h-3 text-amber-400" />
                      <span>{h}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center space-x-4">
                <Link
                  href="/contact"
                  className="px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs uppercase tracking-wider transition-colors flex items-center space-x-2"
                >
                  <span>Enquire Pricing</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="px-6 py-3 rounded-full border border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-500 font-medium text-xs uppercase tracking-wider transition-colors"
                >
                  Download Master Plan
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
