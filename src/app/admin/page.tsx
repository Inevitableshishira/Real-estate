"use client";

import React, { useState } from "react";
import { Users, Building2, TrendingUp, DollarSign, Search, ShieldCheck } from "lucide-react";

const LEADS = [
  { id: "LD-1092", name: "Dr. Anirudh Mehta", email: "anirudh.m@example.com", phone: "+91 98450 11223", project: "Suprath Sovereign Enclave", plotSize: "4,000 sq.ft", status: "Site Visit Scheduled", date: "20 min ago" },
  { id: "LD-1091", name: "Vikramaditya Rao (NRI - Singapore)", email: "v.rao@example.sg", phone: "+65 9123 4567", project: "The Celestial Estate", plotSize: "5,000 sq.ft", status: "Legal Verification", date: "1 hour ago" },
  { id: "LD-1090", name: "Kavita Deshpande", email: "kavita.d@example.com", phone: "+91 99001 44556", project: "Suprath Crest Meadows", plotSize: "2,400 sq.ft", status: "New Enquiry", date: "3 hours ago" },
  { id: "LD-1089", name: "Rohan Varma", email: "rohan.v@example.com", phone: "+91 97312 88990", project: "Suprath Sovereign Enclave", plotSize: "1,200 sq.ft", status: "Token Deposit Done", date: "Yesterday" }
];

export default function AdminDashboard() {
  const [search, setSearch] = useState("");

  const filteredLeads = LEADS.filter(
    (l) => l.name.toLowerCase().includes(search.toLowerCase()) || l.project.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="py-12 px-6 md:px-16 max-w-7xl mx-auto space-y-10 text-black bg-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-200 pb-8">
        <div>
          <span className="text-zinc-500 font-mono text-xs uppercase tracking-widest block font-semibold">Internal Operations</span>
          <h1 className="text-3xl font-serif font-bold text-black">Suprath Gowda Admin Console</h1>
        </div>
        <div className="flex items-center space-x-2 font-mono text-xs">
          <span className="px-3.5 py-1 rounded-full bg-zinc-100 text-black font-semibold border border-zinc-200">Role: Portfolio Administrator</span>
        </div>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Active Enquiries", val: "142", icon: Users, change: "+12% this week" },
          { label: "Site Visits Scheduled", val: "28", icon: Building2, change: "8 today" },
          { label: "Tokens Deposited", val: "₹1.45 Cr", icon: DollarSign, change: "4 plots locked" },
          { label: "Plot Inventory Left", val: "34%", icon: TrendingUp, change: "High demand" }
        ].map((kpi, idx) => (
          <div key={idx} className="p-6 rounded-3xl bg-zinc-50 border border-zinc-200/80 shadow-md shadow-zinc-900/5 space-y-3">
            <div className="flex items-center justify-between text-black">
              <span className="text-xs font-mono text-zinc-500 uppercase">{kpi.label}</span>
              <kpi.icon className="w-5 h-5 text-black" />
            </div>
            <span className="text-3xl font-serif font-bold text-black block">{kpi.val}</span>
            <span className="text-[11px] font-mono text-zinc-600 block">{kpi.change}</span>
          </div>
        ))}
      </div>

      {/* Lead CRM Table */}
      <div className="rounded-3xl bg-white border border-zinc-200/80 shadow-xl shadow-zinc-900/5 p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-xl font-serif font-bold text-black">Recent Plot Enquiries</h2>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search leads..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-zinc-50 border border-zinc-200 text-xs text-black focus:outline-none focus:border-black"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-zinc-200 text-zinc-500">
                <th className="pb-3 font-semibold">LEAD ID</th>
                <th className="pb-3 font-semibold">BUYER NAME</th>
                <th className="pb-3 font-semibold">PROJECT INTERESTED</th>
                <th className="pb-3 font-semibold">PLOT SIZE</th>
                <th className="pb-3 font-semibold">STATUS</th>
                <th className="pb-3 font-semibold">TIMESTAMP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="py-4 text-black font-semibold">{lead.id}</td>
                  <td className="py-4">
                    <span className="text-black font-semibold block">{lead.name}</span>
                    <span className="text-[10px] text-zinc-500">{lead.phone}</span>
                  </td>
                  <td className="py-4 text-zinc-700">{lead.project}</td>
                  <td className="py-4 text-zinc-700">{lead.plotSize}</td>
                  <td className="py-4">
                    <span className="px-3 py-1 rounded-full bg-black text-white font-bold text-[10px]">
                      {lead.status}
                    </span>
                  </td>
                  <td className="py-4 text-zinc-500">{lead.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
