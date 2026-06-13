"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Bell } from "lucide-react";
import { useUIStore } from "@/store/ui-store";

const PAGE_TITLES: Record<string, string> = {
  "/home": "DHAMAKA",
  "/discover": "Discover",
  "/notifications": "Notifications",
  "/profile": "My Profile",
  "/saved": "Saved",
  "/leaderboard": "Leaderboard",
  "/events": "Events",
  "/membership": "Membership",
};

export default function AppHeader() {
  const pathname = usePathname();
  const { unreadCount } = useUIStore();

  const title = Object.keys(PAGE_TITLES).find((key) => pathname.startsWith(key))
    ? PAGE_TITLES[Object.keys(PAGE_TITLES).find((key) => pathname.startsWith(key))!]
    : "DHAMAKA";

  const isDhamaka = title === "DHAMAKA";

  return (
    <header
      className="md:hidden flex"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        height: "var(--header-height)",
        background: "rgba(9, 7, 7, 0.85)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderBottom: "1px solid var(--color-border)",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
      }}
    >
      {/* Left: Brand or page title */}
      {isDhamaka ? (
        <Link href="/home" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: "var(--radius-sm)",
              background: "linear-gradient(135deg, #120202, var(--color-primary))",
              boxShadow: "0 0 8px rgba(138, 18, 24, 0.45)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              fontWeight: 900,
              color: "white",
              fontFamily: "var(--font-display)",
            }}
          >
            D
          </div>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 18,
              fontWeight: 700,
              color: "var(--color-text)",
              letterSpacing: "-0.03em",
            }}
          >
            DHAMAKA
          </span>
        </Link>
      ) : (
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 18,
            fontWeight: 700,
            color: "var(--color-text)",
            margin: 0,
            letterSpacing: "-0.02em",
          }}
        >
          {title}
        </h2>
      )}

      {/* Right: actions */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <Link
          href="/discover"
          style={{
            width: 38,
            height: 38,
            borderRadius: "var(--radius-sm)",
            background: "var(--glass-bg)",
            border: "1px solid var(--glass-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--color-text-secondary)",
            textDecoration: "none",
          }}
        >
          <Search size={18} />
        </Link>

        <Link
          href="/notifications"
          style={{
            width: 38,
            height: 38,
            borderRadius: "var(--radius-sm)",
            background: "var(--glass-bg)",
            border: "1px solid var(--glass-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--color-text-secondary)",
            textDecoration: "none",
            position: "relative",
          }}
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <div
              style={{
                position: "absolute",
                top: 6,
                right: 6,
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "var(--color-accent)",
                border: "1.5px solid var(--color-bg)",
              }}
            />
          )}
        </Link>
      </div>
    </header>
  );
}
