import React from "react";
import { Zap, ShieldAlert, Trees, Waves, Dumbbell, Sparkles, Trophy, Coffee } from "lucide-react";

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
    <div className="py-16 px-6 md:px-16 max-w-7xl mx-auto space-y-16">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block">World-Class Lifestyle</span>
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight">
          Unrivaled Amenities & Infrastructure
        </h1>
        <p className="text-zinc-400 font-light text-lg leading-relaxed">
          Every Aura Landmarks community is built around an expansive luxury clubhouse and private recreational facilities.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {AMENITIES.map((item, idx) => (
          <div key={idx} className="p-8 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-4 hover:border-amber-500/50 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-zinc-950 transition-colors">
              <item.icon className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400/80 block">{item.cat}</span>
            <h3 className="text-xl font-serif font-bold text-white group-hover:text-amber-400 transition-colors">{item.title}</h3>
            <p className="text-zinc-400 text-xs font-light leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
