"use client";

import { motion } from "framer-motion";
import { Send, Star, Award, CreditCard, Bell, ChevronLeft } from "lucide-react";
import Link from "next/link";

// Mock chronological timeline events
const ACTIVITY_FEED = [
  {
    id: "a1",
    title: "You were shortlisted",
    description: "Zoya Akhtar casting team shortlisted your acting reel for 'Mastering the Audition Room'.",
    type: "shortlist",
    time: "2 hours ago",
    dateGroup: "TODAY"
  },
  {
    id: "a2",
    title: "Application viewed",
    description: "Netflix Casting Directors opened and viewed your headshot folder.",
    type: "view",
    time: "5 hours ago",
    dateGroup: "TODAY"
  },
  {
    id: "a3",
    title: "Payment successful",
    description: "Receipt processed for 'Acting for OTT vs Cinema' RSVP ticket.",
    type: "payment",
    time: "Yesterday",
    dateGroup: "YESTERDAY"
  },
  {
    id: "a4",
    title: "New role match",
    description: "A newly posted Lead Actor role matches your Classical Theatre skills.",
    type: "match",
    time: "3 days ago",
    dateGroup: "EARLIER THIS WEEK"
  }
];

const ICON_MAP: Record<string, React.ElementType> = {
  shortlist: Star,
  view: EyeIcon,
  payment: CreditCard,
  match: Award,
};

function EyeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 0 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function NotificationsPage() {
  // Group activities
  const groups = ["TODAY", "YESTERDAY", "EARLIER THIS WEEK"];

  return (
    <div style={{ minHeight: "100dvh", background: "var(--color-bg)", padding: "20px", paddingBottom: 80 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28, paddingTop: "max(24px, env(safe-area-inset-top, 24px))", maxWidth: 1000, margin: "0 auto 28px" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700, color: "var(--color-text)", margin: 0 }}>Activity</h1>
      </div>

      {/* Timeline Container */}
      <div style={{ position: "relative", maxWidth: 1000, margin: "0 auto", paddingLeft: 16 }}>
        {/* Vertical Line */}
        <div style={{ position: "absolute", left: 7, top: 12, bottom: 20, width: 1, background: "var(--color-border)" }} />

        {groups.map((group) => {
          const items = ACTIVITY_FEED.filter(item => item.dateGroup === group);
          if (items.length === 0) return null;

          return (
            <div key={group} style={{ marginBottom: 24 }}>
              {/* Group label */}
              <div style={{ fontSize: 9, fontWeight: 700, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, background: "var(--color-bg)", display: "inline-block", position: "relative", zIndex: 5, paddingRight: 8 }}>
                {group}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {items.map((item) => {
                  const IconComp = ICON_MAP[item.type] || Bell;
                  return (
                    <div key={item.id} style={{ display: "flex", gap: 16, position: "relative" }}>
                      {/* Timeline Dot */}
                      <div style={{
                        width: 15,
                        height: 15,
                        borderRadius: "50%",
                        background: "var(--color-surface)",
                        border: item.type === "shortlist" ? "2px solid var(--color-accent)" : "1.5px solid var(--color-border)",
                        position: "absolute",
                        left: -23,
                        top: 2,
                        zIndex: 10,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}>
                        {item.type === "shortlist" && <div style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--color-accent)" }} />}
                      </div>

                      {/* Content Card */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                          <h3 style={{ fontSize: 13, fontWeight: 700, color: "var(--color-text)", margin: 0 }}>{item.title}</h3>
                          <span style={{ fontSize: 10, color: "var(--color-text-muted)", flexShrink: 0 }}>{item.time}</span>
                        </div>
                        <p style={{ fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.4, margin: "4px 0 0" }}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
