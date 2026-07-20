import React from "react";
import Link from "next/link";
import { HelpCircle, ArrowRight } from "lucide-react";

const FAQS = [
  {
    q: "Are all Aura Landmarks plots RERA and BDA/BIAPPA approved?",
    a: "Yes. Every single plot layout released by Aura Landmarks possesses clear BDA, BIAPPA, or local planning authority sanction along with individual RERA registration numbers before open sales commence."
  },
  {
    q: "Can NRIs buy plotted land in India through Aura Landmarks?",
    a: "Absolutely. NRIs holding valid Indian passports or OCI status can seamlessly purchase residential plotted land in India. Our dedicated NRI Legal Cell handles power-of-attorney registration, bank account setup (NRE/NRO), and remote execution."
  },
  {
    q: "What infrastructure is included with plot ownership?",
    a: "Each plot includes pre-routed underground electricity cables, high-speed fiber optic connection, individual water supply line, sewage outlet connected to layout STP, 60ft/40ft wide asphalted roads, LED streetlights, and access to the central clubhouse."
  },
  {
    q: "Are there architectural guidelines for building custom villas?",
    a: "Yes. To maintain high neighborhood aesthetic standard and property valuation growth, Aura Landmarks enforces reasonable setback, height, and facade guidelines while giving you complete freedom for internal floorplan design."
  },
  {
    q: "What is the typical appreciation track record for Aura layouts?",
    a: "Historically, Aura plotted layouts in North & East Bangalore have demonstrated 18% to 25% CAGR appreciation over 3-5 year horizons due to strategic placement near upcoming metro lines, tech parks, and airport arterial corridors."
  }
];

export default function FaqsPage() {
  return (
    <div className="py-16 px-6 md:px-16 max-w-5xl mx-auto space-y-16">
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block">Buyer Confidence</span>
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-zinc-400 font-light text-base">
          Clear answers regarding land titles, NRI buying processes, infrastructure, and villa construction.
        </p>
      </div>

      <div className="space-y-6">
        {FAQS.map((faq, idx) => (
          <div key={idx} className="p-8 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-3">
            <div className="flex items-center space-x-3 text-amber-400">
              <HelpCircle className="w-5 h-5 shrink-0" />
              <h3 className="text-lg font-serif font-semibold text-white">{faq.q}</h3>
            </div>
            <p className="text-zinc-400 text-sm font-light leading-relaxed pl-8">
              {faq.a}
            </p>
          </div>
        ))}
      </div>

      <div className="p-8 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-center space-y-4">
        <h3 className="text-xl font-serif font-bold text-white">Have a specific question about a plot?</h3>
        <p className="text-zinc-400 text-xs font-light">Speak directly with our legal & sales team.</p>
        <Link
          href="/contact"
          className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs uppercase tracking-wider transition-colors"
        >
          <span>Contact Concierge Desk</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
