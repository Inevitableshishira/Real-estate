import React from "react";
import Link from "next/link";
import { Users, Building, FileText, TrendingUp, Search, Filter, ShieldCheck, Mail, Phone } from "lucide-react";

const LEADS = [
  { id: "LD-1092", name: "Dr. Anirudh Mehta", email: "anirudh.m@example.com", phone: "+91 98450 11223", project: "Aura Sovereign Enclave", plotSize: "4,000 sq.ft", status: "Site Visit Scheduled", date: "20 min ago" },
  { id: "LD-1091", name: "Suresh & Priya Nambiar (NRI)", email: "suresh.n@dubai.ae", phone: "+971 50 123 4567", project: "The Celestial Estate", plotSize: "5,000 sq.ft", status: "Legal Verification", date: "1 hour ago" },
  { id: "LD-1090", name: "Kavita Deshpande", email: "kavita.d@example.com", phone: "+91 99001 44556", project: "Aura Crest Meadows", plotSize: "2,400 sq.ft", status: "New Enquiry", date: "3 hours ago" },
  { id: "LD-1089", name: "Rohan Varma", email: "rohan.v@example.com", phone: "+91 97312 88990", project: "Aura Sovereign Enclave", plotSize: "1,200 sq.ft", status: "Token Deposit Done", date: "Yesterday" }
];

export default function AdminDashboardPage() {
  return (
    <div className="py-12 px-6 md:px-16 max-w-7xl mx-auto space-y-12">
      {/* Admin Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-zinc-800">
        <div>
          <span className="text-amber-400 font-mono text-xs uppercase tracking-widest block">CMS & CRM Platform</span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-tight">
            Admin Management Console
          </h1>
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 hover:text-white">
            Export Leads (CSV)
          </button>
          <button className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-semibold text-xs uppercase tracking-wider">
            + New Project
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { icon: Users, label: "Total Qualified Leads", value: "148", change: "+12% this week" },
          { icon: Building, label: "Active Developments", value: "3", change: "100% RERA Verified" },
          { icon: FileText, label: "Site Visit Requests", value: "42", change: "18 pending approval" },
          { icon: TrendingUp, label: "Gross Interest Value", value: "₹245 Cr", change: "High NRI conversion" }
        ].map((metric, idx) => (
          <div key={idx} className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
            <div className="flex items-center justify-between text-amber-400">
              <metric.icon className="w-5 h-5" />
              <span className="text-[10px] font-mono text-zinc-500">{metric.change}</span>
            </div>
            <span className="text-3xl font-serif font-bold text-white block">{metric.value}</span>
            <span className="text-xs text-zinc-400 font-mono uppercase tracking-wider block">{metric.label}</span>
          </div>
        ))}
      </div>

      {/* CRM Lead Table */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="text-2xl font-serif font-bold text-white">Recent Buyer & Investor Leads</h2>
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search leads..."
                className="pl-9 pr-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none"
              />
            </div>
            <button className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-950 text-zinc-400 font-mono uppercase text-[10px] border-b border-zinc-800">
              <tr>
                <th className="p-4">Lead ID</th>
                <th className="p-4">Buyer Name</th>
                <th className="p-4">Contact</th>
                <th className="p-4">Project</th>
                <th className="p-4">Plot Size</th>
                <th className="p-4">Status</th>
                <th className="p-4">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {LEADS.map((lead) => (
                <tr key={lead.id} className="hover:bg-zinc-800/40 transition-colors">
                  <td className="p-4 font-mono text-amber-400">{lead.id}</td>
                  <td className="p-4 font-semibold text-white">{lead.name}</td>
                  <td className="p-4 space-y-0.5">
                    <div className="flex items-center space-x-1"><Mail className="w-3 h-3 text-zinc-500" /><span>{lead.email}</span></div>
                    <div className="flex items-center space-x-1"><Phone className="w-3 h-3 text-zinc-500" /><span>{lead.phone}</span></div>
                  </td>
                  <td className="p-4 text-zinc-300">{lead.project}</td>
                  <td className="p-4 font-mono">{lead.plotSize}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-mono">
                      {lead.status}
                    </span>
                  </td>
                  <td className="p-4 font-mono text-zinc-500">{lead.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
