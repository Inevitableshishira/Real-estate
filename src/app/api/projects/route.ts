import { NextResponse } from "next/server";

const PROJECTS = [
  {
    id: "suprath-sovereign-enclave",
    title: "Suprath Sovereign Enclave",
    tagline: "Ultra-luxury gated enclave near Kempegowda International Airport",
    location: "North Bangalore • Devanahalli",
    plotSizes: "1,200 - 4,000 sq.ft",
    priceRange: "Starting ₹1.08 Cr*",
    status: "Ready for Registration",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    reraNo: "PRM/KA/RERA/1251/309/PR/2026",
  },
  {
    id: "the-celestial-estate",
    title: "The Celestial Estate",
    tagline: "Eco-centric luxury plotted enclave along the IT Tech Corridor",
    location: "East Bangalore • Sarjapur - Whitefield Road",
    plotSizes: "1,500 - 5,000 sq.ft",
    priceRange: "Starting ₹1.35 Cr*",
    status: "Pre-Launch Privilege",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
    reraNo: "PRM/KA/RERA/1251/309/PR/2026-B",
  },
  {
    id: "suprath-crest-meadows",
    title: "Suprath Crest Meadows",
    tagline: "High-elevation hillside luxury plots overlooking Bannerghatta Reserve",
    location: "South Bangalore • Bannerghatta Main Road",
    plotSizes: "2,400 - 6,000 sq.ft",
    priceRange: "Starting ₹2.16 Cr*",
    status: "Immediate Handover",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
    reraNo: "PRM/KA/RERA/1251/309/PR/2026-C",
  },
];

export async function GET() {
  return NextResponse.json({
    success: true,
    developer: "Suprath Gowda Developers Ltd.",
    totalProjects: PROJECTS.length,
    projects: PROJECTS,
  });
}
