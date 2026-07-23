"use client";

import React from "react";

interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "solid" | "outline" | "ghost";
}

export function ShimmerButton({ children, className = "", variant = "solid", ...props }: ShimmerButtonProps) {
  if (variant === "outline") {
    return (
      <button
        className={`relative inline-flex items-center justify-center px-6 py-3.5 rounded-full font-sans text-xs font-semibold uppercase tracking-wider text-black border border-zinc-300 bg-white hover:bg-zinc-50 hover:border-black transition-all duration-300 backdrop-blur-md shadow-sm group ${className}`}
        {...props}
      >
        <span className="relative z-10 flex items-center space-x-2">{children}</span>
      </button>
    );
  }

  return (
    <button
      className={`relative inline-flex items-center justify-center px-8 py-3.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider text-white bg-black hover:bg-zinc-800 shadow-xl shadow-black/10 hover:shadow-black/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group overflow-hidden ${className}`}
      {...props}
    >
      {/* Shimmer line effect */}
      <div className="absolute inset-0 w-1/2 h-full bg-white/20 skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out" />
      <span className="relative z-10 flex items-center space-x-2">{children}</span>
    </button>
  );
}
