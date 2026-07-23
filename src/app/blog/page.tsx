"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BackgroundGrid } from "@/components/ui/21st-background-grid";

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
    <BackgroundGrid className="py-12 sm:py-16 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto space-y-12 sm:space-y-16">
      <div className="space-y-3 max-w-3xl">
        <Badge variant="outline" className="mb-2">Market Intelligence</Badge>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-black tracking-tight">
          Real Estate Insights & Advisory
        </h1>
        <p className="text-zinc-600 font-light text-sm sm:text-lg leading-relaxed">
          Expert analysis on land appreciation, NRI taxation, legal due diligence, and infrastructure corridors.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {POSTS.map((post) => (
          <Card key={post.slug} className="group overflow-hidden flex flex-col justify-between p-6 space-y-6 hover:border-black transition-all">
            <div className="space-y-4">
              <div className="h-52 rounded-2xl overflow-hidden relative">
                <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3">
                  <Badge variant="luxury">{post.cat}</Badge>
                </div>
              </div>
              <div className="flex items-center space-x-4 text-xs font-mono text-zinc-500">
                <span className="flex items-center space-x-1"><Calendar className="w-3 h-3 text-black" /><span>{post.date}</span></span>
                <span className="flex items-center space-x-1"><User className="w-3 h-3 text-black" /><span>{post.author}</span></span>
              </div>
              <h2 className="text-xl font-serif font-bold text-black group-hover:text-zinc-700 transition-colors leading-snug">
                {post.title}
              </h2>
              <p className="text-zinc-600 text-xs font-light leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            </div>

            <Link href={`/blog/${post.slug}`} className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-black hover:text-zinc-600 transition-colors pt-2">
              <span>Read Full Article</span>
              <ArrowRight className="w-3.5 h-3.5 text-black" />
            </Link>
          </Card>
        ))}
      </div>
    </BackgroundGrid>
  );
}
