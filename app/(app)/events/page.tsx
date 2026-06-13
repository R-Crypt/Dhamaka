"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, MapPin, Ticket, Check } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface IndustryEvent {
  id: string;
  title: string;
  host: string;
  date: string;
  time: string;
  location: string;
  is_online: boolean;
  price: number;
  banner: string;
  description: string;
  spots_left: number;
  category: "workshop" | "masterclass" | "networking";
}

const MOCK_EVENTS: IndustryEvent[] = [
  {
    id: "e1",
    title: "Mastering the Audition Room",
    host: "ZOYA AKHTAR / DIRECTOR",
    date: "2026-06-25",
    time: "2:00 PM - 5:00 PM",
    location: "Prithvi Theatre, Mumbai",
    is_online: false,
    price: 1499,
    banner: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=800&q=80",
    description: "Learn how to capture directors' attention in under 30 seconds. Includes live monologue critiques, body language analysis, and camera techniques.",
    spots_left: 12,
    category: "masterclass",
  },
  {
    id: "e2",
    title: "Netflix India Creator Meetup",
    host: "NETFLIX CASTING DIRECTORS",
    date: "2026-07-02",
    time: "6:00 PM - 9:00 PM",
    location: "Soho House, Mumbai",
    is_online: false,
    price: 0,
    banner: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
    description: "An exclusive networking event for gold and platinum DHAMAKA members to pitch and connect directly with Netflix producers and showrunners.",
    spots_left: 24,
    category: "networking",
  },
  {
    id: "e3",
    title: "Acting for OTT vs Cinema",
    host: "NATIONAL SCHOOL OF DRAMA ALUMNI",
    date: "2026-07-10",
    time: "4:00 PM - 6:00 PM",
    location: "Zoom Interactive",
    is_online: true,
    price: 499,
    banner: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80",
    description: "Understand the subtle differences between playing for the big silver screen versus close-ups in mobile OTT formats. Interactive workshop with screen scripts.",
    spots_left: 150,
    category: "workshop",
  },
];

export default function EventsPage() {
  const [rsvped, setRsvped] = useState<Record<string, boolean>>({});

  const handleRsvp = (id: string) => {
    setRsvped((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{ padding: "20px", minHeight: "100dvh", background: "var(--color-bg)", paddingBottom: 60 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28, paddingTop: "max(24px, env(safe-area-inset-top, 24px))" }}>
        <Link href="/profile" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 38, height: 38, borderRadius: "50%", background: "var(--color-surface)", border: "1px solid var(--color-border)", color: "var(--color-text)", textDecoration: "none" }}>
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700, color: "var(--color-text)", margin: 0, letterSpacing: "-0.02em" }}>Industry Events</h1>
          <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: "2px 0 0" }}>Masterclasses, networking & workshops</p>
        </div>
      </div>

      {/* Events grid */}
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {MOCK_EVENTS.map((ev, i) => {
          const isRegistered = !!rsvped[ev.id];
          return (
            <motion.div
              key={ev.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Event Image Banner */}
              <div style={{ height: 160, position: "relative" }}>
                <Image
                  src={ev.banner}
                  alt={ev.title}
                  fill
                  style={{ objectFit: "cover" }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(248,246,242,0.1) 0%, rgba(17,17,17,0.4) 100%)" }} />
                
                {/* Event Category Badge */}
                <span style={{
                  position: "absolute",
                  top: 12,
                  left: 12,
                  padding: "4px 10px",
                  background: "var(--color-surface)",
                  borderRadius: "var(--radius-sm)",
                  fontSize: 8,
                  fontWeight: 700,
                  color: "var(--color-text)",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  border: "1px solid var(--color-border)",
                }}>
                  {ev.category}
                </span>

                {/* Spot warning badge */}
                {ev.spots_left < 30 && !isRegistered && (
                  <span style={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    padding: "4px 10px",
                    background: "var(--color-accent-muted)",
                    borderRadius: "var(--radius-sm)",
                    fontSize: 8,
                    fontWeight: 700,
                    color: "var(--color-accent)",
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    border: "1px solid var(--color-accent)",
                  }}>
                    Limited Seats
                  </span>
                )}
              </div>

              {/* Event details */}
              <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: 14 }}>
                <div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "var(--color-text)", margin: "0 0 4px", lineHeight: 1.3 }}>{ev.title}</h3>
                  <p style={{ fontSize: 11, color: "var(--color-accent)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", margin: 0 }}>{ev.host}</p>
                </div>

                <p style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.5, margin: 0 }}>
                  {ev.description}
                </p>

                {/* Info row */}
                <div style={{ display: "flex", flexDirection: "column", gap: 6, margin: "2px 0" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--color-text-secondary)" }}>
                    <Calendar size={13} color="var(--color-text-muted)" />
                    <span>{ev.date} · {ev.time}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--color-text-secondary)" }}>
                    <MapPin size={13} color="var(--color-text-muted)" />
                    <span>{ev.location}</span>
                  </div>
                </div>

                <div style={{ height: 1, background: "var(--color-border)", margin: "2px 0" }} />

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <span style={{ fontSize: 9, color: "var(--color-text-muted)", display: "block", marginBottom: 2, textTransform: "uppercase", letterSpacing: "0.04em" }}>Access Fee</span>
                    <span style={{ fontSize: 16, fontWeight: 700, color: ev.price === 0 ? "var(--color-success)" : "var(--color-text)" }}>
                      {ev.price === 0 ? "Complimentary" : formatCurrency(ev.price)}
                    </span>
                  </div>

                  <button
                    onClick={() => handleRsvp(ev.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "10px 20px",
                      background: isRegistered ? "transparent" : "var(--color-primary)",
                      color: isRegistered ? "var(--color-success)" : "#FFFFFF",
                      border: isRegistered ? "1px solid var(--color-success)" : "none",
                      borderRadius: "var(--radius-sm)",
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {isRegistered ? (
                      <>
                        <Check size={14} strokeWidth={2.5} /> Registered
                      </>
                    ) : (
                      <>
                        <Ticket size={14} /> RSVP Access
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
