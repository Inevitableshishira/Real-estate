import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";

const POSTS = [
  {
    slug: "nri-guide-investing-in-bangalore-plotted-developments",
    title: "The NRI Playbook: Evaluating Plotted Land Appreciation in North Bangalore",
    excerpt: "Why institutional capital and non-resident investors are shifting from high-density apartments to Grade-A gated plot layouts near Kempegowda Airport.",
    date: "July 18, 2026",
    author: "Vikramaditya Rao",
    cat: "NRI Investment",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
  },
  {
    slug: "underground-utilities-vs-overhead-wiring-real-estate-value",
    title: "100% Underground Infrastructure: The Invisible Asset Boosting Land Value",
    excerpt: "An architectural deep-dive into concealed high-voltage cables, optic fiber conduits, and automated rainwater grids in modern layouts.",
    date: "July 12, 2026",
    author: "Rajeshwar Hegde",
    cat: "Infrastructure",
    img: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=800&q=80"
  },
  {
    slug: "rera-checklist-for-plot-buyers-in-karnataka",
    title: "2026 Legal Due Diligence: 7 RERA & BDA Checks Before Buying Villa Plots",
    excerpt: "Avoid land dispute pitfalls with our comprehensive 30-year retrospective legal audit checklist.",
    date: "June 29, 2026",
    author: "Legal Advisory Team",
    cat: "Legal & RERA",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
  }
];

export default function BlogPage() {
  return (
    <div className="py-16 px-6 md:px-16 max-w-7xl mx-auto space-y-16">
      <div className="space-y-4 max-w-3xl">
        <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block">Market Intelligence</span>
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight">
          Real Estate Insights & Advisory
        </h1>
        <p className="text-zinc-400 font-light text-lg leading-relaxed">
          Expert analysis on land appreciation, NRI taxation, legal due diligence, and infrastructure corridors.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {POSTS.map((post) => (
          <article key={post.slug} className="group rounded-3xl bg-zinc-900 border border-zinc-800 overflow-hidden flex flex-col justify-between p-6 space-y-6 hover:border-amber-500/50 transition-all">
            <div className="space-y-4">
              <div className="h-52 rounded-2xl overflow-hidden relative">
                <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-zinc-950/80 border border-zinc-700 text-amber-400 text-[10px] font-mono uppercase">
                  {post.cat}
                </span>
              </div>
              <div className="flex items-center space-x-4 text-xs font-mono text-zinc-500">
                <span className="flex items-center space-x-1"><Calendar className="w-3 h-3 text-amber-400" /><span>{post.date}</span></span>
                <span className="flex items-center space-x-1"><User className="w-3 h-3 text-amber-400" /><span>{post.author}</span></span>
              </div>
              <h2 className="text-xl font-serif font-bold text-white group-hover:text-amber-400 transition-colors leading-snug">
                {post.title}
              </h2>
              <p className="text-zinc-400 text-xs font-light leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            </div>

            <Link href={`/blog/${post.slug}`} className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-amber-400 hover:text-white transition-colors">
              <span>Read Full Article</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
