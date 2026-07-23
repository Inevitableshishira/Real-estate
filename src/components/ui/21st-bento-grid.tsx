"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Zap, Trees, Landmark, Waves, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function BentoGridSection() {
  return (
    <section className="py-24 bg-zinc-950 text-white relative overflow-hidden my-12 rounded-3xl mx-auto max-w-[95%] border border-zinc-800 shadow-2xl">
      {/* 21st.dev Dark Grid Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20 [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:4rem_4rem]" />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 space-y-12">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-400 block font-bold">21st.dev Architecture</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            Generational Infrastructure Standard
          </h2>
          <p className="text-zinc-400 font-light text-base md:text-lg">
            Every plot enclave is built with 100% underground power, fiber optics, clear titles, and international-grade amenities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          <BentoCard
            eyebrow="100% Underground Grid"
            title="Concealed Utilities & Power"
            description="Zero overhead cabling. High-voltage power, fiber optics, water supply, and sewage lines buried underground."
            icon={<Zap className="w-6 h-6 text-white" />}
            image="https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=800&q=80"
            className="lg:col-span-4"
          />
          <BentoCard
            eyebrow="Legal Certainty"
            title="BDA & RERA Clear Titles"
            description="30-year forensic legal search, individual khata certificates, and immediate villa construction clearance."
            icon={<Landmark className="w-6 h-6 text-white" />}
            image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
            className="lg:col-span-2"
          />
          <BentoCard
            eyebrow="Avenue Design"
            title="60ft Asphalted Boulevards"
            description="Heavy-load paved avenues with stormwater drainage channels and LED streetlights."
            icon={<ShieldCheck className="w-6 h-6 text-white" />}
            image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
            className="lg:col-span-2"
          />
          <BentoCard
            eyebrow="Clubhouse Hub"
            title="30,000 sq.ft Amenity Deck"
            description="Heated lap pool, Technogym fitness center, tennis courts, and private resident lounge."
            icon={<Waves className="w-6 h-6 text-white" />}
            image="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
            className="lg:col-span-4"
          />
        </div>
      </div>
    </section>
  );
}

function BentoCard({
  eyebrow,
  title,
  description,
  icon,
  image,
  className,
}: {
  eyebrow: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/90 shadow-xl transition-all duration-300 min-h-[320px]",
        className
      )}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0 opacity-40 group-hover:opacity-50 transition-opacity duration-500">
        <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent z-10" />

      {/* Top Header */}
      <div className="relative z-20 p-6 flex items-center justify-between">
        <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center">
          {icon}
        </div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 bg-black/60 px-3 py-1 rounded-full border border-zinc-800">
          {eyebrow}
        </span>
      </div>

      {/* Bottom Content */}
      <div className="relative z-20 p-6 space-y-2">
        <h3 className="font-serif text-2xl font-bold text-white group-hover:text-zinc-200 transition-colors">
          {title}
        </h3>
        <p className="text-xs font-light text-zinc-300 leading-relaxed max-w-lg">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
