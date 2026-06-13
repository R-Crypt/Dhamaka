"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import AuditionCard from "./audition-card";
import { Audition } from "@/types";

interface ScrollRowProps {
  title: string;
  auditions: Audition[];
  seeAllHref?: string;
  cardSize?: "sm" | "md" | "lg";
}

export default function ScrollRow({ title, auditions, seeAllHref, cardSize = "md" }: ScrollRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!auditions.length) return null;

  return (
    <section style={{ marginBottom: 32 }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 20px",
          marginBottom: 14,
        }}
      >
        <h2 className="section-title" style={{ margin: 0, fontSize: 16 }}>
          {title}
        </h2>

        {seeAllHref && (
          <Link
            href={seeAllHref}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              fontSize: 12,
              color: "var(--color-primary)",
              fontWeight: 600,
              textDecoration: "none",
              letterSpacing: "0.02em",
            }}
          >
            See all <ChevronRight size={14} />
          </Link>
        )}
      </div>

      {/* Scroll container */}
      <div
        ref={scrollRef}
        className="no-scrollbar scroll-snap-x"
        style={{
          display: "flex",
          gap: 12,
          overflowX: "auto",
          paddingLeft: 20,
          paddingRight: 20,
          paddingBottom: 4,
        }}
      >
        {auditions.map((audition, i) => (
          <div
            key={audition.id}
            style={{
              opacity: 0,
              animation: `fadeInUp 0.4s ease forwards`,
              animationDelay: `${i * 60}ms`,
            }}
          >
            <AuditionCard audition={audition} size={cardSize} />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
