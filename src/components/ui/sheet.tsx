"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  side?: "left" | "right" | "bottom";
}

export function Sheet({ isOpen, onClose, title, children, side = "right" }: SheetProps) {
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sideClasses = {
    right: "right-0 top-0 bottom-0 w-full sm:w-96 border-l",
    left: "left-0 top-0 bottom-0 w-full sm:w-96 border-r",
    bottom: "bottom-0 left-0 right-0 max-h-[85vh] rounded-t-3xl border-t",
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
      />

      {/* Content Sheet */}
      <div
        className={cn(
          "fixed bg-white text-black p-6 shadow-2xl z-50 flex flex-col justify-between transition-transform duration-300 animate-in slide-in-from-right",
          sideClasses[side]
        )}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
            {title ? (
              <span className="font-serif font-bold text-lg text-black">{title}</span>
            ) : (
              <div />
            )}
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600 hover:text-black hover:bg-zinc-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div>{children}</div>
        </div>
      </div>
    </div>
  );
}
