import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Globe, Share2, Compass, MessageSquare } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-zinc-50 border-t border-zinc-200/80 text-zinc-600 text-sm">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand Col */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-serif font-bold text-base">
              <span>SG</span>
            </div>
            <span className="text-xl font-serif font-bold text-black tracking-wide">SUPRATH GOWDA</span>
          </div>
          <p className="text-xs text-zinc-600 font-light leading-relaxed max-w-sm">
            Bangalore's premier plotted development developer creating RERA-approved, luxury infrastructure-backed villa communities. Designed for generational wealth.
          </p>
          <div className="flex items-center space-x-3 text-zinc-600 pt-2">
            <a href="#" className="w-9 h-9 rounded-full bg-white border border-zinc-200 flex items-center justify-center hover:text-black hover:border-black transition-colors shadow-sm">
              <Globe className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-white border border-zinc-200 flex items-center justify-center hover:text-black hover:border-black transition-colors shadow-sm">
              <Share2 className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-white border border-zinc-200 flex items-center justify-center hover:text-black hover:border-black transition-colors shadow-sm">
              <Compass className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-white border border-zinc-200 flex items-center justify-center hover:text-black hover:border-black transition-colors shadow-sm">
              <MessageSquare className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-black font-semibold">Developments</p>
          <ul className="space-y-2 text-xs">
            <li><Link href="/projects" className="hover:text-black transition-colors">Suprath Sovereign Enclave</Link></li>
            <li><Link href="/projects" className="hover:text-black transition-colors">The Celestial Estate</Link></li>
            <li><Link href="/projects" className="hover:text-black transition-colors">Suprath Crest Meadows</Link></li>
            <li><Link href="/projects" className="hover:text-black transition-colors">Upcoming NRI Corridors</Link></li>
          </ul>
        </div>

        {/* Sitemap */}
        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-black font-semibold">Explore</p>
          <ul className="space-y-2 text-xs">
            <li><Link href="/about" className="hover:text-black transition-colors">About Brand Story</Link></li>
            <li><Link href="/amenities" className="hover:text-black transition-colors">Clubhouse & Amenities</Link></li>
            <li><Link href="/gallery" className="hover:text-black transition-colors">Construction Gallery</Link></li>
            <li><Link href="/blog" className="hover:text-black transition-colors">Real Estate Insights</Link></li>
            <li><Link href="/faqs" className="hover:text-black transition-colors">Buyer & NRI FAQs</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-black font-semibold">Headquarters</p>
          <div className="space-y-2.5 text-xs">
            <p className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 text-black shrink-0 mt-0.5" />
              <span>100 Feet Road, Indiranagar, Bengaluru, KA 560038</span>
            </p>
            <p className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-black shrink-0" />
              <span>+91 8000 000 000</span>
            </p>
            <p className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-black shrink-0" />
              <span>concierge@suprathgowda.com</span>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-200/80 py-6 px-6 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-zinc-500 gap-4">
        <p>© 2026 Suprath Gowda Developers Ltd. All Rights Reserved.</p>
        <div className="flex space-x-6">
          <Link href="/privacy" className="hover:text-black">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-black">Terms of Service</Link>
          <span>RERA No: PRM/KA/RERA/1251/309/PR/2026</span>
        </div>
      </div>
    </footer>
  );
}
