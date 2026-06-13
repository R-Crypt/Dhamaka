"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Globe, Mail, Sparkles, ArrowRight } from "lucide-react";

const ONBOARDING_SCREENS = [
  {
    title: "Discover Opportunities",
    description: "Browse curated casting calls from elite production houses, Netflix, and top commercial brands.",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=85",
    badge: "STAGE 1 / DIRECTORY"
  },
  {
    title: "Showcase Your Talent",
    description: "Build an elegant, high-fashion casting portfolio with headshots, credentials, and video reels.",
    image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=800&q=85",
    badge: "STAGE 2 / PORTFOLIO"
  },
  {
    title: "Get Discovered",
    description: "Get shortlisted directly by casting directors and track your audition milestones in real time.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=85",
    badge: "STAGE 3 / SELECTION"
  }
];

export default function WelcomePage() {
  const [slide, setSlide] = useState(0);
  const current = ONBOARDING_SCREENS[slide];

  const handleNext = () => {
    if (slide < 2) {
      setSlide(slide + 1);
    }
  };

  return (
    <div
      className="flex flex-col md:flex-row min-h-screen relative overflow-hidden bg-[var(--color-bg)]"
    >
      {/* Left side: Cinematic cover image */}
      <div className="relative w-full md:w-1/2 lg:w-3/5 h-[40vh] md:h-screen flex-shrink-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            style={{ position: "absolute", inset: 0 }}
          >
            <Image
              src={current.image}
              alt={current.title}
              fill
              style={{ objectFit: "cover", objectPosition: "center 30%" }}
              priority
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Gradients */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, #090707 0%, rgba(9,7,7,0.4) 50%, rgba(5,5,5,0.4) 100%)",
          }}
        />
        
        {/* Floating Brand Badge on left cover (Desktop only) */}
        <div className="hidden md:flex absolute top-8 left-8 items-center gap-2 z-10">
          <div style={{ width: 28, height: 28, borderRadius: 6, background: "linear-gradient(135deg, #120202, var(--color-primary))", boxShadow: "0 0 10px rgba(138, 18, 24, 0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 900, color: "white", fontFamily: "var(--font-display)" }}>D</div>
          <span style={{ fontSize: 16, fontWeight: 700, color: "white", letterSpacing: "-0.02em", fontFamily: "var(--font-display)" }}>DHAMAKA</span>
        </div>
      </div>

      {/* Right side: Interactive Slide text and Login triggers */}
      <div className="w-full md:w-1/2 lg:w-2/5 flex flex-col justify-between p-6 md:p-10 lg:p-12 bg-[var(--color-bg)] relative z-10 md:h-screen md:overflow-y-auto">
        {/* Top Header Logo (Mobile Only) */}
        <div className="md:hidden flex items-center gap-2 mb-6">
          <div style={{ width: 24, height: 24, borderRadius: 6, background: "linear-gradient(135deg, #120202, var(--color-primary))", boxShadow: "0 0 8px rgba(138, 18, 24, 0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, color: "white", fontFamily: "var(--font-display)" }}>D</div>
          <span style={{ fontSize: 14, fontWeight: 700, color: "var(--color-text)", letterSpacing: "-0.02em" }}>DHAMAKA</span>
        </div>

        {/* Content widget (Centering text) */}
        <div className="my-auto flex flex-col gap-6" style={{ maxWidth: 440, width: "100%", margin: "auto" }}>
          {/* Badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Sparkles size={11} color="var(--color-accent)" />
            <span style={{ fontSize: 9, fontWeight: 700, color: "var(--color-accent)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
              {current.badge}
            </span>
          </div>

          {/* Description slide */}
          <div style={{ minHeight: 120 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={slide}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 4vw, 34px)", fontWeight: 700, color: "var(--color-text)", margin: 0, lineHeight: 1.15 }}>
                  {current.title}
                </h1>
                <p style={{ marginTop: 12, fontSize: 14, color: "var(--color-text-secondary)", lineHeight: 1.6 }}>
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Step Indicators */}
          <div style={{ display: "flex", gap: 6, alignItems: "center", margin: "10px 0" }}>
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                onClick={() => setSlide(idx)}
                style={{
                  width: idx === slide ? 20 : 6,
                  height: 6,
                  borderRadius: 3,
                  background: idx === slide ? "var(--color-accent)" : "var(--color-border)",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              />
            ))}
          </div>

          {/* Actions */}
          <div style={{ marginTop: 12 }}>
            {slide < 2 ? (
              <button
                onClick={handleNext}
                style={{
                  width: "100%",
                  height: 52,
                  background: "var(--color-primary)",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "var(--radius-sm)",
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                Continue <ArrowRight size={14} />
              </button>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ display: "flex", flexDirection: "column", gap: 12 }}
              >
                <Link
                  href="/signup"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    height: 52,
                    background: "var(--color-primary)",
                    color: "#FFFFFF",
                    borderRadius: "var(--radius-sm)",
                    fontWeight: 600,
                    fontSize: 14,
                    textDecoration: "none",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  <Mail size={16} />
                  Register with Email
                </Link>

                <Link
                  href="/signup?provider=google"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    height: 52,
                    background: "var(--color-surface)",
                    color: "var(--color-text)",
                    borderRadius: "var(--radius-sm)",
                    fontWeight: 600,
                    fontSize: 14,
                    textDecoration: "none",
                    fontFamily: "var(--font-body)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <Globe size={16} />
                  Register with Google
                </Link>

                <Link
                  href="/home"
                  onClick={() => {
                    document.cookie = "dhamaka_demo_mode=true; path=/";
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    height: 52,
                    background: "rgba(212, 175, 55, 0.08)",
                    color: "#D4AF37",
                    borderRadius: "var(--radius-sm)",
                    fontWeight: 600,
                    fontSize: 14,
                    textDecoration: "none",
                    fontFamily: "var(--font-body)",
                    border: "1px solid rgba(212, 175, 55, 0.3)",
                    boxShadow: "0 0 15px rgba(212, 175, 55, 0.15)",
                    transition: "all 0.2s",
                  }}
                >
                  Continue to Demo ✦
                </Link>

                <p style={{ textAlign: "center", fontSize: 13, color: "var(--color-text-secondary)", marginTop: 16 }}>
                  Already registered?{" "}
                  <Link href="/login" style={{ color: "var(--color-accent)", fontWeight: 700, textDecoration: "none" }}>
                    Sign in
                  </Link>
                </p>
              </motion.div>
            )}
          </div>
        </div>

        {/* Footer info (Desktop only) */}
        <div className="hidden md:block text-center" style={{ fontSize: 11, color: "var(--color-text-muted)", marginTop: 24 }}>
          © 2026 DHAMAKA Casting. Quiet Luxury Talent Ecosystem.
        </div>
      </div>
    </div>
  );
}
