"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, Film, Plus, Bell, User } from "lucide-react";
import { useUIStore } from "@/store/ui-store";

const NAV_TABS = [
  { id: "home", label: "Discover", icon: Home, href: "/home" },
  { id: "auditions", label: "Auditions", icon: Film, href: "/discover" },
  { id: "apply", label: "", icon: Plus, href: "/apply" },
  { id: "activity", label: "Activity", icon: Bell, href: "/notifications" },
  { id: "profile", label: "Profile", icon: User, href: "/profile" },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { unreadCount } = useUIStore();

  return (
    <nav
      className="md:hidden"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: "var(--z-sticky)" as never,
        background: "rgba(9, 7, 7, 0.85)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderTop: "1px solid var(--color-border)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <div
        style={{
          display: "flex",
          height: 60,
          alignItems: "center",
          maxWidth: 1000,
          margin: "0 auto",
        }}
      >
        {NAV_TABS.map((tab) => {
          const isPlus = tab.id === "apply";
          // Match active state cleanly
          const isActive = pathname.startsWith(tab.href);
          const Icon = tab.icon;
          const showBadge = tab.id === "activity" && unreadCount > 0;

          return (
            <Link
              key={tab.id}
              href={tab.href}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: isPlus ? 0 : 4,
                textDecoration: "none",
                position: "relative",
                padding: "8px 0",
                WebkitTapHighlightColor: "transparent",
              }}
            >
              {/* Active line indicator for normal tabs */}
              {isActive && !isPlus && (
                <motion.div
                  layoutId="nav-indicator"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 18,
                    height: 2,
                    background: "var(--color-primary)",
                    borderRadius: "0 0 1px 1px",
                  }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}

              {/* Icon wrapper */}
              <div style={{ position: "relative" }}>
                <motion.div
                  animate={{ scale: isActive ? 1.05 : 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  style={isPlus ? {
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    background: "var(--color-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "var(--shadow-glow-red)",
                    marginTop: -4,
                  } : undefined}
                >
                  <Icon
                    size={isPlus ? 18 : 20}
                    strokeWidth={isActive ? 2.5 : 1.5}
                    color={isPlus ? "#FFFFFF" : isActive ? "var(--color-primary)" : "var(--color-text-secondary)"}
                  />
                </motion.div>

                {/* Activity center badge */}
                {showBadge && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    style={{
                      position: "absolute",
                      top: -3,
                      right: -5,
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      background: "var(--color-accent)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 8,
                      fontWeight: 700,
                      color: "white",
                      border: "1.5px solid var(--color-bg)",
                    }}
                  >
                    {unreadCount}
                  </motion.div>
                )}
              </div>

              {/* Label (except center plus button) */}
              {!isPlus && (
                <span
                  style={{
                    fontSize: 9,
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? "var(--color-primary)" : "var(--color-text-secondary)",
                    letterSpacing: "0.02em",
                  }}
                >
                  {tab.label}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
