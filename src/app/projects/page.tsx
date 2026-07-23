"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, MapPin, ArrowUpRight, ShieldCheck, Building2, CheckCircle2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BackgroundGrid } from "@/components/ui/21st-background-grid";

const PROJECTS = [
  {
    id: "suprath-sovereign-enclave",
    title: "Suprath Sovereign Enclave",
    tagline: "Ultra-luxury gated enclave near Kempegowda International Airport",
    location: "North Bangalore • Devanahalli",
    plotSizes: "1,200 - 4,000 sq.ft",
    priceRange: "Starting ₹1.08 Cr*",
    status: "Ready for Registration",
    badgeVariant: "available" as const,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    highlights: ["100% Underground Utilities", "35,000 sq.ft Clubhouse", "BDA Approved", "Ready Villa Construction"]
  },
  {
    id: "the-celestial-estate",
    title: "The Celestial Estate",
    tagline: "Eco-centric luxury plotted enclave along the IT Tech Corridor",
    location: "East Bangalore • Sarjapur - Whitefield Road",
    plotSizes: "1,500 - 5,000 sq.ft",
    priceRange: "Starting ₹1.35 Cr*",
    status: "Pre-Launch Privilege",
    badgeVariant: "reserved" as const,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Organic Farming Zones", "Olympic-size Infinity Pool", "RERA Registered", "EV Charging Grid"]
  },
  {
    id: "suprath-crest-meadows",
    title: "Suprath Crest Meadows",
    tagline: "High-elevation hillside luxury plots overlooking Bannerghatta Reserve",
    location: "South Bangalore • Bannerghatta Main Road",
    plotSizes: "2,400 - 6,000 sq.ft",
    priceRange: "Starting ₹2.16 Cr*",
    status: "Immediate Handover",
    badgeVariant: "available" as const,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Private Forest Trails", "Helipad Access", "Acoustic Noise Barriers", "24/7 Biometric Security"]
  }
];

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filteredProjects = PROJECTS.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = selectedFilter === "All" || p.location.toLowerCase().includes(selectedFilter.toLowerCase());
    return matchesSearch && matchesFilter;
  });

  return (
    <BackgroundGrid className="py-12 sm:py-16 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto space-y-12 sm:space-y-16">
      {/* Page Header */}
      <div className="space-y-3 max-w-3xl">
        <Badge variant="outline" className="mb-2">Portfolio Collection</Badge>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-black tracking-tight">
          Signature Plotted Communities
        </h1>
        <p className="text-zinc-600 font-light text-sm sm:text-lg leading-relaxed">
          Every Suprath Gowda project combines strategic location appreciation, 100% clear titles, and international-standard infrastructure.
        </p>
      </div>

      {/* Filter / Search Bar (Shadcn + Refero Design) */}
      <Card className="p-4 sm:p-6 bg-zinc-50 border-zinc-200/80 shadow-md">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by location (e.g. Airport, Whitefield)..."
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white border border-zinc-200 text-sm text-black placeholder-zinc-400 focus:outline-none focus:border-black shadow-sm"
            />
          </div>

          <div className="flex items-center space-x-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 font-mono text-xs">
            {["All", "North", "East", "South"].map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-full font-semibold transition-all whitespace-nowrap ${
                  selectedFilter === filter
                    ? "bg-black text-white shadow-md"
                    : "bg-white border border-zinc-200 text-zinc-600 hover:text-black hover:border-zinc-400"
                }`}
              >
                {filter === "All" ? "All Corridors" : `${filter} Bangalore`}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Projects Cards Grid */}
      <div className="space-y-8 sm:space-y-12">
        {filteredProjects.map((project) => (
          <Card key={project.id} className="overflow-hidden group hover:border-zinc-400 transition-all duration-500 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-4 sm:p-6 lg:p-8">
            {/* Image Box */}
            <div className="lg:col-span-5 relative h-64 sm:h-80 lg:h-full rounded-2xl overflow-hidden min-h-[260px]">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4">
                <Badge variant={project.badgeVariant}>{project.status}</Badge>
              </div>
            </div>

            {/* Content Details */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-zinc-500 text-xs font-mono">
                  <MapPin className="w-3.5 h-3.5 text-black" />
                  <span>{project.location}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-black group-hover:text-zinc-700 transition-colors">
                  {project.title}
                </h2>

                <p className="text-zinc-600 font-light text-sm">
                  {project.tagline}
                </p>
              </div>

              {/* Specs & Highlights */}
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-zinc-100 font-mono text-xs">
                <div>
                  <span className="text-zinc-400 block">Plot Dimensions</span>
                  <span className="text-black font-semibold">{project.plotSizes}</span>
                </div>
                <div>
                  <span className="text-zinc-400 block">Pricing Label</span>
                  <span className="text-black font-bold">{project.priceRange}</span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs text-zinc-500 font-mono uppercase tracking-wider block">Infrastructure Highlights</span>
                <div className="flex flex-wrap gap-2">
                  {project.highlights.map((h, i) => (
                    <span key={i} className="px-3.5 py-1 rounded-full bg-zinc-50 border border-zinc-200/80 text-zinc-700 text-xs flex items-center space-x-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-black" />
                      <span>{h}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="px-6 py-3 rounded-full bg-black hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 shadow-lg shadow-black/10"
                >
                  <span>Enquire Pricing</span>
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </Link>
                <Link
                  href="/contact"
                  className="px-6 py-3 rounded-full border border-zinc-200 text-zinc-700 hover:text-black hover:border-black font-medium text-xs uppercase tracking-wider transition-all"
                >
                  Download Master Plan
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </BackgroundGrid>
  );
}
