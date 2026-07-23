"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Award, MapPin, Building2, Phone, ArrowRight } from "lucide-react";
import { BackgroundGrid } from "./21st-background-grid";

const FEATURES = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-black" />,
    title: "100% Clear Title Assurance",
    description: "Every plot undergoes 30-year retrospective legal audits by senior high court advocates prior to public launch."
  },
  {
    icon: <MapPin className="w-6 h-6 text-black" />,
    title: "Bangalore Arterial Corridors",
    description: "Strategically located near Kempegowda Airport Expressway, Whitefield IT parks, and Outer Ring Road."
  },
  {
    icon: <Building2 className="w-6 h-6 text-black" />,
    title: "Ready-to-Build Canvas",
    description: "Pre-routed water, underground electricity, fiber optics, and sewage connections delivered at plot boundary."
  },
  {
    icon: <Award className="w-6 h-6 text-black" />,
    title: "Architectural Elevation Codes",
    description: "Enforced setback and elevation guidelines ensuring high neighborhood aesthetic and strong CAGR valuation."
  }
];

export function FeatureSection21st() {
  return (
    <BackgroundGrid className="border-t border-zinc-200/80">
      <div className="space-y-16">
        {/* Title */}
        <div className="flex flex-col items-center text-center space-y-4 max-w-3xl mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-zinc-100 border border-zinc-200 flex items-center justify-center text-black shadow-sm">
            <Award className="w-6 h-6" />
          </div>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-500 block font-semibold">21st.dev Feature Standards</span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-black tracking-tight leading-tight">
            Why High-Net-Worth Investors Choose Suprath Gowda
          </h2>
          <p className="text-zinc-600 font-light text-base md:text-lg leading-relaxed">
            Delivering ready-to-build villa canvases engineered for security, luxury lifestyle, and generational asset appreciation.
          </p>
        </div>

        {/* 21st.dev Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {FEATURES.map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -3 }}
              className="flex items-start space-x-5 p-6 rounded-3xl bg-white border border-zinc-200/80 shadow-xl shadow-zinc-900/5 hover:border-black transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-zinc-100 border border-zinc-200 flex items-center justify-center shrink-0">
                {feature.icon}
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-serif font-bold text-black">{feature.title}</h3>
                <p className="text-xs text-zinc-600 font-light leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action Bar */}
        <div className="p-8 rounded-3xl bg-zinc-50 border border-zinc-200/80 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 max-w-5xl mx-auto">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-serif font-bold text-black">Ready to Inspect Masterplan & Plot Availability?</h3>
            <p className="text-xs text-zinc-600 font-light">Schedule a private chauffeur-driven site visit with our portfolio director.</p>
          </div>
          <a
            href="/contact"
            className="px-6 py-3.5 rounded-full bg-black text-white font-bold text-xs uppercase tracking-wider hover:bg-zinc-800 transition-colors flex items-center space-x-2 shrink-0 shadow-lg"
          >
            <span>Book Site Visit Now</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </a>
        </div>
      </div>
    </BackgroundGrid>
  );
}
