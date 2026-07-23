"use client";

import React, { useState, useEffect } from "react";
import { ShimmerButton } from "@/components/ui/ShimmerButton";
import { Dialog } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Compass, ShieldCheck, MapPin, Layers, PhoneCall, Sparkles, Lock, CheckCircle2 } from "lucide-react";

interface Plot {
  id: string;
  number: string;
  size: string;
  dimensions: string;
  facing: string;
  price: string;
  status: "Available" | "Reserved" | "Sold";
  category: "Standard" | "Corner Premium" | "Park Facing";
}

const INITIAL_PLOTS: Plot[] = [
  { id: "101", number: "Plot 101", size: "1,200 sq.ft", dimensions: "30' x 40'", facing: "East Facing", price: "₹1.08 Cr", status: "Available", category: "Standard" },
  { id: "102", number: "Plot 102", size: "1,500 sq.ft", dimensions: "30' x 50'", facing: "North Facing", price: "₹1.35 Cr", status: "Available", category: "Standard" },
  { id: "103", number: "Plot 103", size: "2,400 sq.ft", dimensions: "40' x 60'", facing: "East Corner", price: "₹2.28 Cr", status: "Reserved", category: "Corner Premium" },
  { id: "104", number: "Plot 104", size: "2,400 sq.ft", dimensions: "40' x 60'", facing: "North Facing", price: "₹2.16 Cr", status: "Available", category: "Park Facing" },
  { id: "105", number: "Plot 105", size: "4,000 sq.ft", dimensions: "50' x 80'", facing: "East Facing", price: "₹3.80 Cr", status: "Available", category: "Corner Premium" },
  { id: "106", number: "Plot 106", size: "1,200 sq.ft", dimensions: "30' x 40'", facing: "West Facing", price: "₹1.02 Cr", status: "Sold", category: "Standard" },
  { id: "107", number: "Plot 107", size: "1,500 sq.ft", dimensions: "30' x 50'", facing: "East Facing", price: "₹1.38 Cr", status: "Available", category: "Park Facing" },
  { id: "108", number: "Plot 108", size: "3,000 sq.ft", dimensions: "50' x 60'", facing: "North East Corner", price: "₹2.85 Cr", status: "Available", category: "Corner Premium" },
];

export function InteractiveMasterplanHero() {
  const [plots, setPlots] = useState<Plot[]>(INITIAL_PLOTS);
  const [selectedPlot, setSelectedPlot] = useState<Plot>(INITIAL_PLOTS[0]);
  const [filterCategory, setFilterCategory] = useState<string>("All");
  const [modalOpen, setModalOpen] = useState(false);

  // Form State for Plot Hold
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [holdSuccess, setHoldSuccess] = useState<string | null>(null);
  const [holdError, setHoldError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/masterplan")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.plots) {
          setPlots(data.plots);
          if (data.plots.length > 0) setSelectedPlot(data.plots[0]);
        }
      })
      .catch(() => {});
  }, []);

  const handlePlotHoldSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setHoldError(null);
    setHoldSuccess(null);

    try {
      const res = await fetch("/api/masterplan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plotId: selectedPlot.id,
          plotNumber: selectedPlot.number,
          buyerName,
          buyerPhone,
          buyerEmail,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setHoldError(data.error || "Failed to reserve plot. Please try again.");
      } else {
        setHoldSuccess(data.message);
        setPlots((prev) =>
          prev.map((p) => (p.id === selectedPlot.id ? { ...p, status: "Reserved" } : p))
        );
        setSelectedPlot((prev) => ({ ...prev, status: "Reserved" }));
      }
    } catch (err) {
      setHoldError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const filteredPlots = plots.filter((plot) => {
    if (filterCategory === "All") return true;
    if (filterCategory === "Available") return plot.status === "Available";
    if (filterCategory === "Corner") return plot.category === "Corner Premium";
    return true;
  });

  return (
    <section className="relative w-full bg-zinc-50 text-black py-16 md:py-24 px-4 sm:px-8 md:px-16 overflow-hidden border-b border-zinc-200/80">
      <div className="max-w-7xl mx-auto space-y-12 md:space-y-16 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 border-b border-zinc-200 pb-8 md:pb-12">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white border border-zinc-200 shadow-sm text-zinc-700 text-xs font-mono uppercase tracking-widest font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-black" />
              <span>Interactive Plotted Masterplan Inspector</span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-black tracking-tight leading-tight">
              Suprath Sovereign <span className="text-zinc-600 font-normal italic">Plotted Enclave</span>
            </h1>
            <p className="text-zinc-600 font-light text-sm sm:text-base leading-relaxed">
              Explore Bangalore's finest BDA/RERA-approved villa plot layout. Touch or click any plot boundary to inspect dimensions, facing, pricing, and live backend reservation locks.
            </p>
          </div>

          <div className="flex flex-col space-y-3 shrink-0">
            <ShimmerButton onClick={() => window.location.href = "/contact"}>
              <PhoneCall className="w-4 h-4 text-white" />
              <span>Book Priority Plot Selection</span>
            </ShimmerButton>
            <span className="text-[11px] font-mono text-zinc-500 text-center">Devanahalli Airport Corridor • RERA PRM/KA/2026/109</span>
          </div>
        </div>

        {/* Masterplan Inspector & Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Masterplan Grid View */}
          <div className="lg:col-span-8 rounded-3xl bg-white border border-zinc-200/80 p-4 sm:p-6 space-y-6 shadow-xl shadow-zinc-900/5 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 pb-4">
              <div className="flex items-center space-x-2">
                <Layers className="w-4 h-4 text-black" />
                <span className="text-xs font-serif font-bold text-black uppercase tracking-wider">Aerial Layout Grid</span>
              </div>

              {/* Filter Pills */}
              <div className="flex items-center space-x-2 overflow-x-auto pb-1 sm:pb-0">
                {["All", "Available", "Corner"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all whitespace-nowrap ${
                      filterCategory === cat
                        ? "bg-black text-white font-bold shadow-md"
                        : "bg-zinc-100 text-zinc-600 hover:text-black hover:bg-zinc-200"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Plotted Layout Canvas */}
            <div className="relative w-full min-h-[380px] rounded-2xl bg-zinc-900 text-white border border-zinc-800 p-4 sm:p-6 flex flex-col justify-between shadow-inner">
              <div className="text-center py-1 rounded-full bg-zinc-800 border border-zinc-700 text-[10px] font-mono text-zinc-300 mb-4">
                60FT MAIN ARTERIAL BOULEVARD
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-auto">
                {filteredPlots.map((plot) => {
                  const isSelected = selectedPlot.id === plot.id;
                  const isAvailable = plot.status === "Available";
                  const isReserved = plot.status === "Reserved";

                  return (
                    <button
                      key={plot.id}
                      onClick={() => setSelectedPlot(plot)}
                      className={`p-3.5 sm:p-4 rounded-xl border text-left transition-all duration-300 flex flex-col justify-between relative overflow-hidden group ${
                        isSelected
                          ? "bg-white text-black border-white shadow-xl scale-[1.03]"
                          : isAvailable
                          ? "bg-zinc-900 border-zinc-700 hover:border-white hover:bg-zinc-800 text-white"
                          : isReserved
                          ? "bg-zinc-950 border-zinc-800 opacity-60 text-zinc-400"
                          : "bg-black border-zinc-900 opacity-30 cursor-not-allowed text-zinc-500"
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className={`text-xs font-mono font-bold ${isSelected ? "text-black" : "text-zinc-200"}`}>
                          {plot.number}
                        </span>
                        <span className={`w-2.5 h-2.5 rounded-full ${isSelected ? "bg-black" : isAvailable ? "bg-emerald-400" : isReserved ? "bg-amber-400" : "bg-zinc-700"}`} />
                      </div>

                      <div className="mt-3 space-y-0.5">
                        <span className={`text-[10px] font-mono block ${isSelected ? "text-zinc-600" : "text-zinc-400"}`}>{plot.dimensions}</span>
                        <span className={`text-xs font-semibold block ${isSelected ? "text-black font-bold" : "text-white"}`}>{plot.price}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-zinc-400 pt-4 border-t border-zinc-800 mt-4">
                <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /><span>Available Plot</span></span>
                <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-400" /><span>Reserved</span></span>
                <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-zinc-700" /><span>Registered/Sold</span></span>
              </div>
            </div>
          </div>

          {/* Plot Details Card */}
          <div className="lg:col-span-4 rounded-3xl bg-white border border-zinc-200/80 p-6 space-y-6 shadow-xl shadow-zinc-900/5">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">Plot Inspection</span>
              <h3 className="text-2xl font-serif font-bold text-black">{selectedPlot.number}</h3>
            </div>

            <div className="space-y-3 divide-y divide-zinc-100 text-xs font-mono">
              <div className="pt-2 flex justify-between">
                <span className="text-zinc-500">Dimensions:</span>
                <span className="text-black font-semibold">{selectedPlot.dimensions} ({selectedPlot.size})</span>
              </div>
              <div className="pt-3 flex justify-between">
                <span className="text-zinc-500">Orientation:</span>
                <span className="text-black font-semibold">{selectedPlot.facing}</span>
              </div>
              <div className="pt-3 flex justify-between">
                <span className="text-zinc-500">Category:</span>
                <span className="text-black font-semibold">{selectedPlot.category}</span>
              </div>
              <div className="pt-3 flex justify-between items-center">
                <span className="text-zinc-500">Status:</span>
                <Badge
                  variant={
                    selectedPlot.status === "Available"
                      ? "available"
                      : selectedPlot.status === "Reserved"
                      ? "reserved"
                      : "sold"
                  }
                >
                  {selectedPlot.status}
                </Badge>
              </div>
              <div className="pt-3 flex justify-between items-center">
                <span className="text-zinc-500">Investment Price:</span>
                <span className="text-2xl font-serif font-bold text-black">{selectedPlot.price}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/80 space-y-2 text-xs font-light text-zinc-600">
              <p className="flex items-center space-x-1.5 text-black font-medium">
                <ShieldCheck className="w-4 h-4 text-black shrink-0" />
                <span>Immediate Khata & Villa Registration</span>
              </p>
              <p>Pre-connected underground electricity line, water meter, and fiber optic connection at plot boundary.</p>
            </div>

            {selectedPlot.status === "Available" ? (
              <ShimmerButton onClick={() => setModalOpen(true)} className="w-full">
                <Lock className="w-4 h-4 text-white" />
                <span>Hold {selectedPlot.number} via Backend</span>
              </ShimmerButton>
            ) : (
              <button disabled className="w-full py-3.5 rounded-full bg-zinc-200 text-zinc-500 font-bold text-xs uppercase cursor-not-allowed">
                Plot {selectedPlot.status}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Plot Hold Modal Dialog */}
      <Dialog
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={`Lock Reservation for ${selectedPlot.number}`}
        description={`Secure ${selectedPlot.dimensions} (${selectedPlot.price}) for 48 hours.`}
      >
        {holdSuccess ? (
          <div className="space-y-4 py-4 text-center">
            <CheckCircle2 className="w-12 h-12 text-black mx-auto" />
            <p className="text-sm font-semibold text-black">{holdSuccess}</p>
            <button
              onClick={() => {
                setHoldSuccess(null);
                setModalOpen(false);
              }}
              className="px-6 py-2.5 rounded-full bg-black text-white text-xs font-bold uppercase"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handlePlotHoldSubmit} className="space-y-4">
            {holdError && (
              <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-mono">
                {holdError}
              </div>
            )}
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase text-zinc-500">Buyer Full Name *</label>
              <input
                required
                type="text"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="e.g. Vikramaditya Rao"
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-xs text-black focus:outline-none focus:border-black"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase text-zinc-500">Phone Number *</label>
              <input
                required
                type="tel"
                value={buyerPhone}
                onChange={(e) => setBuyerPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-xs text-black focus:outline-none focus:border-black"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase text-zinc-500">Email Address *</label>
              <input
                required
                type="email"
                value={buyerEmail}
                onChange={(e) => setBuyerEmail(e.target.value)}
                placeholder="buyer@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-xs text-black focus:outline-none focus:border-black"
              />
            </div>

            <button
              disabled={loading}
              type="submit"
              className="w-full py-3.5 rounded-full bg-black text-white font-bold text-xs uppercase tracking-wider hover:bg-zinc-800 transition-colors shadow-lg"
            >
              {loading ? "Locking Plot in Backend..." : "Confirm 48-Hour Plot Hold"}
            </button>
          </form>
        )}
      </Dialog>
    </section>
  );
}
