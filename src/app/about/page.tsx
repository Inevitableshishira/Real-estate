"use client";

import React from "react";
import Link from "next/link";
import { Award, ShieldCheck, Landmark, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BackgroundGrid } from "@/components/ui/21st-background-grid";

export default function AboutPage() {
  return (
    <BackgroundGrid className="py-12 sm:py-16 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto space-y-16 sm:space-y-20">
      {/* Hero */}
      <div className="space-y-3 max-w-3xl">
        <Badge variant="outline" className="mb-2">The Suprath Gowda Legacy</Badge>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-black tracking-tight leading-tight">
          Crafting Plotted Communities for Generational Wealth
        </h1>
        <p className="text-zinc-600 font-light text-sm sm:text-lg leading-relaxed">
          Founded on the core principles of transparent land title assurance, world-class underground infrastructure, and eco-sustainable master planning.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[
          { stat: "15+", label: "Delivered Communities" },
          { stat: "100%", label: "RERA Clear Titles" },
          { stat: "2,500+", label: "Delighted Plot Owners" },
          { stat: "₹4,500 Cr+", label: "Portfolio Value" }
        ].map((item, idx) => (
          <Card key={idx} className="p-6 sm:p-8 space-y-2 text-center sm:text-left bg-zinc-50 border-zinc-200/80">
            <span className="text-3xl sm:text-5xl font-serif font-bold text-black block">{item.stat}</span>
            <span className="text-[11px] sm:text-xs text-zinc-500 font-mono uppercase tracking-wider block">{item.label}</span>
          </Card>
        ))}
      </div>

      {/* Philosophy Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="space-y-6">
          <Badge variant="secondary">Engineering Philosophy</Badge>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-black">
            Why High-Net-Worth Buyers Choose Suprath Gowda
          </h2>
          <p className="text-zinc-600 font-light text-sm sm:text-base leading-relaxed">
            Unlike conventional developers who sell raw land, Suprath Gowda delivers ready-to-build villa canvases. Every plot comes with pre-routed fiber optic networks, underground sewage treatment, asphalted 60ft arterial roads, and 3-tier security infrastructure.
          </p>

          <div className="space-y-4 pt-2">
            {[
              { icon: ShieldCheck, title: "100% Legal & Forensic Title Checks", desc: "Every land parcel undergoes 30-year retrospective title searches by top legal experts." },
              { icon: Landmark, title: "BDA & RERA Compliance", desc: "Complete regulatory clearances prior to launching any public phase." },
              { icon: Award, title: "Architectural Guidelines", desc: "Enforced setback and elevation standards ensuring neighborhood aesthetic harmony." }
            ].map((feature, i) => (
              <Card key={i} className="p-5 flex items-start space-x-4 bg-zinc-50 border-zinc-200/80">
                <feature.icon className="w-6 h-6 text-black shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-black font-semibold text-sm">{feature.title}</h3>
                  <p className="text-zinc-600 text-xs font-light">{feature.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="relative h-[350px] sm:h-[500px] rounded-3xl overflow-hidden border border-zinc-200 shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
            alt="Suprath Gowda Executive"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Leadership */}
      <div className="space-y-8 sm:space-y-12">
        <div className="space-y-2">
          <Badge variant="outline">Leadership Team</Badge>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-black">Guided by Visionaries</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {[
            { name: "Suprath Gowda", role: "Founder & Managing Director", bio: "20+ years shaping Bangalore's premium residential corridors.", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80" },
            { name: "Ananya Deshmukh", role: "Head of Architecture & Design", bio: "Former Harvard Urban Fellow specializing in sustainable luxury layouts.", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80" },
            { name: "Rajeshwar Hegde", role: "Chief Infrastructure Officer", bio: "Pioneer in modern underground utility grids and smart water management.", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80" }
          ].map((leader, idx) => (
            <Card key={idx} className="p-6 space-y-4">
              <div className="h-52 rounded-2xl overflow-hidden">
                <img src={leader.img} alt={leader.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-lg font-serif font-bold text-black">{leader.name}</h3>
                <span className="text-xs text-zinc-500 font-mono block">{leader.role}</span>
              </div>
              <p className="text-zinc-600 text-xs font-light">{leader.bio}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA */}
      <Card className="p-8 sm:p-12 bg-zinc-50 border-zinc-200/80 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-black">Partner with Suprath Gowda</h3>
          <p className="text-zinc-600 text-sm">Schedule a private briefing with our senior portfolio advisors.</p>
        </div>
        <Link
          href="/contact"
          className="px-8 py-3.5 rounded-full bg-black hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center space-x-2 shrink-0 shadow-lg"
        >
          <span>Schedule Private Briefing</span>
          <ArrowRight className="w-4 h-4 text-white" />
        </Link>
      </Card>
    </BackgroundGrid>
  );
}
