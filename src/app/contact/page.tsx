"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, CheckCircle, Send, AlertCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    project: "Suprath Sovereign Enclave (Airport Corridor)",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setServerError(null);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setServerError(data.error || "Please check the form inputs.");
      } else {
        setSubmitted(true);
      }
    } catch (err) {
      setServerError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto space-y-12 sm:space-y-16 text-black bg-white">
      <div className="space-y-3 max-w-3xl">
        <span className="text-zinc-500 font-mono text-xs uppercase tracking-widest block font-semibold">Private Advisory</span>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-black tracking-tight">
          Schedule a Private Site Visit
        </h1>
        <p className="text-zinc-600 font-light text-sm sm:text-lg leading-relaxed">
          Request a luxury chauffeur-driven site visit or speak with our NRI investment concierge.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Form Card */}
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Contact Portfolio Concierge</CardTitle>
            <CardDescription>
              Submit your enquiry to receive full masterplan brochures and private site visit bookings.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle className="w-16 h-16 text-black mx-auto" />
                <h2 className="text-2xl font-serif font-bold text-black">Enquiry Logged in Backend</h2>
                <p className="text-zinc-600 text-sm font-light max-w-md mx-auto">
                  Thank you. Your request has been routed to Suprath Gowda Concierge. A senior portfolio director will contact you within 2 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 rounded-full border border-zinc-300 text-xs text-zinc-700 hover:text-black hover:border-black"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {serverError && (
                  <div className="p-4 rounded-2xl bg-red-50 text-red-700 text-xs font-mono flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                    <span>{serverError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-zinc-500 uppercase">Full Name *</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rajesh Sharma"
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-zinc-200 text-sm text-black placeholder-zinc-400 focus:outline-none focus:border-black shadow-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-zinc-500 uppercase">Phone Number *</label>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-zinc-200 text-sm text-black placeholder-zinc-400 focus:outline-none focus:border-black shadow-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-zinc-500 uppercase">Email Address *</label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="rajesh@example.com"
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-zinc-200 text-sm text-black placeholder-zinc-400 focus:outline-none focus:border-black shadow-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-zinc-500 uppercase">Interested Project</label>
                    <select
                      value={formData.project}
                      onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-zinc-200 text-sm text-black focus:outline-none focus:border-black shadow-sm"
                    >
                      <option value="Suprath Sovereign Enclave (Airport Corridor)">Suprath Sovereign Enclave (Airport Corridor)</option>
                      <option value="The Celestial Estate (Sarjapur / IT Corridor)">The Celestial Estate (Sarjapur / IT Corridor)</option>
                      <option value="Suprath Crest Meadows (Bannerghatta Hillside)">Suprath Crest Meadows (Bannerghatta Hillside)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-zinc-500 uppercase">Message or Requirements</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Mention preferred plot size, expected timeline, or NRI assistance required..."
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-zinc-200 text-sm text-black placeholder-zinc-400 focus:outline-none focus:border-black resize-none shadow-sm"
                  />
                </div>

                <button
                  disabled={loading}
                  type="submit"
                  className="w-full py-4 rounded-full bg-black hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center space-x-2 shadow-xl"
                >
                  <Send className="w-4 h-4 text-white" />
                  <span>{loading ? "Submitting to Backend..." : "Submit Request for Private Visit"}</span>
                </button>
              </form>
            )}
          </CardContent>
        </Card>

        {/* Info Column */}
        <div className="lg:col-span-5 space-y-6 sm:space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Experience Centre & HQ</CardTitle>
              <CardDescription>Indiranagar Flagship Lounge</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm font-light">
              <div className="flex items-start space-x-3 text-zinc-700">
                <MapPin className="w-5 h-5 text-black shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-black font-medium">Suprath Gowda Experience Lounge</strong>
                  <span>100 Feet Road, Indiranagar, Bengaluru, KA 560038</span>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-zinc-700">
                <Phone className="w-5 h-5 text-black shrink-0" />
                <span>+91 8000 000 000 / +91 80 4444 5555</span>
              </div>

              <div className="flex items-center space-x-3 text-zinc-700">
                <Mail className="w-5 h-5 text-black shrink-0" />
                <span>concierge@suprathgowda.com</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-50">
            <CardHeader>
              <CardTitle className="text-lg">NRI Priority Desk</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-zinc-600 leading-relaxed font-light">
                Our specialized NRI Desk assists international buyers with virtual 4K video walkthroughs, legal power of attorney execution, and NRE banking setups.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
