"use client";

import React from "react";
import { Zap, ShieldAlert, Trees, Waves, Dumbbell, Sparkles, Trophy, Coffee } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BackgroundGrid } from "@/components/ui/21st-background-grid";

const AMENITIES = [
  {
    icon: Waves,
    title: "Temperature-Controlled Infinity Pool",
    desc: "30-meter heated lap pool with sun decks and semi-private cabanas.",
    cat: "Clubhouse"
  },
  {
    icon: Dumbbell,
    title: "Technogym Wellness Center",
    desc: "State-of-the-art fitness center with personal trainers and yoga studio.",
    cat: "Wellness"
  },
  {
    icon: Zap,
    title: "100% Underground Cables & Fiber",
    desc: "Zero unsightly overhead wires. Concealed high-voltage cabling and high-speed fiber.",
    cat: "Infrastructure"
  },
  {
    icon: ShieldAlert,
    title: "3-Tier Biometric Security Grid",
    desc: "ANPR vehicle identification, perimeter infrared sensors, and 24/7 manned security.",
    cat: "Security"
  },
  {
    icon: Trees,
    title: "Curated Botanical Parks",
    desc: "Over 40% open green cover featuring native tree species, jogging tracks, and reflexology paths.",
    cat: "Outdoors"
  },
  {
    icon: Trophy,
    title: "Floodlit Tennis & Basketball Courts",
    desc: "US Open-standard synthetic courts for evening matches and youth coaching.",
    cat: "Sports"
  },
  {
    icon: Coffee,
    title: "Private Resident Lounge & Cafe",
    desc: "Artisanal coffee bar, business center with private meeting suites, and cigar lounge.",
    cat: "Social"
  },
  {
    icon: Sparkles,
    title: "Rainwater & STP Eco Recycling",
    desc: "Zero-discharge water recycling plant for perpetual garden irrigation and conservation.",
    cat: "Sustainability"
  }
];

export default function AmenitiesPage() {
  return (
    <BackgroundGrid className="py-12 sm:py-16 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto space-y-12 sm:space-y-16">
      {/* Header */}
      <div className="space-y-3 max-w-3xl">
        <Badge variant="outline" className="mb-2">World-Class Lifestyle</Badge>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-black tracking-tight">
          Unrivaled Amenities & Infrastructure
        </h1>
        <p className="text-zinc-600 font-light text-sm sm:text-lg leading-relaxed">
          Every Suprath Gowda community is built around an expansive luxury clubhouse and private recreational facilities.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {AMENITIES.map((item, idx) => (
          <Card key={idx} className="p-6 sm:p-8 space-y-4 hover:border-black hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-2xl bg-zinc-100 border border-zinc-200 flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-colors">
              <item.icon className="w-6 h-6" />
            </div>
            <Badge variant="secondary">{item.cat}</Badge>
            <h3 className="text-xl font-serif font-bold text-black group-hover:text-zinc-700 transition-colors">{item.title}</h3>
            <p className="text-zinc-600 text-xs font-light leading-relaxed">{item.desc}</p>
          </Card>
        ))}
      </div>
    </BackgroundGrid>
  );
}
