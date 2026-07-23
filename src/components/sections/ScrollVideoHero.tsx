"use client";

import React, { useEffect, useRef, useState } from "react";
import { ShimmerButton } from "@/components/ui/ShimmerButton";
import { Sparkles, ArrowRight, Play, Pause } from "lucide-react";

export function ScrollVideoHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.play().catch(() => {});
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      video.play();
      setIsPlaying(true);
    }
  };

  return (
    <section className="relative w-full h-[85vh] min-h-[580px] bg-black text-white overflow-hidden select-none rounded-3xl my-8 mx-auto max-w-[95%] border border-zinc-200/80 shadow-2xl">
      {/* 60FPS Background Video */}
      <video
        ref={videoRef}
        src="/videos/hero-construction.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60 pointer-events-none" />

      {/* Header Overlay */}
      <div className="absolute top-6 left-8 right-8 flex items-center justify-between z-20">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-serif font-bold text-base">
            <span>SG</span>
          </div>
          <div>
            <span className="text-lg font-serif tracking-wide font-semibold text-white block">SUPRATH GOWDA</span>
            <span className="text-[10px] tracking-widest text-zinc-400 uppercase font-mono">Ultra-Luxury Plotted Enclaves</span>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-4 text-xs font-mono uppercase tracking-wider text-zinc-300">
          <span className="flex items-center space-x-2 text-white">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span>RERA PRM/KA/2026/109</span>
          </span>
          <button
            onClick={togglePlay}
            className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white hover:text-black flex items-center space-x-2 backdrop-blur-md transition-all duration-300"
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{isPlaying ? "Pause Video" : "Play Video"}</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="absolute bottom-12 left-8 md:left-14 z-10 max-w-3xl text-left space-y-4">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-mono uppercase tracking-widest backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Bangalore's Finest Gated Land Layouts</span>
        </div>

        <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tight text-white leading-[1.05]">
          Where Raw Land Becomes <br />
          <span className="text-zinc-300 font-light italic">Generational Legacy</span>
        </h2>

        <p className="text-base text-zinc-300 font-light max-w-xl leading-relaxed">
          Experience 100% underground infrastructure, 60ft asphalted avenues, clear BDA titles, and world-class clubhouse amenities.
        </p>

        <div className="pt-4 flex flex-wrap items-center gap-4">
          <a href="/contact">
            <ShimmerButton>
              <span>Reserve Priority Site Visit</span>
            </ShimmerButton>
          </a>
          <a href="/projects" className="px-6 py-3.5 rounded-full border border-white/30 text-white font-medium text-xs uppercase tracking-wider hover:bg-white hover:text-black backdrop-blur-md transition-all flex items-center space-x-2">
            <span>View Plotted Masterplan</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-6 left-8 right-8 z-20 flex items-center justify-between text-xs font-mono text-zinc-400 border-t border-white/10 pt-4">
        <span>Scroll to explore layouts & interactive masterplan</span>
        <span className="hidden md:inline">60 FPS Smooth Aerial Drone View</span>
      </div>
    </section>
  );
}
