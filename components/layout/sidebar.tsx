"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Home, Film, Plus, Bell, User, Bookmark, 
  Award, Sparkles, Settings, LogOut, Check
} from "lucide-react";
import { useUIStore } from "@/store/ui-store";

const PRIMARY_MENU = [
  { id: "home", label: "Discover Feed", icon: Home, href: "/home" },
  { id: "auditions", label: "Casting Stack", icon: Film, href: "/discover" },
  { id: "apply", label: "Apply Hub", icon: Plus, href: "/apply" },
  { id: "activity", label: "Notifications", icon: Bell, href: "/notifications" },
  { id: "profile", label: "My Profile", icon: User, href: "/profile" },
];

const SECONDARY_MENU = [
  { id: "saved", label: "Saved Roles", icon: Bookmark, href: "/profile?tab=saved" },
  { id: "leaderboard", label: "Leaderboard", icon: Award, href: "/leaderboard" },
  { id: "membership", label: "Membership", icon: Sparkles, href: "/membership" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { unreadCount } = useUIStore();

  return (
    <aside
      className="hidden md:flex flex-col w-[260px] border-r border-[var(--color-border)] h-screen sticky top-0 bg-[var(--color-bg-secondary)] flex-shrink-0"
      style={{
        padding: "32px 20px",
        justifyContent: "space-between",
        boxShadow: "4px 0 20px rgba(0, 0, 0, 0.4)",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        {/* Editorial Brand Section */}
        <Link href="/home" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10, paddingLeft: 8 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "var(--radius-sm)",
              background: "linear-gradient(135deg, #120202, var(--color-primary))",
              boxShadow: "0 0 10px rgba(138, 18, 24, 0.45)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              fontWeight: 900,
              color: "white",
              fontFamily: "var(--font-display)",
            }}
          >
            D
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 20,
                fontWeight: 700,
                color: "var(--color-text)",
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
              }}
            >
              DHAMAKA
            </span>
            <span
              style={{
                fontSize: 8,
                fontWeight: 700,
                color: "var(--color-primary)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginTop: 2,
              }}
            >
              Casting Elite
            </span>
          </div>
        </Link>

        {/* Primary Navigation */}
        <nav style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={{ fontSize: 9, fontWeight: 700, color: "var(--color-text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", paddingLeft: 8, marginBottom: 6 }}>
            Primary Panel
          </span>
          
          {PRIMARY_MENU.map((item) => {
            const isActive = pathname.startsWith(item.href);
            const Icon = item.icon;
            const isActivity = item.id === "activity";

            return (
              <Link
                key={item.id}
                href={item.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "10px 12px",
                  borderRadius: "var(--radius-sm)",
                  background: isActive ? "rgba(17, 17, 17, 0.03)" : "transparent",
                  color: isActive ? "var(--color-text)" : "var(--color-text-secondary)",
                  fontWeight: isActive ? 600 : 500,
                  fontSize: 13,
                  textDecoration: "none",
                  transition: "all var(--transition-fast)",
                  position: "relative",
                }}
                className="group hover:bg-neutral-100/50"
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Icon 
                    size={17} 
                    strokeWidth={isActive ? 2.5 : 1.8} 
                    color={isActive ? "var(--color-accent)" : "var(--color-text-secondary)"} 
                    style={{ transition: "color 0.2s" }}
                  />
                  <span>{item.label}</span>
                </div>

                {isActivity && unreadCount > 0 && (
                  <div
                    style={{
                      background: "var(--color-accent)",
                      color: "white",
                      fontSize: 9,
                      fontWeight: 700,
                      borderRadius: "var(--radius-full)",
                      padding: "2px 6px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "var(--shadow-glow-gold)",
                    }}
                  >
                    {unreadCount}
                  </div>
                )}

                {isActive && (
                  <motion.div
                    layoutId="sidebar-active-indicator"
                    style={{
                      position: "absolute",
                      left: 0,
                      top: "20%",
                      bottom: "20%",
                      width: 3,
                      background: "var(--color-accent)",
                      borderRadius: "0 2px 2px 0",
                    }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Secondary Exploration Links */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={{ fontSize: 9, fontWeight: 700, color: "var(--color-text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", paddingLeft: 8, marginBottom: 6 }}>
            Exploration
          </span>

          {SECONDARY_MENU.map((item) => {
            const isActive = pathname.includes(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.id}
                href={item.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "10px 12px",
                  borderRadius: "var(--radius-sm)",
                  background: isActive ? "rgba(17, 17, 17, 0.03)" : "transparent",
                  color: isActive ? "var(--color-text)" : "var(--color-text-secondary)",
                  fontWeight: isActive ? 600 : 500,
                  fontSize: 13,
                  textDecoration: "none",
                  transition: "all var(--transition-fast)",
                }}
                className="group hover:bg-neutral-100/50"
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Icon 
                    size={17} 
                    strokeWidth={isActive ? 2.2 : 1.8} 
                    color={isActive ? "var(--color-accent)" : "var(--color-text-secondary)"} 
                  />
                  <span>{item.label}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Profile / Action area */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16, borderTop: "1px solid var(--color-border)", paddingTop: 20 }}>
        {/* User Card */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, paddingLeft: 4 }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", overflow: "hidden", position: "relative", border: "1px solid var(--color-border)" }}>
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80" 
              alt="Arjun Sharma" 
              style={{ width: "100%", height: "100%", objectFit: "cover" }} 
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: "var(--color-text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                Arjun Sharma
              </span>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--color-accent)", display: "flex", alignItems: "center", justifyItems: "center" }}>
                <Check size={6} color="white" strokeWidth={4} style={{ margin: "auto" }} />
              </div>
            </div>
            <span style={{ fontSize: 10, color: "var(--color-text-secondary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              Lead Actor
            </span>
          </div>
        </div>

        {/* Action icons row */}
        <div style={{ display: "flex", gap: 8, paddingLeft: 4 }}>
          <Link
            href="/profile"
            style={{
              flex: 1,
              height: 32,
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--color-border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--color-text-secondary)",
              textDecoration: "none",
            }}
            title="Profile Settings"
            className="hover:bg-neutral-100"
          >
            <Settings size={14} />
          </Link>
          
          <Link
            href="/welcome"
            style={{
              flex: 1,
              height: 32,
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--color-border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--color-text-secondary)",
              textDecoration: "none",
            }}
            title="Sign Out"
            className="hover:bg-red-50 hover:text-red-600 hover:border-red-200"
          >
            <LogOut size={14} />
          </Link>
        </div>
      </div>
    </aside>
  );
}
