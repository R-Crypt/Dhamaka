"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Bookmark, BookmarkCheck, MapPin, Calendar, Zap } from "lucide-react";
import { useState } from "react";
import { Audition } from "@/types";
import { formatDeadlineRelative, formatCurrency, getCategoryLabel } from "@/lib/utils";

interface AuditionCardProps {
  audition: Audition;
  size?: "sm" | "md" | "lg";
}

export default function AuditionCard({ audition, size = "md" }: AuditionCardProps) {
  const [saved, setSaved] = useState(false);

  const dimensions = {
    sm: { width: 140, height: 200, fontSize: 12 },
    md: { width: 180, height: 260, fontSize: 13 },
    lg: { width: 220, height: 320, fontSize: 14 },
  }[size];

  return (
    <motion.div
      whileHover={{ scale: 1.04, y: -6 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="scroll-snap-item group"
      style={{ width: dimensions.width, flexShrink: 0, position: "relative" }}
    >
      <Link href={`/auditions/${audition.id}`} style={{ textDecoration: "none", display: "block" }}>
        {/* Poster */}
        <div
          style={{
            width: dimensions.width,
            height: dimensions.height,
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
            position: "relative",
            background: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            boxShadow: "0 6px 20px rgba(0, 0, 0, 0.55)",
            transition: "border-color 0.3s ease, box-shadow 0.3s ease",
          }}
          className="group-hover:border-[var(--color-primary)] group-hover:shadow-[0_0_20px_rgba(229,9,20,0.3)]"
        >
          <Image
            src={audition.banner_image || `https://picsum.photos/seed/${audition.id}/400/600`}
            alt={audition.title}
            fill
            sizes={`${dimensions.width}px`}
            style={{ objectFit: "cover" }}
          />

          {/* Gradient overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to top, rgba(5,5,5,0.95) 0%, rgba(5,5,5,0.4) 50%, rgba(5,5,5,0.2) 100%)",
            }}
          />

          {/* Top badges */}
          <div
            style={{
              position: "absolute",
              top: 8,
              left: 8,
              right: 8,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            {/* Category badge */}
            <span
              style={{
                padding: "3px 8px",
                background: "rgba(17, 17, 17, 0.75)",
                backdropFilter: "blur(8px)",
                borderRadius: "var(--radius-sm)",
                fontSize: 9,
                fontWeight: 600,
                color: "var(--color-gold-light)",
                letterSpacing: "0.06em",
                border: "1px solid rgba(255,255,255,0.1)",
                textTransform: "uppercase",
              }}
            >
              {getCategoryLabel(audition.category)}
            </span>

            {/* Fee badge */}
            <span
              style={{
                padding: "3px 8px",
                background: audition.submission_fee === 0
                  ? "rgba(31, 81, 53, 0.25)" /* Deep Forest success */
                  : "var(--color-primary-muted)",
                backdropFilter: "blur(8px)",
                borderRadius: "var(--radius-sm)",
                fontSize: 9,
                fontWeight: 700,
                color: audition.submission_fee === 0 ? "#82c3a6" : "var(--color-primary)",
                letterSpacing: "0.02em",
                border: `1px solid ${audition.submission_fee === 0 ? "rgba(31, 81, 53, 0.35)" : "rgba(138, 18, 24, 0.35)"}`,
              }}
            >
              {formatCurrency(audition.submission_fee)}
            </span>
          </div>

          {/* Bottom content */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: "8px 10px 10px",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: dimensions.fontSize,
                fontWeight: 700,
                color: "white",
                lineHeight: 1.2,
                marginBottom: 4,
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {audition.title}
            </div>

            <div
              style={{
                fontSize: 10,
                color: "var(--color-text-secondary)",
                fontWeight: 500,
                marginBottom: 6,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {audition.production_house}
            </div>

            {/* Meta row */}
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              {audition.location && (
                <span style={{ display: "flex", alignItems: "center", gap: 2, fontSize: 9, color: "var(--color-text-muted)" }}>
                  <MapPin size={8} />
                  {audition.location}
                </span>
              )}
              <span style={{ display: "flex", alignItems: "center", gap: 2, fontSize: 9, color: "var(--color-text-muted)" }}>
                <Calendar size={8} />
                {formatDeadlineRelative(audition.deadline)}
              </span>
            </div>
          </div>
        </div>
      </Link>

      {/* Bookmark button */}
      <motion.button
        whileTap={{ scale: 0.85 }}
        onClick={(e) => {
          e.preventDefault();
          setSaved(!saved);
        }}
        style={{
          position: "absolute",
          top: 8 + dimensions.height - 30,
          right: -6,
          width: 32,
          height: 32,
          borderRadius: "var(--radius-sm)",
          background: saved ? "rgba(138, 18, 24, 0.25)" : "rgba(17, 17, 17, 0.75)",
          backdropFilter: "blur(8px)",
          border: `1px solid ${saved ? "rgba(138, 18, 24, 0.45)" : "rgba(255,255,255,0.15)"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 2,
        }}
      >
        {saved ? (
          <BookmarkCheck size={14} color="var(--color-accent)" />
        ) : (
          <Bookmark size={14} color="white" />
        )}
      </motion.button>

      {/* Hot badge */}
      {audition.total_applications && audition.total_applications > 3000 && (
        <div
          style={{
            position: "absolute",
            top: -8,
            left: 8,
            display: "flex",
            alignItems: "center",
            gap: 3,
            padding: "2px 8px",
            background: "var(--color-accent)",
            borderRadius: "var(--radius-sm)",
            fontSize: 9,
            fontWeight: 700,
            color: "white",
            letterSpacing: "0.06em",
            boxShadow: "var(--shadow-glow-red)",
          }}
        >
          <Zap size={8} />
          HOT
        </div>
      )}
    </motion.div>
  );
}
