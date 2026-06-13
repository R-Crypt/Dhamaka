"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MOCK_SUBMISSIONS } from "@/lib/mock-data";
import { getStatusLabel, formatDate } from "@/lib/utils";
import { ChevronRight, ArrowLeft, ArrowUpRight } from "lucide-react";

export default function ApplicationsPage() {
  return (
    <div style={{ padding: "20px", minHeight: "100dvh", background: "var(--color-bg)", paddingBottom: 40 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
        <Link href="/profile" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: "var(--radius-sm)", background: "var(--color-surface)", border: "1px solid var(--color-border)", color: "var(--color-text)", textDecoration: "none" }}>
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 400, color: "var(--color-text)", margin: 0, letterSpacing: "-0.01em" }}>Casting Pipeline</h1>
          <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: "2px 0 0" }}>{MOCK_SUBMISSIONS.length} active submissions</p>
        </div>
      </div>

      {/* Luxury Itinerary Applications List */}
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {MOCK_SUBMISSIONS.map((sub, i) => {
          // Status index to represent progress on our luxury timeline
          const stages = ["applied", "under_review", "viewed", "shortlisted", "selected"];
          const currentStageIndex = stages.indexOf(sub.status === "rejected" ? "under_review" : sub.status);
          const activeIndex = currentStageIndex === -1 ? 0 : currentStageIndex;

          return (
            <motion.div
              key={sub.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              style={{
                background: "var(--color-surface)",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--color-border)",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              {/* Top Audition Card info */}
              <div style={{ display: "flex", gap: 14 }}>
                <div style={{ width: 56, height: 76, borderRadius: "var(--radius-sm)", overflow: "hidden", position: "relative", flexShrink: 0 }}>
                  <Image
                    src={sub.audition?.banner_image || `https://picsum.photos/seed/${sub.audition_id}/160/200`}
                    alt={sub.audition?.title || ""}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "var(--color-text)", marginBottom: 2, lineHeight: 1.3, display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 6 }}>
                      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{sub.audition?.title}</span>
                      <Link href={`/auditions/${sub.audition_id}`} style={{ color: "var(--color-text-secondary)", flexShrink: 0 }}>
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                    <div style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>
                      {sub.audition?.production_house}
                    </div>
                  </div>
                  <div style={{ fontSize: 11, color: "var(--color-text-muted)" }}>
                    Submitted {formatDate(sub.created_at)}
                  </div>
                </div>
              </div>

              {/* Editorial Progress Timeline (Apple Order/Luxury Itinerary Inspired) */}
              <div style={{ padding: "8px 0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", position: "relative", marginBottom: 6 }}>
                  {/* Timeline connecting line */}
                  <div style={{ position: "absolute", top: 4, left: 4, right: 4, height: 1, background: "var(--color-border)", zIndex: 1 }} />
                  <div style={{ position: "absolute", top: 4, left: 4, width: `${(activeIndex / (stages.length - 1)) * 100}%`, height: 1, background: "var(--color-accent)", zIndex: 2, transition: "width 0.8s ease" }} />

                  {stages.map((stage, sIdx) => {
                    const isPassed = sIdx <= activeIndex;
                    const isActive = sIdx === activeIndex;

                    return (
                      <div key={stage} style={{ display: "flex", flexDirection: "column", alignItems: "center", position: "relative", zIndex: 3 }}>
                        {/* Dot */}
                        <div
                          style={{
                            width: 9,
                            height: 9,
                            borderRadius: "50%",
                            background: isActive ? "var(--color-surface)" : (isPassed ? "var(--color-accent)" : "var(--color-bg-secondary)"),
                            border: `2px solid ${isPassed ? "var(--color-accent)" : "var(--color-border)"}`,
                            transition: "all 0.4s",
                          }}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Labels */}
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>
                  <span>Applied</span>
                  <span>Review</span>
                  <span>Viewed</span>
                  <span>Shortlist</span>
                  <span>Selection</span>
                </div>
              </div>

              {/* Status footer message */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", background: "var(--color-bg-secondary)", borderRadius: "var(--radius-sm)", border: "1px solid var(--color-border)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: sub.status === "rejected" ? "#ef4444" : "var(--color-accent)" }} />
                  <span style={{ fontSize: 11, color: "var(--color-text-secondary)", fontWeight: 500 }}>
                    Status: <strong style={{ color: "var(--color-text)", fontWeight: 700 }}>{getStatusLabel(sub.status)}</strong>
                  </span>
                </div>
                <span style={{ fontSize: 10, color: "var(--color-text-muted)" }}>
                  Ref: DHM-{sub.id.toUpperCase()}
                </span>
              </div>

            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
