"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface BackgroundGridProps {
  children?: React.ReactNode;
  className?: string;
  pattern?: "grid" | "dots" | "cross";
}

export function BackgroundGrid({
  children,
  className,
  pattern = "grid",
}: BackgroundGridProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-white text-black py-20 px-6",
        className
      )}
    >
      {/* 21st.dev Grid Background Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.035] [background-image:linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] [background-size:4rem_4rem]" />
      <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white pointer-events-none" />

      {/* Subtle Glow Spheres */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-zinc-200/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-zinc-300/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">{children}</div>
    </div>
  );
}
