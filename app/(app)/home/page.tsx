"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Search, MapPin, Calendar, Clock, X, ArrowRight } from "lucide-react";
import HeroBanner from "@/components/home/hero-banner";
import ScrollRow from "@/components/home/scroll-row";
import { MOCK_AUDITIONS } from "@/lib/mock-data";
import { formatDeadlineRelative, formatCurrency, getCategoryLabel } from "@/lib/utils";

// Curated opportunity mapping
const TRENDING = [...MOCK_AUDITIONS].sort((a, b) => (b.total_applications || 0) - (a.total_applications || 0)).slice(0, 5);
const RECOMMENDED = MOCK_AUDITIONS.filter(a => a.submission_fee === 0).slice(0, 5);
const NEWLY_POSTED = [...MOCK_AUDITIONS].sort((a, b) => new Date(b.deadline).getTime() - new Date(a.deadline).getTime()).slice(0, 5);
const FEATURED = MOCK_AUDITIONS.slice(0, 3);

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  // Spotlight search filtering
  const searchResults = searchQuery
    ? MOCK_AUDITIONS.filter(
        (a) =>
          a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.production_house.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (a.location || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
          getCategoryLabel(a.category).toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div style={{ minHeight: "100dvh", background: "var(--color-bg)", paddingBottom: 80 }}>
      
      {/* Spotlight Search Header */}
      <div
        style={{
          padding: "max(52px, env(safe-area-inset-top, 52px)) 20px 14px",
          position: "sticky",
          top: 0,
          zIndex: 40,
          background: "rgba(9, 7, 7, 0.85)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div style={{ position: "relative", maxWidth: 1400, margin: "0 auto" }} className="w-full px-4 md:px-8">
          <Search
            size={18}
            color={isFocused ? "var(--color-accent)" : "var(--color-text-secondary)"}
            style={{ position: "absolute", left: 32, top: "50%", transform: "translateY(-50%)", transition: "color 0.2s" }}
          />
          <input
            type="text"
            placeholder="Search roles, locations, casting houses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            style={{
              width: "100%",
              height: 48,
              paddingLeft: 46,
              paddingRight: searchQuery ? 42 : 16,
              background: "var(--color-surface)",
              border: `1px solid ${isFocused ? "var(--color-accent)" : "var(--color-border)"}`,
              borderRadius: "var(--radius-sm)",
              color: "var(--color-text)",
              fontSize: 14,
              fontFamily: "var(--font-body)",
              outline: "none",
              transition: "all 0.25s ease",
            }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              style={{
                position: "absolute",
                right: 28,
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 4,
                color: "var(--color-text-secondary)"
              }}
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      {/* Spotlight Instant Results Overlay */}
      <AnimatePresence>
        {searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            style={{
              position: "fixed",
              top: "calc(var(--header-height) + max(52px, env(safe-area-inset-top, 52px)) + 16px)",
              left: 0,
              right: 0,
              bottom: 0,
              background: "var(--color-bg)",
              zIndex: 35,
              overflowY: "auto",
              padding: "20px",
            }}
          >
            <div style={{ maxWidth: 1400, margin: "0 auto" }} className="px-4 md:px-8">
              <div style={{ fontSize: 10, fontWeight: 700, color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>
                Spotlight Matches ({searchResults.length})
              </div>

              {searchResults.length > 0 ? (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 12 }}>
                  {searchResults.map((aud) => (
                    <Link
                      key={aud.id}
                      href={`/auditions/${aud.id}`}
                      style={{
                        display: "flex",
                        gap: 12,
                        padding: "12px",
                        background: "var(--color-surface)",
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius-sm)",
                        textDecoration: "none",
                        color: "var(--color-text)",
                      }}
                    >
                      <div style={{ width: 44, height: 44, borderRadius: "var(--radius-sm)", background: "var(--color-bg-secondary)", position: "relative", overflow: "hidden", flexShrink: 0 }}>
                        <Image src={aud.banner_image || "https://picsum.photos/seed/dham/100/100"} alt="" fill style={{ objectFit: "cover" }} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{aud.title}</div>
                        <div style={{ fontSize: 11, color: "var(--color-text-secondary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginTop: 2 }}>
                          {aud.production_house} · {aud.location}
                        </div>
                      </div>
                      <div style={{ alignSelf: "center", paddingRight: 4 }}>
                        <ArrowRight size={14} color="var(--color-text-muted)" />
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <p style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>No matching roles found.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Curated Feed */}
      {!searchQuery && (
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left side: Hero & Curated Rows */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              {/* CURATED HERO SECTION */}
              <HeroBanner auditions={FEATURED} />

              {/* CURATED OPP 1: TRENDING */}
              <ScrollRow
                title="Trending This Week"
                auditions={TRENDING}
                seeAllHref="/discover"
                cardSize="lg"
              />

              {/* CURATED OPP 2: RECOMMENDED */}
              <ScrollRow
                title="Recommended For You"
                auditions={RECOMMENDED}
                seeAllHref="/discover"
                cardSize="md"
              />

              {/* CURATED OPP 3: NEWLY POSTED */}
              <ScrollRow
                title="Newly Posted"
                auditions={NEWLY_POSTED}
                seeAllHref="/discover"
                cardSize="md"
              />
            </div>

            {/* Right side: Editorial Side Board (Desktop Only) */}
            <div className="hidden lg:flex lg:col-span-4 flex-col gap-6 sticky top-[92px] h-[calc(100vh-140px)] overflow-y-auto pr-2 no-scrollbar">
              
              {/* Card 1: User Profile stats overview */}
              <div style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", padding: 20 }}>
                <span style={{ fontSize: 9, fontWeight: 700, color: "var(--color-accent)", letterSpacing: "0.08em", textTransform: "uppercase" }}>MY STANDING</span>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, margin: "4px 0 12px", color: "var(--color-text)" }}>Premium Casting Status</h3>
                
                <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", overflow: "hidden", position: "relative", border: "1px solid var(--color-border)" }}>
                    <Image src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80" alt="" fill style={{ objectFit: "cover" }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>Arjun Sharma</div>
                    <div style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>Lead Actor Tier</div>
                  </div>
                </div>

                <div style={{ height: 2, background: "var(--color-border)", borderRadius: 1, overflow: "hidden", marginBottom: 8 }}>
                  <div style={{ width: "78%", height: "100%", background: "var(--color-accent)" }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--color-text-secondary)" }}>
                  <span>Profile completeness: 78%</span>
                  <Link href="/profile" style={{ color: "var(--color-accent)", textDecoration: "none", fontWeight: 600 }}>Edit Profile</Link>
                </div>
              </div>

              {/* Card 2: Hot Roles matrix */}
              <div style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", padding: 20 }}>
                <span style={{ fontSize: 9, fontWeight: 700, color: "var(--color-accent)", letterSpacing: "0.08em", textTransform: "uppercase" }}>CASTING MATRICES</span>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, margin: "4px 0 16px", color: "var(--color-text)" }}>Demand Spotlight</h3>

                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {[...MOCK_AUDITIONS].sort((a,b) => (b.total_applications || 0) - (a.total_applications || 0)).slice(0, 4).map((aud, i) => (
                    <Link
                      key={aud.id}
                      href={`/auditions/${aud.id}`}
                      style={{ display: "flex", gap: 12, textDecoration: "none", color: "var(--color-text)", borderBottom: i < 3 ? "1px solid var(--color-border)" : "none", paddingBottom: i < 3 ? 12 : 0 }}
                      className="group"
                    >
                      <div style={{ fontSize: 14, fontWeight: 800, color: "var(--color-accent)", width: 20 }}>0{i+1}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} className="group-hover:text-[var(--color-accent)] transition-colors">
                          {aud.title}
                        </div>
                        <div style={{ fontSize: 10, color: "var(--color-text-secondary)", marginTop: 2 }}>{aud.production_house}</div>
                      </div>
                      <span style={{ fontSize: 10, fontWeight: 600, color: "var(--color-text-muted)", alignSelf: "center" }}>
                        {(aud.total_applications || 0).toLocaleString()} apps
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Card 3: Editorial Pro Membership Widget */}
              <div style={{
                background: "linear-gradient(135deg, #161212, #2D1A1A)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-sm)",
                padding: 20,
                color: "white",
                position: "relative",
                boxShadow: "0 4px 25px rgba(138, 18, 24, 0.15)",
                overflow: "hidden"
              }}>
                <span style={{ fontSize: 8, fontWeight: 800, color: "var(--color-primary)", letterSpacing: "0.1em", textTransform: "uppercase" }}>VIP ACCESS</span>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 500, margin: "4px 0 8px", color: "white" }}>Dhamaka Pro Guild</h3>
                <p style={{ fontSize: 11, color: "rgba(255,255,255,0.75)", lineHeight: 1.5, margin: "0 0 16px" }}>
                  Get featured at the top of casting queues, receive direct invitations from premium directors, and access unlimited premium calls.
                </p>
                <Link
                  href="/membership"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "8px 16px",
                    background: "var(--color-primary)",
                    color: "white",
                    borderRadius: "var(--radius-sm)",
                    fontSize: 11,
                    fontWeight: 700,
                    textDecoration: "none",
                    letterSpacing: "0.04em",
                    textTransform: "uppercase"
                  }}
                >
                  Join Elite Tier
                </Link>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
