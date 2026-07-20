"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, CheckCircle, Send } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-16 px-6 md:px-16 max-w-7xl mx-auto space-y-16">
      <div className="space-y-4 max-w-3xl">
        <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block">Private Advisory</span>
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight">
          Schedule a Private Site Visit
        </h1>
        <p className="text-zinc-400 font-light text-lg leading-relaxed">
          Request a luxury chauffeur-driven site visit or speak with our NRI investment concierge.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Form */}
        <div className="lg:col-span-7 p-8 md:p-12 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-6">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle className="w-16 h-16 text-amber-400 mx-auto" />
              <h2 className="text-2xl font-serif font-bold text-white">Enquiry Received Successfully</h2>
              <p className="text-zinc-400 text-sm font-light max-w-md mx-auto">
                Thank you. Our senior portfolio director will contact you within 2 business hours with project brochures and site visit availability.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-6 py-2.5 rounded-full border border-zinc-700 text-xs text-zinc-300 hover:text-white"
              >
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-white">Contact Portfolio Concierge</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-zinc-400 uppercase">Full Name *</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Rajesh Sharma"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-zinc-400 uppercase">Phone Number *</label>
                  <input
                    required
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-zinc-400 uppercase">Email Address *</label>
                  <input
                    required
                    type="email"
                    placeholder="rajesh@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-zinc-400 uppercase">Interested Project</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-amber-500">
                    <option value="aura-sovereign">Aura Sovereign Enclave (Airport Corridor)</option>
                    <option value="celestial-estate">The Celestial Estate (Sarjapur / IT Corridor)</option>
                    <option value="crest-meadows">Aura Crest Meadows (Bannerghatta Hillside)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-zinc-400 uppercase">Message or Requirements</label>
                <textarea
                  rows={4}
                  placeholder="Mention preferred plot size, expected timeline, or NRI assistance required..."
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center space-x-2 shadow-xl shadow-amber-500/20"
              >
                <Send className="w-4 h-4" />
                <span>Submit Request for Private Visit</span>
              </button>
            </form>
          )}
        </div>

        {/* Info Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="p-8 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-6">
            <h3 className="text-xl font-serif font-bold text-white">Experience Centre & HQ</h3>

            <div className="space-y-4 text-sm font-light">
              <div className="flex items-start space-x-3 text-zinc-300">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white font-medium">Aura Experience Lounge</strong>
                  <span>100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038</span>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-zinc-300">
                <Phone className="w-5 h-5 text-amber-400 shrink-0" />
                <span>+91 8000 000 000 / +91 80 4444 5555</span>
              </div>

              <div className="flex items-center space-x-3 text-zinc-300">
                <Mail className="w-5 h-5 text-amber-400 shrink-0" />
                <span>concierge@auralandmarks.com</span>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-amber-500/10 border border-amber-500/30 space-y-3">
            <span className="text-xs font-mono text-amber-400 uppercase tracking-wider block font-semibold">NRI Priority Desk</span>
            <p className="text-xs text-zinc-300 leading-relaxed font-light">
              Our specialized NRI Desk assists international buyers with virtual 4K video walkthroughs, legal power of attorney execution, and NRE banking setups.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
