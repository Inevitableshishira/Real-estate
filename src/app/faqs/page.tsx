"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HelpCircle, ArrowRight, ChevronDown } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BackgroundGrid } from "@/components/ui/21st-background-grid";

const FAQS = [
  {
    q: "Are all Suprath Gowda plots RERA and BDA/BIAPPA approved?",
    a: "Yes. Every single plot layout released by Suprath Gowda possesses clear BDA, BIAPPA, or local planning authority sanction along with individual RERA registration numbers before open sales commence."
  },
  {
    q: "Can NRIs buy plotted land in India through Suprath Gowda?",
    a: "Absolutely. NRIs holding valid Indian passports or OCI status can seamlessly purchase residential plotted land in India. Our dedicated NRI Legal Cell handles power-of-attorney registration, bank account setup (NRE/NRO), and remote execution."
  },
  {
    q: "What infrastructure is included with plot ownership?",
    a: "Each plot includes pre-routed underground electricity cables, high-speed fiber optic connection, individual water supply line, sewage outlet connected to layout STP, 60ft/40ft wide asphalted roads, LED streetlights, and access to the central clubhouse."
  },
  {
    q: "Are there architectural guidelines for building custom villas?",
    a: "Yes. To maintain high neighborhood aesthetic standard and property valuation growth, Suprath Gowda enforces reasonable setback, height, and facade guidelines while giving you complete freedom for internal floorplan design."
  },
  {
    q: "What is the typical appreciation track record for Suprath Gowda layouts?",
    a: "Historically, Suprath Gowda plotted layouts in North & East Bangalore have demonstrated 18% to 25% CAGR appreciation over 3-5 year horizons due to strategic placement near upcoming metro lines, tech parks, and airport arterial corridors."
  }
];

export default function FaqsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <BackgroundGrid className="py-12 sm:py-16 px-4 sm:px-8 md:px-16 max-w-5xl mx-auto space-y-12 sm:space-y-16">
      <div className="space-y-3 text-center max-w-2xl mx-auto">
        <Badge variant="outline" className="mb-2">Buyer Confidence</Badge>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-black tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-zinc-600 font-light text-sm sm:text-base">
          Clear answers regarding land titles, NRI buying processes, infrastructure, and villa construction.
        </p>
      </div>

      {/* Accordion FAQ Cards */}
      <div className="space-y-4">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <Card key={idx} className="overflow-hidden transition-all duration-300">
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full p-6 text-left flex items-center justify-between space-x-4 focus:outline-none"
              >
                <div className="flex items-center space-x-3 text-black">
                  <HelpCircle className="w-5 h-5 shrink-0 text-black" />
                  <h3 className="text-base sm:text-lg font-serif font-semibold text-black">{faq.q}</h3>
                </div>
                <ChevronDown className={`w-5 h-5 text-zinc-500 transition-transform duration-300 shrink-0 ${isOpen ? "rotate-180 text-black" : ""}`} />
              </button>
              {isOpen && (
                <div className="px-6 pb-6 pt-2 text-zinc-600 text-xs sm:text-sm font-light leading-relaxed pl-12 border-t border-zinc-100">
                  {faq.a}
                </div>
              )}
            </Card>
          );
        })}
      </div>

      <Card className="p-8 bg-zinc-50 border-zinc-200/80 text-center space-y-4 shadow-lg">
        <h3 className="text-xl font-serif font-bold text-black">Have a specific question about a plot?</h3>
        <p className="text-zinc-600 text-xs font-light">Speak directly with our legal & sales team.</p>
        <Link
          href="/contact"
          className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-black hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md"
        >
          <span>Contact Concierge Desk</span>
          <ArrowRight className="w-3.5 h-3.5 text-white" />
        </Link>
      </Card>
    </BackgroundGrid>
  );
}
