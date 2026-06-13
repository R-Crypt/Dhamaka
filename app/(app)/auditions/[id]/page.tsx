"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Calendar, Users, ChevronLeft, Bookmark, Share2, Clock, Check, Building2, User, ChevronDown } from "lucide-react";
import { MOCK_AUDITIONS } from "@/lib/mock-data";
import { formatCurrency, formatDeadline, formatDeadlineRelative, getCategoryLabel } from "@/lib/utils";

export default function AuditionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const audition = MOCK_AUDITIONS.find((a) => a.id === id) || MOCK_AUDITIONS[0];
  const isPaid = audition.submission_fee > 0;
  const isExpired = new Date(audition.deadline) < new Date();
  
  // Progressive disclosure toggle
  const [showAllDetails, setShowAllDetails] = useState(false);

  return (
    <div style={{ minHeight: "100dvh", background: "var(--color-bg)", paddingBottom: 100 }}>
      
      {/* Top Breadcrumb Header for MacBook/Desktop */}
      <div className="hidden lg:flex items-center justify-between max-w-[1400px] mx-auto px-8 pt-8 pb-4">
        <Link href="/home" style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, color: "var(--color-text-secondary)", textDecoration: "none" }}>
          <ChevronLeft size={16} /> Back to Discover
        </Link>
        <button style={{ width: 38, height: 38, borderRadius: "50%", background: "var(--color-surface)", border: "1px solid var(--color-border)", display: "flex", alignItems: "center", cursor: "pointer", color: "var(--color-text)", justifyContent: "center" }}>
          <Bookmark size={16} />
        </button>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-4 lg:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Media Banner, Titles, Description, Requirements */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Hero Image Container */}
            <div className="relative w-full aspect-[16/10] md:aspect-[16/9] lg:aspect-[21/9] rounded-lg overflow-hidden border border-[var(--color-border)]">
              <Image
                src={audition.banner_image || `https://picsum.photos/seed/${audition.id}/800/450`}
                alt={audition.title}
                fill
                style={{ objectFit: "cover" }}
                priority
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 40%, rgba(17, 17, 17, 0.7) 100%)" }} />

              {/* Back button (Mobile Only) */}
              <Link href="/home" className="lg:hidden" style={{ position: "absolute", top: 16, left: 16, width: 38, height: 38, borderRadius: "50%", background: "var(--color-surface)", border: "1px solid var(--color-border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-text)", textDecoration: "none", zIndex: 10 }}>
                <ChevronLeft size={20} />
              </Link>

              {/* Bookmark (Mobile Only) */}
              <button className="lg:hidden" style={{ position: "absolute", top: 16, right: 16, width: 38, height: 38, borderRadius: "50%", background: "var(--color-surface)", border: "1px solid var(--color-border)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--color-text)", zIndex: 10 }}>
                <Bookmark size={16} />
              </button>
            </div>

            {/* Role Header */}
            <div>
              <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                <span style={{ padding: "3px 8px", background: "var(--color-bg-secondary)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", fontSize: 8, fontWeight: 700, color: "var(--color-accent)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  {getCategoryLabel(audition.category)}
                </span>
              </div>

              <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(24px, 4.5vw, 34px)", fontWeight: 700, letterSpacing: "-0.01em", color: "var(--color-text)", margin: "0 0 6px", lineHeight: 1.2 }}>
                {audition.title}
              </h1>

              <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                <span style={{ fontSize: 13, color: "var(--color-text-secondary)", fontWeight: 600 }}>{audition.production_house}</span>
                {audition.casting_company?.is_verified && (
                  <span style={{ display: "flex", alignItems: "center", gap: 2, fontSize: 9, fontWeight: 700, color: "var(--color-accent)", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                    · <Check size={10} strokeWidth={3} /> Verified Casting House
                  </span>
                )}
              </div>
            </div>

            {/* Mobile Key Parameters Info */}
            <div className="lg:hidden flex flex-col gap-3" style={{ margin: "0 0 12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--color-text-secondary)" }}>
                <MapPin size={14} color="var(--color-text-muted)" />
                <span>{audition.location || "Flexible"}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--color-text-secondary)" }}>
                <Calendar size={14} color="var(--color-text-muted)" />
                <span>Closes {formatDeadline(audition.deadline)}</span>
              </div>
            </div>

            {/* Role Synopsis */}
            <div>
              <h3 style={{ fontSize: 11, fontWeight: 700, color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Role Summary</h3>
              <p style={{ fontSize: 14, color: "var(--color-text)", lineHeight: 1.6, margin: 0 }}>
                {audition.description}
              </p>
            </div>

            {/* Requirements */}
            {audition.requirements && (
              <div>
                <h3 style={{ fontSize: 11, fontWeight: 700, color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Requirements</h3>
                <p style={{ fontSize: 14, color: "var(--color-text)", lineHeight: 1.6, margin: 0 }}>
                  {audition.requirements.split(".")[0] + "."}
                </p>
              </div>
            )}

            {/* Progressive Disclosure (Details dropdown) */}
            <div>
              <button
                onClick={() => setShowAllDetails(!showAllDetails)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  background: "none",
                  border: "none",
                  padding: "6px 0",
                  fontSize: 12,
                  fontWeight: 700,
                  color: "var(--color-accent)",
                  cursor: "pointer",
                }}
              >
                {showAllDetails ? "View Less Details" : "View More Details"}
                <ChevronDown size={14} style={{ transform: showAllDetails ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }} />
              </button>

              <AnimatePresence>
                {showAllDetails && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ overflow: "hidden", marginTop: 16 }}
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 20, padding: "16px 20px", background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)" }}>
                      
                      {/* Detailed requirements */}
                      {audition.requirements && (
                        <div>
                          <div style={{ fontSize: 10, fontWeight: 700, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>Full Casting Criteria</div>
                          <p style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.5, margin: 0 }}>{audition.requirements}</p>
                        </div>
                      )}

                      {/* Details grid */}
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                        <div>
                          <div style={{ fontSize: 9, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 2 }}>Submissions</div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text)" }}>{(audition.total_applications || 0).toLocaleString()} applied</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 9, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 2 }}>Timeframe</div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text)" }}>{formatDeadlineRelative(audition.deadline)}</div>
                        </div>
                      </div>

                      {/* Eligibility chips */}
                      <div>
                        <div style={{ fontSize: 10, fontWeight: 700, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>Eligibility Specs</div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                          {audition.age_min && (
                            <span style={{ padding: "4px 10px", background: "var(--color-bg-secondary)", borderRadius: "var(--radius-sm)", fontSize: 11, color: "var(--color-text-secondary)" }}>
                              Age {audition.age_min}–{audition.age_max}
                            </span>
                          )}
                          {audition.gender_preference && (
                            <span style={{ padding: "4px 10px", background: "var(--color-bg-secondary)", borderRadius: "var(--radius-sm)", fontSize: 11, color: "var(--color-text-secondary)" }}>
                              {audition.gender_preference}
                            </span>
                          )}
                          {audition.language && (
                            <span style={{ padding: "4px 10px", background: "var(--color-bg-secondary)", borderRadius: "var(--radius-sm)", fontSize: 11, color: "var(--color-text-secondary)" }}>
                              {audition.language}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* About Production */}
            {audition.director_name && (
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px", background: "var(--color-surface)", borderRadius: "var(--radius-sm)", border: "1px solid var(--color-border)" }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--color-bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <User size={16} color="var(--color-accent)" />
                </div>
                <div>
                  <div style={{ fontSize: 9, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 700, marginBottom: 2 }}>Director / Casting Manager</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "var(--color-text)" }}>{audition.director_name}</div>
                </div>
              </div>
            )}

          </div>

          {/* Right Side: Editorial Sticky Card (Desktop Only) */}
          <div className="hidden lg:flex lg:col-span-4 flex-col gap-6 sticky top-[92px]">
            <div style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", padding: 24 }}>
              <span style={{ fontSize: 9, fontWeight: 700, color: "var(--color-accent)", letterSpacing: "0.08em", textTransform: "uppercase" }}>SUBMISSION HUB</span>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, margin: "4px 0 20px", color: "var(--color-text)" }}>Application Summary</h3>
              
              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--color-border)", paddingBottom: 10 }}>
                  <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>Casting Location</span>
                  <span style={{ fontSize: 12, fontWeight: 600 }}>{audition.location || "Mumbai"}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--color-border)", paddingBottom: 10 }}>
                  <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>Casting Deadline</span>
                  <span style={{ fontSize: 12, fontWeight: 600 }}>{formatDeadline(audition.deadline)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--color-border)", paddingBottom: 10 }}>
                  <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>Registration Fee</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: isPaid ? "var(--color-accent)" : "var(--color-success)" }}>
                    {isPaid ? formatCurrency(audition.submission_fee) : "Free Application"}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: 6 }}>
                  <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>Total Applied</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "var(--color-text)" }}>{(audition.total_applications || 0).toLocaleString()} talents</span>
                </div>
              </div>

              <Link
                href={isExpired ? "#" : `/apply/${audition.id}`}
                style={{
                  display: "flex",
                  height: 48,
                  background: isExpired ? "var(--color-bg-secondary)" : "var(--color-primary)",
                  color: isExpired ? "var(--color-text-muted)" : "#FFFFFF",
                  borderRadius: "var(--radius-sm)",
                  fontWeight: 600,
                  fontSize: 13,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: isExpired ? "none" : "auto",
                }}
              >
                {isExpired ? "Casting Closed" : "Apply For Audition"}
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Sticky Apply Bar (Mobile Only) */}
      <div className="lg:hidden" style={{ position: "fixed", bottom: 0, left: 0, right: 0, padding: "16px 20px", paddingBottom: "max(16px, env(safe-area-inset-bottom))", background: "rgba(248, 246, 242, 0.9)", backdropFilter: "blur(24px)", borderTop: "1px solid var(--color-border)", zIndex: 50 }}>
        <div style={{ display: "flex", gap: 16, alignItems: "center", maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 9, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 2 }}>Casting Fee</div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: isPaid ? "var(--color-accent)" : "var(--color-success)" }}>
              {formatCurrency(audition.submission_fee)}
            </div>
          </div>
          <Link
            href={isExpired ? "#" : `/apply/${audition.id}`}
            style={{
              flex: 2,
              height: 50,
              background: isExpired ? "var(--color-bg-secondary)" : "var(--color-primary)",
              color: isExpired ? "var(--color-text-muted)" : "#FFFFFF",
              borderRadius: "var(--radius-sm)",
              fontWeight: 600,
              fontSize: 14,
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: isExpired ? "none" : "auto",
            }}
          >
            {isExpired ? "Casting Closed" : "Apply Now"}
          </Link>
        </div>
      </div>
    </div>
  );
}
