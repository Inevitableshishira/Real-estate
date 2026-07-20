import React from "react";

const GALLERY_ITEMS = [
  { title: "Grand Entrance Plaza", project: "Aura Sovereign Enclave", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" },
  { title: "Clubhouse Infinity Deck", project: "The Celestial Estate", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80" },
  { title: "Wide 60ft Asphalted Avenue", project: "Aura Crest Meadows", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80" },
  { title: "Landscaped Central Park", project: "Aura Sovereign Enclave", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80" },
  { title: "Underground Cabling Work", project: "The Celestial Estate", img: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=800&q=80" },
  { title: "Sunset Over Hillside Villa Plots", project: "Aura Crest Meadows", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80" }
];

export default function GalleryPage() {
  return (
    <div className="py-16 px-6 md:px-16 max-w-7xl mx-auto space-y-16">
      <div className="space-y-4 max-w-3xl">
        <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block">Visual Showcase</span>
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight">
          Construction & Lifestyle Gallery
        </h1>
        <p className="text-zinc-400 font-light text-lg leading-relaxed">
          Real photography and site drone footage showcasing ongoing development milestones.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {GALLERY_ITEMS.map((item, idx) => (
          <div key={idx} className="group rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden space-y-3 p-4">
            <div className="h-64 rounded-xl overflow-hidden relative">
              <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-2 space-y-1">
              <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider block">{item.project}</span>
              <h3 className="text-base font-serif font-semibold text-white">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
