"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Play, Bookmark } from "lucide-react";
import { Audition } from "@/types";
import { formatCurrency } from "@/lib/utils";

interface HeroBannerProps {
  auditions: Audition[];
}

export default function HeroBanner({ auditions }: HeroBannerProps) {
  const [current, setCurrent] = useState(0);
  const [isHolding, setIsHolding] = useState(false);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % auditions.length);
  }, [auditions.length]);

  useEffect(() => {
    if (isHolding) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next, isHolding]);

  if (!auditions.length) return null;

  const featured = auditions[current];

  return (
    <div
      style={{ position: "relative", width: "100%", aspectRatio: "9/14", maxHeight: "78vh", overflow: "hidden" }}
      onPointerDown={() => setIsHolding(true)}
      onPointerUp={() => setIsHolding(false)}
    >
      {/* Images */}
      <AnimatePresence mode="sync">
        <motion.div
          key={featured.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          style={{ position: "absolute", inset: 0 }}
        >
          <Image
            src={featured.banner_image || `https://picsum.photos/seed/${featured.id}/800/1200`}
            alt={featured.title}
            fill
            style={{ objectFit: "cover", objectPosition: "center top" }}
            priority
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradient layers */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, #050505 0%, rgba(5,5,5,0.6) 35%, rgba(5,5,5,0.1) 60%, rgba(5,5,5,0.4) 100%)" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(229,9,20,0.08) 0%, transparent 50%)" }} />

      {/* Progress dots */}
      <div style={{ position: "absolute", top: 16, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 6, zIndex: 5 }}>
        {auditions.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            style={{
              height: 3,
              width: i === current ? 24 : 6,
              borderRadius: 2,
              background: i === current ? "var(--color-primary)" : "rgba(255,255,255,0.3)",
              border: "none",
              cursor: "pointer",
              transition: "all 0.4s ease",
              padding: 0,
            }}
          />
        ))}
      </div>

      {/* Bottom content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={featured.id + "-content"}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "0 20px 28px",
            zIndex: 5,
          }}
        >
          {/* Company */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "4px 12px",
              background: "rgba(200, 169, 107, 0.12)",
              border: "1px solid rgba(200, 169, 107, 0.25)",
              borderRadius: "var(--radius-sm)",
              marginBottom: 10,
            }}
          >
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--color-accent)" }} />
            <span style={{ fontSize: 10, fontWeight: 600, color: "var(--color-accent)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
              {featured.production_house}
            </span>
          </div>

          {/* Title */}
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(26px, 7vw, 36px)",
              fontWeight: 400, /* Editorial light-weighted look */
              letterSpacing: "-0.01em",
              color: "white",
              lineHeight: 1.15,
              margin: "0 0 8px",
            }}
          >
            {featured.title}
          </h1>

          {/* Meta */}
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", margin: "0 0 16px", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", lineHeight: 1.5 }}>
            {featured.description}
          </p>

          {/* Fee + CTA */}
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Link
              href={`/auditions/${featured.id}`}
              style={{
                flex: 1,
                height: 48,
                background: "var(--color-primary)",
                color: "white",
                borderRadius: "var(--radius-sm)",
                fontWeight: 600,
                fontSize: 14,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                boxShadow: "0 4px 14px rgba(0,0,0,0.3)",
                letterSpacing: "0.02em",
              }}
            >
              <Play size={14} fill="white" />
              Apply Now
              {featured.submission_fee === 0 ? (
                <span style={{ fontSize: 10, padding: "2px 8px", background: "rgba(255,255,255,0.15)", borderRadius: "var(--radius-sm)" }}>FREE</span>
              ) : (
                <span style={{ fontSize: 10, padding: "2px 8px", background: "rgba(255,255,255,0.15)", borderRadius: "var(--radius-sm)" }}>{formatCurrency(featured.submission_fee)}</span>
              )}
            </Link>

            <button
              style={{
                width: 48,
                height: 48,
                borderRadius: "var(--radius-sm)",
                background: "rgba(255, 255, 255, 0.12)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "white",
                flexShrink: 0,
              }}
            >
              <Bookmark size={18} />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      <style>{`
        @keyframes pulseRed {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}
