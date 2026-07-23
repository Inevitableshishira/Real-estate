"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog } from "@/components/ui/dialog";
import { BackgroundGrid } from "@/components/ui/21st-background-grid";
import { Maximize2 } from "lucide-react";

const GALLERY_ITEMS = [
  { title: "Grand Entrance Plaza", project: "Suprath Sovereign Enclave", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80" },
  { title: "Clubhouse Infinity Deck", project: "The Celestial Estate", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80" },
  { title: "Wide 60ft Asphalted Avenue", project: "Suprath Crest Meadows", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80" },
  { title: "Landscaped Central Park", project: "Suprath Sovereign Enclave", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80" },
  { title: "Underground Cabling Work", project: "The Celestial Estate", img: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=1200&q=80" },
  { title: "Sunset Over Hillside Villa Plots", project: "Suprath Crest Meadows", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80" }
];

export default function GalleryPage() {
  const [activeImage, setActiveImage] = useState<typeof GALLERY_ITEMS[0] | null>(null);

  return (
    <BackgroundGrid className="py-12 sm:py-16 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto space-y-12 sm:space-y-16">
      <div className="space-y-3 max-w-3xl">
        <Badge variant="outline" className="mb-2">Visual Showcase</Badge>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-black tracking-tight">
          Construction & Lifestyle Gallery
        </h1>
        <p className="text-zinc-600 font-light text-sm sm:text-lg leading-relaxed">
          Real photography and site drone footage showcasing ongoing development milestones. Touch any image to inspect in full resolution.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {GALLERY_ITEMS.map((item, idx) => (
          <Card
            key={idx}
            onClick={() => setActiveImage(item)}
            className="group cursor-pointer overflow-hidden space-y-3 p-4 hover:border-black transition-all duration-300"
          >
            <div className="h-64 rounded-2xl overflow-hidden relative">
              <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="p-3 rounded-full bg-white text-black shadow-lg">
                  <Maximize2 className="w-5 h-5" />
                </span>
              </div>
            </div>
            <div className="p-2 space-y-1">
              <Badge variant="secondary">{item.project}</Badge>
              <h3 className="text-base font-serif font-semibold text-black pt-1">{item.title}</h3>
            </div>
          </Card>
        ))}
      </div>

      {/* Lightbox Dialog Modal */}
      <Dialog
        isOpen={!!activeImage}
        onClose={() => setActiveImage(null)}
        title={activeImage?.title || "Site Photo"}
        description={activeImage?.project}
        className="max-w-4xl"
      >
        {activeImage && (
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden h-[60vh] max-h-[500px]">
              <img src={activeImage.img} alt={activeImage.title} className="w-full h-full object-cover" />
            </div>
          </div>
        )}
      </Dialog>
    </BackgroundGrid>
  );
}
