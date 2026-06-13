"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Bookmark, Trash2, ArrowRight } from "lucide-react";
import { MOCK_AUDITIONS } from "@/lib/mock-data";
import { formatCurrency, getCategoryLabel } from "@/lib/utils";

export default function SavedAuditionsPage() {
  const [savedList, setSavedList] = useState(MOCK_AUDITIONS.slice(0, 3));

  const handleRemove = (id: string) => {
    setSavedList((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div style={{ padding: "20px", minHeight: "100dvh", background: "var(--color-bg)", paddingBottom: 60 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28, paddingTop: "max(24px, env(safe-area-inset-top, 24px))" }}>
        <Link href="/profile" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 38, height: 38, borderRadius: "50%", background: "var(--color-surface)", border: "1px solid var(--color-border)", color: "var(--color-text)" }}>
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700, color: "var(--color-text)", margin: 0, letterSpacing: "-0.02em" }}>Saved Auditions</h1>
          <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: "2px 0 0" }}>{savedList.length} bookmarked opportunities</p>
        </div>
      </div>

      {/* List */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <AnimatePresence mode="popLayout">
          {savedList.map((aud) => (
            <motion.div
              key={aud.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              style={{
                padding: "20px",
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-md)",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 6 }}>
                  <span style={{ fontSize: 9, fontWeight: 700, color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    {getCategoryLabel(aud.category)}
                  </span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: aud.submission_fee === 0 ? "var(--color-success)" : "var(--color-accent)" }}>
                    {aud.submission_fee === 0 ? "Free Entry" : formatCurrency(aud.submission_fee)}
                  </span>
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "var(--color-text)", margin: "0 0 4px" }}>{aud.title}</h3>
                <p style={{ fontSize: 12, color: "var(--color-text-secondary)", margin: 0 }}>{aud.production_house}</p>
              </div>

              <div style={{ height: 1, background: "var(--color-border)" }} />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <button
                  onClick={() => handleRemove(aud.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "6px 0",
                    background: "none",
                    border: "none",
                    fontSize: 12,
                    fontWeight: 600,
                    color: "var(--color-text-secondary)",
                    cursor: "pointer",
                    transition: "color 0.2s",
                  }}
                >
                  <Trash2 size={13} color="var(--color-text-secondary)" /> Remove
                </button>

                <Link
                  href={`/apply/${aud.id}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "8px 16px",
                    background: "var(--color-primary)",
                    color: "#FFFFFF",
                    borderRadius: "var(--radius-sm)",
                    fontSize: 12,
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  Apply Now <ArrowRight size={12} />
                </Link>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {savedList.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: "center", padding: "80px 20px" }}
          >
            <Bookmark size={36} color="var(--color-text-muted)" style={{ margin: "0 auto 16px", opacity: 0.6 }} />
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "var(--color-text)", marginBottom: 6 }}>No Saved Auditions</h3>
            <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: "0 0 24px" }}>Casting calls you bookmark will appear in this catalog.</p>
            <Link href="/discover" style={{ display: "inline-flex", padding: "10px 24px", background: "var(--color-primary)", color: "#FFFFFF", borderRadius: "var(--radius-sm)", textDecoration: "none", fontWeight: 600, fontSize: 13 }}>
              Explore Casting Calls
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
