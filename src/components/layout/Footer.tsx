import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Globe, Share2, Compass, MessageSquare } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-900 text-zinc-400 text-sm">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand Col */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
              <span className="text-amber-400 font-serif font-bold text-lg">A</span>
            </div>
            <span className="text-lg font-serif font-bold text-white tracking-wide">AURA LANDMARKS</span>
          </div>
          <p className="text-xs text-zinc-400 font-light leading-relaxed max-w-sm">
            Bangalore's premier plotted development developer creating RERA-approved, luxury infrastructure-backed villa communities. Designed for generational wealth.
          </p>
          <div className="flex items-center space-x-3 text-zinc-400 pt-2">
            <a href="#" className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:text-amber-400 hover:border-amber-500/50 transition-colors">
              <Globe className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:text-amber-400 hover:border-amber-500/50 transition-colors">
              <Share2 className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:text-amber-400 hover:border-amber-500/50 transition-colors">
              <Compass className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:text-amber-400 hover:border-amber-500/50 transition-colors">
              <MessageSquare className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold">Developments</p>
          <ul className="space-y-2 text-xs">
            <li><Link href="/projects" className="hover:text-white transition-colors">Aura Sovereign Enclave</Link></li>
            <li><Link href="/projects" className="hover:text-white transition-colors">The Celestial Estate</Link></li>
            <li><Link href="/projects" className="hover:text-white transition-colors">Aura Crest Meadows</Link></li>
            <li><Link href="/projects" className="hover:text-white transition-colors">Upcoming NRI Corridors</Link></li>
          </ul>
        </div>

        {/* Sitemap */}
        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold">Explore</p>
          <ul className="space-y-2 text-xs">
            <li><Link href="/about" className="hover:text-white transition-colors">About Brand Story</Link></li>
            <li><Link href="/amenities" className="hover:text-white transition-colors">Clubhouse & Amenities</Link></li>
            <li><Link href="/gallery" className="hover:text-white transition-colors">Construction Gallery</Link></li>
            <li><Link href="/blog" className="hover:text-white transition-colors">Real Estate Insights</Link></li>
            <li><Link href="/faqs" className="hover:text-white transition-colors">Buyer & NRI FAQs</Link></li>
            <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold">Headquarters</p>
          <div className="space-y-2 text-xs">
            <p className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>100 Feet Road, Indiranagar, Bengaluru, KA 560038</span>
            </p>
            <p className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <span>+91 8000 000 000</span>
            </p>
            <p className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <span>concierge@auralandmarks.com</span>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-900 py-6 px-6 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-zinc-500 gap-4">
        <p>© 2026 Aura Landmarks Developer Ltd. All Rights Reserved.</p>
        <div className="flex space-x-6">
          <Link href="/privacy" className="hover:text-zinc-300">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-zinc-300">Terms of Service</Link>
          <span>RERA No: PRM/KA/RERA/1251/309/PR/2026</span>
        </div>
      </div>
    </footer>
  );
}
