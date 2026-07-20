"use client";

import React from "react";

interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "gold" | "outline" | "ghost";
}

export function ShimmerButton({ children, className = "", variant = "gold", ...props }: ShimmerButtonProps) {
  if (variant === "outline") {
    return (
      <button
        className={`relative inline-flex items-center justify-center px-6 py-3.5 rounded-full font-sans text-xs font-semibold uppercase tracking-wider text-white border border-amber-500/40 bg-zinc-950/80 hover:bg-amber-500/10 hover:border-amber-400 transition-all duration-300 backdrop-blur-md group ${className}`}
        {...props}
      >
        <span className="relative z-10 flex items-center space-x-2">{children}</span>
      </button>
    );
  }

  return (
    <button
      className={`relative inline-flex items-center justify-center px-8 py-3.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider text-zinc-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-xl shadow-amber-500/25 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group overflow-hidden ${className}`}
      {...props}
    >
      {/* Shimmer line effect */}
      <div className="absolute inset-0 w-1/2 h-full bg-white/30 skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out" />
      <span className="relative z-10 flex items-center space-x-2">{children}</span>
    </button>
  );
}
