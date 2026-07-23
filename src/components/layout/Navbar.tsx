"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, ArrowRight, Menu, Home, Building2, Trees, Image as ImageIcon, Info, MessageSquare } from "lucide-react";
import { NavBar } from "@/components/ui/tubelight-navbar";
import { Sheet } from "@/components/ui/sheet";

const NAV_ITEMS = [
  { name: "Home", url: "/", icon: Home },
  { name: "Projects", url: "/projects", icon: Building2 },
  { name: "Amenities", url: "/amenities", icon: Trees },
  { name: "Gallery", url: "/gallery", icon: ImageIcon },
  { name: "About", url: "/about", icon: Info },
  { name: "Contact", url: "/contact", icon: MessageSquare },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-xl border-b border-zinc-200/80 shadow-sm transition-all duration-300">
        <div className="w-full px-4 sm:px-10 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center space-x-3 group shrink-0">
            <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-serif font-bold text-base transition-transform group-hover:scale-105 shadow-md shadow-black/10">
              <span>SG</span>
            </div>
            <div>
              <span className="text-lg sm:text-xl font-serif font-bold tracking-tight text-black block leading-tight">SUPRATH GOWDA</span>
              <span className="text-[8px] sm:text-[9px] tracking-widest text-zinc-500 uppercase block font-mono">Ultra-Luxury Plotted Enclaves</span>
            </div>
          </Link>

          {/* Right Header Controls (Desktop Phone & CTA + Mobile Hamburger) */}
          <div className="flex items-center space-x-3 sm:space-x-5 shrink-0">
            <a href="tel:+918000000000" className="hidden lg:flex items-center space-x-2 text-xs font-mono text-zinc-600 hover:text-black transition-colors">
              <Phone className="w-3.5 h-3.5 text-black" />
              <span>+91 8000 000 000</span>
            </a>

            <Link
              href="/contact"
              className="hidden sm:flex px-5 py-2.5 rounded-full bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-wider transition-all items-center space-x-2 shadow-lg shadow-black/10"
            >
              <span>Book Visit</span>
              <ArrowRight className="w-3.5 h-3.5 text-white" />
            </Link>

            {/* Mobile Drawer Trigger (Visible on screens < 768px) */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden w-10 h-10 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors"
              aria-label="Toggle Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Tubelight Floating Nav (Visible on Medium+ Screens) */}
      <div className="hidden md:block">
        <NavBar items={NAV_ITEMS} />
      </div>

      {/* Mobile Drawer Sheet */}
      <Sheet
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        title="SUPRATH GOWDA"
        side="right"
      >
        <div className="space-y-6 pt-4">
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">Navigation Menu</span>
            <nav className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.name}
                  href={item.url}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-3 px-4 py-3.5 rounded-2xl hover:bg-zinc-100 text-black font-serif font-bold text-lg transition-colors"
                >
                  <item.icon className="w-5 h-5 text-black" />
                  <span>{item.name}</span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-zinc-100 space-y-4">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3.5 rounded-full bg-black text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center space-x-2 shadow-lg"
            >
              <span>Book Priority Visit</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </Link>

            <div className="text-center text-xs font-mono text-zinc-500 pt-2">
              <span>+91 8000 000 000</span>
              <br />
              <span>concierge@suprathgowda.com</span>
            </div>
          </div>
        </div>
      </Sheet>
    </>
  );
}
