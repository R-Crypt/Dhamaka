"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Users, FileText, DollarSign, TrendingUp, Eye, CheckCircle,
  BarChart3, Settings, Film, Star
} from "lucide-react";
import { MOCK_AUDITIONS, MOCK_SUBMISSIONS } from "@/lib/mock-data";
import { getCategoryLabel } from "@/lib/utils";

const KPI_CARDS = [
  { label: "TOTAL TALENT", value: "124,839", change: "+12.4%", up: true, icon: Users },
  { label: "ACTIVE CALLS", value: MOCK_AUDITIONS.length.toString(), change: "+3 today", up: true, icon: Film },
  { label: "APPLICATIONS", value: "847", change: "+23%", up: true, icon: FileText },
  { label: "REVENUE (MTD)", value: "₹2.4L", change: "+18.6%", up: true, icon: DollarSign },
  { label: "SHORTLISTS", value: "3,241", change: "+8.2%", up: true, icon: Star },
  { label: "CONVERSION", value: "4.2%", change: "-0.3%", up: false, icon: TrendingUp },
];

const ADMIN_LINKS = [
  { label: "Manage Auditions", href: "#", icon: Film, desc: "Scaffold, edit, publish calls" },
  { label: "Casting CRM", href: "#", icon: Users, desc: "Review reels & shortlist users" },
  { label: "User Management", href: "#", icon: Settings, desc: "Audit active profiles & roles" },
  { label: "Analytics Desk", href: "#", icon: BarChart3, desc: "Extract aggregate system stats" },
];

export default function AdminDashboardPage() {
  return (
    <div style={{ background: "#09090b", color: "#f4f4f5", minHeight: "100vh" }}>
      <div className="max-w-[1400px] mx-auto px-2 md:px-6 py-4">
        {/* Title */}
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontFamily: "var(--font-body)", fontSize: 22, fontWeight: 700, color: "#f4f4f5", margin: "0 0 4px", letterSpacing: "-0.02em" }}>Command Center</h1>
          <p style={{ fontSize: 12, color: "#71717a", margin: 0 }}>System aggregates and CRM routing</p>
        </div>

        {/* KPI Grid - Responsive 6 Columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 mb-8">
          {KPI_CARDS.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              style={{
                padding: "16px",
                background: "#18181b",
                borderRadius: "4px",
                border: "1px solid #27272a"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <div style={{ width: 28, height: 28, borderRadius: 4, background: "#27272a", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <card.icon size={14} color="#a1a1aa" />
                </div>
                <span style={{ fontSize: 10, fontWeight: 600, color: card.up ? "#34d399" : "#f87171" }}>
                  {card.change}
                </span>
              </div>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#ffffff", fontFamily: "var(--font-body)" }}>{card.value}</div>
              <div style={{ fontSize: 9, color: "#71717a", marginTop: 4, fontWeight: 600, letterSpacing: "0.06em" }}>{card.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Admin Actions - Responsive 4 Columns */}
        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 11, fontWeight: 700, color: "#71717a", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>Console Actions</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {ADMIN_LINKS.map((link, i) => (
              <motion.div key={link.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 + i * 0.05 }}>
                <Link
                  href={link.href}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    padding: "16px",
                    background: "#18181b",
                    borderRadius: "4px",
                    border: "1px solid #27272a",
                    textDecoration: "none",
                    height: "100%",
                    transition: "border-color 0.2s"
                  }}
                  className="hover:border-neutral-500"
                >
                  <div style={{ width: 28, height: 28, borderRadius: 4, background: "#27272a", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <link.icon size={14} color="#a1a1aa" />
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#f4f4f5" }}>{link.label}</div>
                  <div style={{ fontSize: 11, color: "#71717a" }}>{link.desc}</div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dynamic Split Section (Submissions on Left, Demand on Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Recent Submissions */}
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <h2 style={{ fontSize: 11, fontWeight: 700, color: "#71717a", textTransform: "uppercase", letterSpacing: "0.08em", margin: 0 }}>Incoming Submissions</h2>
              <span style={{ fontSize: 11, color: "#a1a1aa", fontWeight: 500 }}>Active Queue</span>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: 8, background: "#18181b", borderRadius: "4px", border: "1px solid #27272a", overflow: "hidden" }}>
              {MOCK_SUBMISSIONS.slice(0, 4).map((sub, i) => (
                <div key={sub.id} style={{ padding: "14px 16px", borderBottom: i < 3 ? "1px solid #27272a" : "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#f4f4f5", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {sub.audition?.title}
                    </div>
                    <div style={{ fontSize: 11, color: "#71717a" }}>{sub.audition?.production_house}</div>
                  </div>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      padding: "2px 8px",
                      borderRadius: "4px",
                      fontSize: 9,
                      fontWeight: 600,
                      border: "1px solid #3f3f46",
                      color: "#a1a1aa",
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                      flexShrink: 0
                    }}
                  >
                    {sub.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Auditions */}
          <div>
            <h2 style={{ fontSize: 11, fontWeight: 700, color: "#71717a", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>Demand Matrix</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, background: "#18181b", borderRadius: "4px", border: "1px solid #27272a", overflow: "hidden" }}>
              {[...MOCK_AUDITIONS]
                .sort((a, b) => (b.total_applications || 0) - (a.total_applications || 0))
                .slice(0, 4)
                .map((aud, i) => (
                  <div key={aud.id} style={{ padding: "14px 16px", borderBottom: i < 3 ? "1px solid #27272a" : "none", display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#71717a", width: 20, textAlign: "center", flexShrink: 0 }}>
                      0{i + 1}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#f4f4f5", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{aud.title}</div>
                      <div style={{ fontSize: 11, color: "#71717a" }}>{getCategoryLabel(aud.category)}</div>
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#a1a1aa", flexShrink: 0 }}>
                      {(aud.total_applications || 0).toLocaleString()} apps
                    </div>
                  </div>
                ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
