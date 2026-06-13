"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Calendar, ArrowRight, RefreshCw, X, Check } from "lucide-react";
import { MOCK_AUDITIONS } from "@/lib/mock-data";
import { getCategoryLabel, formatDeadlineRelative } from "@/lib/utils";

export default function DiscoverPage() {
  const [index, setIndex] = useState(0);
  const auditions = MOCK_AUDITIONS;
  const current = auditions[index];

  const handleNext = () => {
    if (index < auditions.length - 1) {
      setIndex(index + 1);
    } else {
      setIndex(auditions.length); // Trigger empty/finished state
    }
  };

  const handleReset = () => {
    setIndex(0);
  };

  return (
    <div style={{ padding: "20px", minHeight: "100dvh", background: "var(--color-bg)", paddingBottom: 80, display: "flex", flexDirection: "column" }}>
      <div style={{ marginBottom: 20, paddingTop: "max(16px, env(safe-area-inset-top, 16px))", display: "flex", justifyContent: "space-between", alignItems: "baseline", maxWidth: 1400, margin: "0 auto 20px", width: "100%" }} className="px-4">
        <div>
          <span style={{ fontSize: 9, fontWeight: 700, color: "var(--color-accent)", letterSpacing: "0.08em", textTransform: "uppercase" }}>AUDITION DISCOVERY</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700, color: "var(--color-text)", margin: "2px 0 0" }}>Casting Stack</h1>
        </div>
        {index < auditions.length && (
          <span style={{ fontSize: 11, fontWeight: 600, color: "var(--color-text-secondary)" }}>
            {index + 1} / {auditions.length}
          </span>
        )}
      </div>

      <div className="max-w-[1400px] w-full mx-auto px-4 flex-1 flex flex-col md:flex-row gap-8 items-stretch">
        
        {/* Left Side: Directory Sidebar (Tablet/MacBook Only) */}
        <div className="hidden md:flex flex-col w-[320px] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-sm)] overflow-hidden flex-shrink-0" style={{ maxHeight: "calc(100vh - 180px)" }}>
          <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--color-border)", background: "rgba(17, 17, 17, 0.02)" }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: "var(--color-text-secondary)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Active Casting Board</span>
          </div>
          <div className="overflow-y-auto flex-1 no-scrollbar" style={{ padding: 8, display: "flex", flexDirection: "column", gap: 6 }}>
            {auditions.map((aud, idx) => {
              const isActive = idx === index;
              return (
                <button
                  key={aud.id}
                  onClick={() => setIndex(idx)}
                  style={{
                    display: "flex",
                    gap: 10,
                    padding: "8px",
                    background: isActive ? "var(--color-accent-muted)" : "transparent",
                    border: isActive ? "1px solid rgba(200, 169, 107, 0.35)" : "1px solid transparent",
                    borderRadius: "var(--radius-sm)",
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "all var(--transition-fast)",
                    width: "100%",
                  }}
                  className="hover:bg-neutral-50 group"
                >
                  <div style={{ width: 34, height: 46, borderRadius: "var(--radius-sm)", overflow: "hidden", position: "relative", flexShrink: 0 }}>
                    <Image src={aud.banner_image || `https://picsum.photos/seed/${aud.id}/80/100`} alt="" fill style={{ objectFit: "cover" }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "var(--color-text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{aud.title}</div>
                    <div style={{ fontSize: 10, color: "var(--color-text-secondary)", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{aud.production_house}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right/Center Side: Stack Focus Scanner */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", minHeight: 400 }} className="w-full">
          <AnimatePresence mode="wait">
            {index < auditions.length ? (
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, x: 120 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                style={{
                  width: "100%",
                  maxWidth: 600,
                  height: "100%",
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-md)",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  position: "absolute",
                }}
              >
                {/* Main Image container (Click opens details) */}
                <Link href={`/auditions/${current.id}`} style={{ display: "block", flex: 1, position: "relative", minHeight: 260 }}>
                  <Image
                    src={current.banner_image || `https://picsum.photos/seed/${current.id}/400/300`}
                    alt={current.title}
                    fill
                    style={{ objectFit: "cover" }}
                    priority
                  />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(17,17,17,0.85) 0%, transparent 60%)" }} />
                  
                  {/* Category badge */}
                  <span style={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    padding: "4px 10px",
                    background: "var(--color-surface)",
                    borderRadius: "var(--radius-sm)",
                    fontSize: 8,
                    fontWeight: 700,
                    color: "var(--color-accent)",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    border: "1px solid var(--color-border)",
                  }}>
                    {getCategoryLabel(current.category)}
                  </span>
                  
                  {/* Text summary inside image bottom */}
                  <div style={{ position: "absolute", bottom: 16, left: 16, right: 16 }}>
                    <h2 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, color: "#FFFFFF", margin: "0 0 4px" }}>
                      {current.title}
                    </h2>
                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", margin: 0 }}>
                      {current.production_house}
                    </p>
                  </div>
                </Link>

                {/* Bottom Card details */}
                <div style={{ padding: "18px", display: "flex", flexDirection: "column", gap: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--color-text-secondary)" }}>
                      <MapPin size={13} color="var(--color-text-muted)" />
                      <span>{current.location}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--color-text-secondary)" }}>
                      <Calendar size={13} color="var(--color-text-muted)" />
                      <span>Closes {formatDeadlineRelative(current.deadline)}</span>
                    </div>
                  </div>

                  <div style={{ height: 1, background: "var(--color-border)" }} />

                  {/* Card stack actions */}
                  <div style={{ display: "flex", gap: 12 }}>
                    <button
                      onClick={handleNext}
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: "50%",
                        background: "var(--color-bg-secondary)",
                        border: "1px solid var(--color-border)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                      }}
                      title="Skip Role"
                    >
                      <X size={18} color="var(--color-text-secondary)" />
                    </button>
                    
                    <Link
                      href={`/apply/${current.id}`}
                      style={{
                        flex: 1,
                        height: 48,
                        background: "var(--color-primary)",
                        color: "#FFFFFF",
                        borderRadius: "var(--radius-sm)",
                        fontWeight: 600,
                        fontSize: 14,
                        textDecoration: "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                      }}
                    >
                      Apply Now <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="finished"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ textAlign: "center", padding: "40px 20px" }}
              >
                <div style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(31,81,53,0.08)", border: "1px solid rgba(31,81,53,0.2)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  <Check size={20} color="var(--color-success)" strokeWidth={2.5} />
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "var(--color-text)", marginBottom: 6 }}>All Caught Up</h3>
                <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginBottom: 24 }}>You have scanned through all active casting calls in our stack.</p>
                
                <button
                  onClick={handleReset}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "10px 20px",
                    background: "var(--color-primary)",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "var(--radius-sm)",
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  <RefreshCw size={13} /> Scan Stack Again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
