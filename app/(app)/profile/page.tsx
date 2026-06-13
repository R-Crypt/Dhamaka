"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Settings, Bookmark, Send, Award, MapPin, Grid, Shield, Check, Clock, Trash2, ArrowRight, ChevronRight } from "lucide-react";
import { MOCK_SUBMISSIONS, MOCK_AUDITIONS } from "@/lib/mock-data";
import { getStatusLabel, getStatusColor, formatDate, getCategoryLabel, formatCurrency } from "@/lib/utils";

const MOCK_USER = {
  full_name: "Arjun Sharma",
  role: "Lead Actor / Theatre Specialist",
  city: "Mumbai, MH",
  profile_photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=85",
  profile_strength: 78,
  portfolio_photos: [
    "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80",
    "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=400&q=80",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80"
  ]
};

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("portfolio");
  const [savedList, setSavedList] = useState(MOCK_AUDITIONS.slice(0, 3));

  const handleRemoveSaved = (id: string) => {
    setSavedList((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div style={{ minHeight: "100dvh", background: "var(--color-bg)", paddingBottom: 80 }}>
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-10">
        
        {/* Responsive Grid Shell */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Avatar & Personal Metadata Card */}
          <div className="lg:col-span-4 flex flex-col gap-6 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm p-6">
            
            {/* Avatar & Counts Row */}
            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <div style={{ width: 72, height: 72, borderRadius: "50%", overflow: "hidden", position: "relative", border: "2px solid var(--color-border)", flexShrink: 0 }}>
                <Image
                  src={MOCK_USER.profile_photo}
                  alt={MOCK_USER.full_name}
                  fill
                  style={{ objectFit: "cover" }}
                  priority
                />
              </div>

              {/* Stats overview */}
              <div style={{ flex: 1, display: "flex", justifyContent: "space-around", textAlign: "center" }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "var(--color-text)" }}>{MOCK_SUBMISSIONS.length}</div>
                  <div style={{ fontSize: 8, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.04em", marginTop: 2 }}>Submits</div>
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "var(--color-text)" }}>{savedList.length}</div>
                  <div style={{ fontSize: 8, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.04em", marginTop: 2 }}>Saved</div>
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "var(--color-accent)" }}>{MOCK_USER.profile_strength}%</div>
                  <div style={{ fontSize: 8, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.04em", marginTop: 2 }}>Strength</div>
                </div>
              </div>
            </div>

            {/* Name / Description */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                <h1 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "var(--color-text)", margin: 0 }}>
                  {MOCK_USER.full_name}
                </h1>
                <Shield size={14} color="var(--color-accent)" fill="var(--color-accent-muted)" />
              </div>
              <div style={{ fontSize: 12, color: "var(--color-text-secondary)", fontWeight: 500 }}>{MOCK_USER.role}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "var(--color-text-muted)", marginTop: 4 }}>
                <MapPin size={11} />
                <span>{MOCK_USER.city}</span>
              </div>
            </div>

            {/* Profile Strength Line Slider */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontWeight: 600, color: "var(--color-text-secondary)", marginBottom: 6 }}>
                <span>Profile Standing</span>
                <span>{MOCK_USER.profile_strength}%</span>
              </div>
              <div style={{ height: 3, background: "var(--color-border)", borderRadius: 1.5, overflow: "hidden" }}>
                <div style={{ width: `${MOCK_USER.profile_strength}%`, height: "100%", background: "var(--color-accent)" }} />
              </div>
            </div>

            {/* Action buttons */}
            <div style={{ display: "flex", gap: 10 }}>
              <button style={{ flex: 1, height: 36, background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", fontSize: 12, fontWeight: 600, color: "var(--color-text)", cursor: "pointer" }}>
                Edit Profile
              </button>
              <Link href="/membership" style={{ flex: 1, height: 36, background: "var(--color-primary)", color: "#FFFFFF", border: "none", borderRadius: "var(--radius-sm)", fontSize: 12, fontWeight: 600, textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                Upgrade Tier
              </Link>
            </div>

          </div>

          {/* Right Column: Interactive Tabs Panel */}
          <div className="lg:col-span-8 flex flex-col bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm overflow-hidden">
            
            {/* Tabs Row */}
            <div style={{ borderBottom: "1px solid var(--color-border)", background: "var(--color-surface)" }}>
              <div style={{ display: "flex" }}>
                {[
                  { id: "portfolio", icon: Grid, label: "PORTFOLIO" },
                  { id: "applications", icon: Send, label: "SUBMISSIONS" },
                  { id: "saved", icon: Bookmark, label: "SAVED" },
                  { id: "settings", icon: Settings, label: "SETTINGS" }
                ].map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      style={{
                        flex: 1,
                        height: 48,
                        background: "none",
                        border: "none",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 3,
                        cursor: "pointer",
                        position: "relative",
                      }}
                    >
                      <tab.icon size={16} color={isActive ? "var(--color-primary)" : "var(--color-text-subtle)"} />
                      <span style={{ fontSize: 8, fontWeight: 700, color: isActive ? "var(--color-primary)" : "var(--color-text-subtle)", letterSpacing: "0.04em" }}>{tab.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="profile-tab-line"
                          style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: "var(--color-primary)" }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tab Contents Container */}
            <div style={{ padding: "24px" }}>
              <AnimatePresence mode="wait">
                {/* 1. PORTFOLIO GRID */}
                {activeTab === "portfolio" && (
                  <motion.div
                    key="portfolio"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(160px, 100%), 1fr))", gap: 10 }}
                  >
                    {MOCK_USER.portfolio_photos.map((src, i) => (
                      <div key={i} style={{ width: "100%", aspectRatio: "1/1", borderRadius: "var(--radius-sm)", overflow: "hidden", position: "relative", border: "1px solid var(--color-border)" }}>
                        <Image src={src} alt="Headshot" fill style={{ objectFit: "cover" }} />
                      </div>
                    ))}
                  </motion.div>
                )}

                {/* 2. SUBMISSIONS LIST */}
                {activeTab === "applications" && (
                  <motion.div
                    key="applications"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ display: "flex", flexDirection: "column", gap: 12 }}
                  >
                    {MOCK_SUBMISSIONS.map((sub) => (
                      <div key={sub.id} style={{ padding: "14px", background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 34, height: 46, borderRadius: "var(--radius-sm)", overflow: "hidden", position: "relative", flexShrink: 0 }}>
                          <Image src={sub.audition?.banner_image || `https://picsum.photos/seed/${sub.audition_id}/80/100`} alt="" fill style={{ objectFit: "cover" }} />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--color-text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {sub.audition?.title}
                          </div>
                          <div style={{ fontSize: 11, color: "var(--color-text-secondary)", marginTop: 2 }}>{sub.audition?.production_house}</div>
                        </div>
                        <span
                          className={getStatusColor(sub.status)}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            padding: "2px 8px",
                            borderRadius: "var(--radius-sm)",
                            fontSize: 8,
                            fontWeight: 700,
                            border: "1px solid",
                            textTransform: "uppercase",
                            letterSpacing: "0.04em"
                          } as React.CSSProperties}
                        >
                          {getStatusLabel(sub.status)}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                )}

                {/* 3. SAVED ROLES LIST */}
                {activeTab === "saved" && (
                  <motion.div
                    key="saved"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ display: "flex", flexDirection: "column", gap: 12 }}
                  >
                    {savedList.map((aud) => (
                      <div key={aud.id} style={{ padding: "14px", background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", display: "flex", flexDirection: "column", gap: 12 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                          <div>
                            <h3 style={{ fontSize: 14, fontWeight: 700, color: "var(--color-text)", margin: 0 }}>{aud.title}</h3>
                            <p style={{ fontSize: 11, color: "var(--color-text-secondary)", margin: "2px 0 0" }}>{aud.production_house}</p>
                          </div>
                          <span style={{ fontSize: 11, fontWeight: 700, color: aud.submission_fee === 0 ? "var(--color-success)" : "var(--color-accent)" }}>
                            {aud.submission_fee === 0 ? "Free" : formatCurrency(aud.submission_fee)}
                          </span>
                        </div>
                        
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <button onClick={() => handleRemoveSaved(aud.id)} style={{ background: "none", border: "none", fontSize: 11, fontWeight: 600, color: "var(--color-text-secondary)", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                            <Trash2 size={11} /> Remove
                          </button>
                          <Link href={`/apply/${aud.id}`} style={{ display: "flex", alignItems: "center", gap: 4, padding: "6px 12px", background: "var(--color-primary)", color: "#FFFFFF", borderRadius: "var(--radius-sm)", fontSize: 11, fontWeight: 600, textDecoration: "none" }}>
                            Apply <ArrowRight size={11} />
                          </Link>
                        </div>
                      </div>
                    ))}
                    
                    {savedList.length === 0 && (
                      <div style={{ textAlign: "center", padding: "30px 0" }}>
                        <p style={{ fontSize: 12, color: "var(--color-text-muted)" }}>No saved roles matches.</p>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* 4. SETTINGS LIST */}
                {activeTab === "settings" && (
                  <motion.div
                    key="settings"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ display: "flex", flexDirection: "column", gap: 10 }}
                  >
                    {[
                      { label: "Account Configurations", desc: "Security and updates" },
                      { label: "Sign Out", desc: "Exit session" }
                    ].map((item, idx) => (
                      <div key={idx} style={{ padding: "14px 16px", background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text)" }}>{item.label}</div>
                          <div style={{ fontSize: 11, color: "var(--color-text-secondary)", marginTop: 2 }}>{item.desc}</div>
                        </div>
                        <ChevronRight size={14} color="var(--color-text-subtle)" />
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

function ChevronRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
