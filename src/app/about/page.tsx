import React from "react";
import Link from "next/link";
import { Award, ShieldCheck, Landmark, Users, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="py-16 px-6 md:px-16 max-w-7xl mx-auto space-y-20">
      {/* Hero */}
      <div className="space-y-6 max-w-3xl">
        <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block">The Aura Legacy</span>
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight leading-tight">
          Crafting Plotted Communities for Generational Wealth
        </h1>
        <p className="text-zinc-400 font-light text-lg leading-relaxed">
          Founded on the core principles of transparent land title assurance, world-class underground infrastructure, and eco-sustainable master planning.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { stat: "15+", label: "Delivered Communities" },
          { stat: "100%", label: "RERA Clear Titles" },
          { stat: "2,500+", label: "Delighted Plot Owners" },
          { stat: "₹4,500 Cr+", label: "Portfolio Value" }
        ].map((item, idx) => (
          <div key={idx} className="p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
            <span className="text-4xl md:text-5xl font-serif font-bold text-amber-400 block">{item.stat}</span>
            <span className="text-xs text-zinc-400 font-mono uppercase tracking-wider block">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Vision & Mission */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block">Engineering Philosophy</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">
            Why High-Net-Worth Buyers Choose Aura
          </h2>
          <p className="text-zinc-400 font-light text-base leading-relaxed">
            Unlike conventional developers who sell raw land, Aura Landmarks delivers ready-to-build villa canvases. Every plot comes with pre-routed fiber optic networks, underground sewage treatment, asphalted 60ft arterial roads, and 3-tier security infrastructure.
          </p>

          <div className="space-y-4 pt-2">
            {[
              { icon: ShieldCheck, title: "100% Legal & Forensic Title Checks", desc: "Every land parcel undergoes 30-year retrospective title searches by top legal experts." },
              { icon: Landmark, title: "BDA & RERA Compliance", desc: "Complete regulatory clearances prior to launching any public phase." },
              { icon: Award, title: "Architectural Guidelines", desc: "Enforced setback and elevation standards ensuring neighborhood aesthetic harmony." }
            ].map((feature, i) => (
              <div key={i} className="flex items-start space-x-4 p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80">
                <feature.icon className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
                <div>
                  <h3 className="text-white font-semibold text-sm">{feature.title}</h3>
                  <p className="text-zinc-400 text-xs font-light">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative h-[500px] rounded-3xl overflow-hidden border border-zinc-800">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
            alt="Aura Landmarks Executive"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Leadership & Advisory */}
      <div className="space-y-12">
        <div>
          <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block">Leadership Team</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">Guided by Visionaries</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Vikramaditya Rao", role: "Founder & Managing Director", bio: "20+ years shaping Bangalore's premium residential corridors.", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80" },
            { name: "Ananya Deshmukh", role: "Head of Architecture & Design", bio: "Former Harvard Urban Fellow specializing in sustainable luxury layouts.", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80" },
            { name: "Rajeshwar Hegde", role: "Chief Infrastructure Officer", bio: "Pioneer in modern underground utility grids and smart water management.", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80" }
          ].map((leader, idx) => (
            <div key={idx} className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 space-y-4">
              <div className="h-56 rounded-xl overflow-hidden">
                <img src={leader.img} alt={leader.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-lg font-serif font-bold text-white">{leader.name}</h3>
                <span className="text-xs text-amber-400 font-mono block">{leader.role}</span>
              </div>
              <p className="text-zinc-400 text-xs font-light">{leader.bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="p-12 rounded-3xl bg-gradient-to-r from-amber-500/10 via-zinc-900 to-zinc-950 border border-amber-500/30 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-2">
          <h3 className="text-2xl md:text-3xl font-serif font-bold text-white">Partner with Aura Landmarks</h3>
          <p className="text-zinc-400 text-sm">Schedule a private briefing with our senior portfolio advisors.</p>
        </div>
        <Link
          href="/contact"
          className="px-8 py-3.5 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs uppercase tracking-wider transition-colors flex items-center space-x-2 shrink-0"
        >
          <span>Schedule Private Briefing</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
