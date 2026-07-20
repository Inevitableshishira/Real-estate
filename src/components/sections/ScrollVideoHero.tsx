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

    // Ensure 60FPS hardware-accelerated playback without frame skipping
    video.play().catch(() => {
      // autoplay handled
    });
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
    <section className="relative w-full h-[90vh] min-h-[600px] bg-black text-white overflow-hidden select-none">
      {/* 60FPS Smooth Background Video */}
      <video
        ref={videoRef}
        src="/videos/hero-construction.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-80 transition-opacity duration-1000"
      />

      {/* Cinematic Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-black/70 pointer-events-none" />

      {/* Top Header Overlay Bar */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-20">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center backdrop-blur-md">
            <span className="text-amber-400 font-serif font-bold text-lg">A</span>
          </div>
          <div>
            <span className="text-lg font-serif tracking-wide font-semibold text-white block">AURA LANDMARKS</span>
            <span className="text-[10px] tracking-widest text-amber-400/90 uppercase font-sans">Ultra-Luxury Plotted Enclaves</span>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-6 text-xs font-mono uppercase tracking-wider text-zinc-300">
          <span className="flex items-center space-x-1 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>RERA PRM/KA/2026/109</span>
          </span>
          <button
            onClick={togglePlay}
            className="px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-700 text-white hover:text-amber-400 flex items-center space-x-1.5 backdrop-blur-md transition-colors"
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{isPlaying ? "Pause Video" : "Play Video"}</span>
          </button>
        </div>
      </div>

      {/* Hero Central Content */}
      <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-16 z-10 max-w-5xl">
        <div className="space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono uppercase tracking-widest backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Bangalore's Finest Gated Land Layouts</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-white leading-[1.05]">
            Where Raw Land Becomes <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500">
              Generational Legacy
            </span>
          </h1>

          <p className="text-base md:text-xl text-zinc-300 font-light max-w-2xl leading-relaxed">
            Experience 100% underground infrastructure, 60ft asphalted avenues, clear BDA titles, and world-class clubhouse amenities.
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <a href="#contact">
              <ShimmerButton>
                <span>Reserve Priority Site Visit</span>
              </ShimmerButton>
            </a>
            <a href="#projects" className="px-6 py-3.5 rounded-full border border-zinc-700 text-zinc-200 font-medium text-xs uppercase tracking-wider hover:bg-white/10 backdrop-blur-md transition-all flex items-center space-x-2">
              <span>View Plotted Masterplan</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-6 left-6 right-6 z-20 flex items-center justify-between text-xs font-mono text-zinc-400 border-t border-white/10 pt-4">
        <span>Scroll to explore layouts & interactive masterplan</span>
        <div className="hidden md:flex items-center space-x-2">
          <span>60 FPS Smooth Aerial Drone View</span>
        </div>
      </div>
    </section>
  );
}
