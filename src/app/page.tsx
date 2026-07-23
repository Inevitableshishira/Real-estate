import { ScrollVideoHero } from "@/components/sections/ScrollVideoHero";
import { InteractiveMasterplanHero } from "@/components/sections/InteractiveMasterplanHero";
import SmoothScrollHero from "@/components/SmoothScrollHero";
import { ShimmerButton } from "@/components/ui/ShimmerButton";
import Link from "next/link";
import { ArrowUpRight, Zap, Trees, Waves } from "lucide-react";
import { TextReveal, ScrollReveal, StaggerReveal, StaggerItem, Counter } from "@/lib/animations";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white selection:bg-amber-500 selection:text-black">
      {/* 1. Open Design Architectural Parallax & Smooth Scroll Hero */}
      <SmoothScrollHero />

      {/* 2. Interactive Plotted Land Layout Explorer & Masterplan Grid */}
      <div className="border-t border-zinc-900">
        <InteractiveMasterplanHero />
      </div>

      {/* 3. Smooth Video Hero Timeline */}
      <div className="border-t border-zinc-900">
        <ScrollVideoHero />
      </div>

      {/* 4. Heritage Impact Statistics */}
      <section className="py-20 px-6 md:px-16 bg-zinc-900/40 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <StaggerReveal className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { val: 50, suffix: " Mn+", label: "Sq. Ft. Plotted & Developed" },
              { val: 24000, suffix: "+", label: "Plots & Homes Handed Over" },
              { val: 700, suffix: "+", label: "Acres of Curated Land" },
              { val: 20, suffix: "+", label: "Years of Trust & Legal Assurance" },
            ].map((stat, i) => (
              <StaggerItem key={i} className="space-y-2">
                <div className="text-3xl md:text-5xl font-serif font-bold text-amber-400">
                  <Counter value={stat.val} suffix={stat.suffix} />
                </div>
                <p className="text-xs font-mono text-zinc-400 uppercase tracking-widest">{stat.label}</p>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* 5. Infrastructure Standard & Engineering Benchmark */}
      <section className="py-24 px-6 md:px-16 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto space-y-12">
          <TextReveal className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block">Quality Benchmark</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white">Engineering Difference</h2>
          </TextReveal>

          <StaggerReveal className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "100% Underground Grid", desc: "No unsightly power poles or dangling internet cables. Everything is subterranean with fiber-to-plot." },
              { icon: Trees, title: "40% Open Green Space", desc: "Expansive parks, botanical jogging tracks, reflexology gardens, and native woodland belts." },
              { icon: Waves, title: "30,000 sq.ft Clubhouse", desc: "Temperature-controlled infinity pool, wellness spa, tennis courts, and private banquets." }
            ].map((feat, i) => (
              <StaggerItem key={i}>
                <div className="p-8 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-4 hover:border-amber-500/40 transition-all duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <feat.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-white">{feat.title}</h3>
                  <p className="text-zinc-400 text-xs font-light leading-relaxed">{feat.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* 6. CTA Banner */}
      <ScrollReveal className="py-16 px-6 md:px-16 bg-zinc-900/40 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto p-12 rounded-3xl bg-gradient-to-r from-amber-500/10 via-zinc-900 to-zinc-950 border border-amber-500/30 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2">
            <h3 className="text-2xl md:text-4xl font-serif font-bold text-white">Ready to Reserve Your Plot?</h3>
            <p className="text-zinc-400 text-sm font-light">Book a luxury chauffeur-driven private site visit with our senior portfolio team.</p>
          </div>
          <Link href="/contact">
            <ShimmerButton>
              <span>Schedule Site Visit Now</span>
              <ArrowUpRight className="w-4 h-4 ml-2 inline" />
            </ShimmerButton>
          </Link>
        </div>
      </ScrollReveal>
    </main>
  );
}
