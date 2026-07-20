import { ScrollVideoHero } from "@/components/sections/ScrollVideoHero";
import { InteractiveMasterplanHero } from "@/components/sections/InteractiveMasterplanHero";
import { ShimmerButton } from "@/components/ui/ShimmerButton";
import Link from "next/link";
import { ShieldCheck, MapPin, ArrowUpRight, Zap, CheckCircle2, Trees, Waves } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* 1. Plotted Land Layout Explorer & Masterplan Grid */}
      <InteractiveMasterplanHero />

      {/* 2. GSAP Pinned Scroll Video Hero Timeline */}
      <div className="border-t border-zinc-900">
        <ScrollVideoHero />
      </div>

      {/* 3. Featured Plotted Developments Section */}
      <section id="projects" className="py-24 px-6 md:px-16 bg-zinc-900/60 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block">Portfolio Collection</span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-white">Signature Plotted Enclaves</h2>
            </div>
            <p className="text-zinc-400 max-w-md font-light text-sm md:text-base">
              Explore meticulously planned luxury plotted communities with 100% underground utilities, clubhouses, and green belts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Aura Sovereign Enclave",
                location: "North Bangalore • Devanahalli Airport Corridor",
                area: "1,200 - 4,000 sq.ft Plots",
                price: "Starting ₹1.2 Cr",
                badge: "Phase 1 Ready for Registration",
                img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
              },
              {
                title: "The Celestial Estate",
                location: "East Bangalore • IT Corridor Sarjapur",
                area: "1,500 - 5,000 sq.ft Plots",
                price: "Starting ₹1.8 Cr",
                badge: "Pre-Launch Exclusive",
                img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
              },
              {
                title: "Aura Crest Meadows",
                location: "South Bangalore • Bannerghatta Road",
                area: "2,400 - 6,000 sq.ft Plots",
                price: "Starting ₹2.5 Cr",
                badge: "Ready Construction Villa Plots",
                img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
              }
            ].map((project, idx) => (
              <div key={idx} className="group rounded-3xl bg-zinc-950 border border-zinc-800 overflow-hidden hover:border-amber-500/50 transition-all duration-500 shadow-xl flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.img}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-zinc-950/90 backdrop-blur-md border border-amber-500/40 text-amber-400 text-[10px] font-mono uppercase">
                      {project.badge}
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    <h3 className="text-xl font-serif font-bold text-white group-hover:text-amber-400 transition-colors">
                      {project.title}
                    </h3>
                    <div className="space-y-1 text-xs text-zinc-400 font-mono">
                      <p className="flex items-center space-x-1"><MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" /><span>{project.location}</span></p>
                      <p className="text-zinc-300">📐 {project.area}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-zinc-900 flex items-center justify-between">
                  <span className="text-amber-400 font-serif font-bold text-lg">{project.price}</span>
                  <Link href="/projects">
                    <ShimmerButton variant="outline">
                      <span>Explore</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </ShimmerButton>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Infrastructure Standard vs Competitors Comparison */}
      <section className="py-24 px-6 md:px-16 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block">Quality Benchmark</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white">Engineering Difference</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "100% Underground Grid", desc: "No unsightly power poles or dangling internet cables. Everything is subterranean." },
              { icon: Trees, title: "40% Open Green Space", desc: "Expansive parks, botanical jogging tracks, and reflexology gardens." },
              { icon: Waves, title: "30,000 sq.ft Clubhouse", desc: "Temperature-controlled infinity pool, wellness gym, and tennis courts." }
            ].map((feat, i) => (
              <div key={i} className="p-8 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <feat.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif font-bold text-white">{feat.title}</h3>
                <p className="text-zinc-400 text-xs font-light leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA Banner */}
      <section className="py-16 px-6 md:px-16 bg-zinc-900/40 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto p-12 rounded-3xl bg-gradient-to-r from-amber-500/10 via-zinc-900 to-zinc-950 border border-amber-500/30 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2">
            <h3 className="text-2xl md:text-4xl font-serif font-bold text-white">Ready to Reserve Your Plot?</h3>
            <p className="text-zinc-400 text-sm font-light">Book a luxury chauffeur-driven private site visit with our senior portfolio team.</p>
          </div>
          <Link href="/contact">
            <ShimmerButton>
              <span>Schedule Site Visit Now</span>
            </ShimmerButton>
          </Link>
        </div>
      </section>
    </main>
  );
}
