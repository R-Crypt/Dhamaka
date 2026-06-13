"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Check, Crown, Award, Star } from "lucide-react";

// Mock leaderboard data
const LEADERBOARD = [
  { rank: 1, name: "Priya Mehta", city: "Mumbai", photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80", apps: 47, shortlisted: 12, selected: 3, score: 98, is_verified: true, tier: "platinum" },
  { rank: 2, name: "Rohan Verma", city: "Delhi", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80", apps: 39, shortlisted: 10, selected: 2, score: 94, is_verified: true, tier: "gold" },
  { rank: 3, name: "Anjali Singh", city: "Chennai", photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&q=80", apps: 52, shortlisted: 8, selected: 2, score: 91, is_verified: false, tier: "gold" },
  { rank: 4, name: "Karan Shah", city: "Bangalore", photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80", apps: 31, shortlisted: 7, selected: 1, score: 87, is_verified: true, tier: "silver" },
  { rank: 5, name: "Deepa Nair", city: "Hyderabad", photo: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=100&q=80", apps: 44, shortlisted: 6, selected: 1, score: 83, is_verified: false, tier: "silver" },
];

export default function LeaderboardPage() {
  return (
    <div style={{ padding: "20px", minHeight: "100dvh", background: "var(--color-bg)", paddingBottom: 60 }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 32, paddingTop: "max(24px, env(safe-area-inset-top, 24px))" }}>
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "4px 10px",
            border: "1px solid var(--color-border)",
            background: "var(--color-surface)",
            borderRadius: "var(--radius-sm)",
            marginBottom: 14,
          }}
        >
          <span style={{ fontSize: 9, fontWeight: 700, color: "var(--color-accent)", letterSpacing: "0.1em", textTransform: "uppercase" }}>TALENT INDEX / JUNE</span>
        </motion.div>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 700, color: "var(--color-text)", margin: "0 0 4px" }}>Leaderboard</h1>
        <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: 0 }}>Top rated performers this month</p>
      </div>

      {/* Top 3 podium (Editorial Block Layout) */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 12, marginBottom: 32 }}>
        {[LEADERBOARD[1], LEADERBOARD[0], LEADERBOARD[2]].map((entry, idx) => {
          const heights = [100, 130, 80];
          const actualRank = idx === 0 ? 2 : idx === 1 ? 1 : 3;
          const isFirst = actualRank === 1;
          
          return (
            <motion.div
              key={entry.rank}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              style={{ flex: 1, maxWidth: 110, textAlign: "center" }}
            >
              <div style={{ position: "relative", marginBottom: 12 }}>
                <div style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  overflow: "hidden",
                  margin: "0 auto",
                  border: isFirst ? "2px solid var(--color-accent)" : "1px solid var(--color-border)",
                }}>
                  <Image src={entry.photo} alt={entry.name} width={56} height={56} style={{ objectFit: "cover" }} />
                </div>
                {isFirst && (
                  <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)" }}>
                    <Crown size={14} color="var(--color-accent)" />
                  </div>
                )}
                <div style={{
                  position: "absolute",
                  bottom: -6,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: isFirst ? "var(--color-accent)" : "var(--color-primary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 9,
                  fontWeight: 700,
                  color: "#FFFFFF"
                }}>
                  {actualRank}
                </div>
              </div>

              <div style={{
                height: heights[idx],
                background: "var(--color-surface)",
                border: isFirst ? "1px solid var(--color-accent)" : "1px solid var(--color-border)",
                borderRadius: "var(--radius-sm) var(--radius-sm) 0 0",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-end",
                padding: "12px 6px"
              }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--color-text)", marginBottom: 2, overflow: "hidden", textOverflow: "ellipsis", width: "100%", whiteSpace: "nowrap" }}>
                  {entry.name.split(" ")[0]}
                </div>
                <div style={{ fontSize: 9, color: "var(--color-text-secondary)" }}>{entry.city}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: isFirst ? "var(--color-accent)" : "var(--color-text)", marginTop: 6 }}>
                  {entry.score}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Full list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {LEADERBOARD.map((entry, i) => {
          const isTop3 = entry.rank <= 3;
          return (
            <motion.div
              key={entry.rank}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.08 }}
              style={{
                padding: "14px 16px",
                background: "var(--color-surface)",
                borderRadius: "var(--radius-md)",
                border: isTop3 ? "1px solid var(--color-accent)" : "1px solid var(--color-border)",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              {/* Rank */}
              <div style={{
                width: 24,
                fontFamily: "var(--font-display)",
                fontSize: 16,
                fontWeight: 700,
                color: isTop3 ? "var(--color-accent)" : "var(--color-text-secondary)",
                textAlign: "center",
                flexShrink: 0
              }}>
                {entry.rank}
              </div>

              {/* Avatar */}
              <div style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                overflow: "hidden",
                border: `1px solid ${isTop3 ? "var(--color-accent)" : "var(--color-border)"}`,
                flexShrink: 0
              }}>
                <Image src={entry.photo} alt={entry.name} width={40} height={40} style={{ objectFit: "cover" }} />
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "var(--color-text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{entry.name}</span>
                  {entry.is_verified && <Check size={11} color="var(--color-accent)" strokeWidth={3} />}
                </div>
                <div style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>
                  {entry.city} · {entry.apps} apps · {entry.shortlisted} shortlisted
                </div>
              </div>

              {/* Score */}
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "var(--color-text)" }}>{entry.score}</div>
                <div style={{ fontSize: 8, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>RATING</div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
