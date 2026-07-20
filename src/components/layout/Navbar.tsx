"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ArrowRight } from "lucide-react";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "About Us", href: "/about" },
  { name: "Amenities", href: "/amenities" },
  { name: "Gallery", href: "/gallery" },
  { name: "Insights", href: "/blog" },
  { name: "FAQs", href: "/faqs" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/60">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center group-hover:bg-amber-500 transition-colors">
            <span className="text-amber-400 group-hover:text-zinc-950 font-serif font-bold text-xl transition-colors">A</span>
          </div>
          <div>
            <span className="text-xl font-serif font-bold tracking-tight text-white block">AURA LANDMARKS</span>
            <span className="text-[9px] tracking-widest text-amber-400/90 uppercase block -mt-1 font-mono">Ultra-Luxury Plotted Enclaves</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-8">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs uppercase tracking-wider font-medium transition-colors ${
                  isActive ? "text-amber-400 font-semibold" : "text-zinc-300 hover:text-amber-400"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          <a href="tel:+918000000000" className="flex items-center space-x-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors">
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span>+91 8000 000 000</span>
          </a>
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-semibold uppercase tracking-wider transition-all flex items-center space-x-1.5 shadow-lg shadow-amber-500/20"
          >
            <span>Book Visit</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/admin"
            className="px-3 py-2 rounded-full border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 text-xs font-mono transition-colors"
          >
            Admin
          </Link>
        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-zinc-300 hover:text-white focus:outline-none"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-zinc-950 border-b border-zinc-800 px-6 py-6 space-y-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-sm uppercase tracking-wider text-zinc-300 hover:text-amber-400 py-1"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-zinc-900 flex flex-col space-y-3">
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="w-full py-3 text-center rounded-full bg-amber-500 text-zinc-950 font-semibold text-xs uppercase tracking-wider"
            >
              Book Site Visit
            </Link>
            <Link
              href="/admin"
              onClick={() => setIsOpen(false)}
              className="w-full py-2.5 text-center rounded-full border border-zinc-800 text-zinc-400 text-xs font-mono"
            >
              Admin CMS Dashboard
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
