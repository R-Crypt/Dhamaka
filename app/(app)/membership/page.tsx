"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Star, ShieldAlert, Award } from "lucide-react";
import { MEMBERSHIP_TIERS } from "@/lib/constants";
import CheckoutModal from "@/components/payment/checkout-modal";
import { useAuthStore } from "@/store/auth-store";

export default function MembershipPage() {
  const [selectedTier, setSelectedTier] = useState<any>(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const { user, setUser } = useAuthStore();

  return (
    <div style={{ padding: "20px", minHeight: "100dvh", background: "var(--color-bg)", paddingBottom: 60 }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 36, paddingTop: "max(32px, env(safe-area-inset-top, 32px))" }}>
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "4px 12px",
            border: "1px solid var(--color-border)",
            background: "var(--color-surface)",
            borderRadius: "var(--radius-sm)",
            marginBottom: 16,
          }}
        >
          <span style={{ fontSize: 9, fontWeight: 700, color: "var(--color-accent)", letterSpacing: "0.1em", textTransform: "uppercase" }}>MEMBERSHIP PLANS</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", color: "var(--color-text)", margin: "0 0 10px" }}
        >
          Select Access Level
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.5, maxWidth: 300, margin: "0 auto" }}
        >
          Enhance your casting visibility and unlock advanced audition tools.
        </motion.p>
      </div>

      {/* Tier cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 32 }}>
        {MEMBERSHIP_TIERS.map((tier, i) => {
          const isGold = tier.id === "gold";
          const isPlatinum = tier.id === "platinum";
          
          return (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              style={{
                padding: "28px 24px",
                background: "var(--color-surface)",
                borderRadius: "var(--radius-md)",
                border: isGold ? "1px solid var(--color-accent)" : "1px solid var(--color-border)",
                position: "relative",
              }}
            >
              {isGold && (
                <div style={{ position: "absolute", top: -10, left: 24, padding: "2px 8px", background: "var(--color-accent)", borderRadius: "var(--radius-sm)", fontSize: 8, fontWeight: 700, color: "#FFFFFF", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  ✦ Recommended
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "var(--color-text)", marginBottom: 4 }}>{tier.name}</div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700, color: isGold ? "var(--color-accent)" : "var(--color-text)" }}>₹{tier.price}</span>
                    <span style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>/month</span>
                  </div>
                </div>
                
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: isGold ? "var(--color-accent-muted)" : "var(--color-bg-secondary)", display: "flex", alignItems: "center", justifyItems: "center", justifyContent: "center" }}>
                  {isGold ? (
                    <Award size={18} color="var(--color-accent)" />
                  ) : isPlatinum ? (
                    <ShieldAlert size={18} color="var(--color-text-secondary)" />
                  ) : (
                    <Star size={18} color="var(--color-text-secondary)" />
                  )}
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
                {tier.features.map((feature) => (
                  <div key={feature} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 16, height: 16, borderRadius: "50%", background: "var(--color-bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Check size={10} color="var(--color-text)" strokeWidth={2.5} />
                    </div>
                    <span style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => {
                  setSelectedTier(tier);
                  setShowCheckout(true);
                }}
                disabled={user?.membership_tier === tier.id}
                style={{
                  width: "100%",
                  height: 46,
                  background: user?.membership_tier === tier.id 
                    ? "rgba(255,255,255,0.05)" 
                    : isGold || isPlatinum ? "var(--color-primary)" : "transparent",
                  color: user?.membership_tier === tier.id 
                    ? "var(--color-text-muted)" 
                    : isGold || isPlatinum ? "#FFFFFF" : "var(--color-text)",
                  border: user?.membership_tier === tier.id 
                    ? "1px solid var(--color-border)"
                    : isGold || isPlatinum ? "none" : "1px solid var(--color-border)",
                  borderRadius: "var(--radius-sm)",
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: user?.membership_tier === tier.id ? "default" : "pointer",
                  transition: "all 0.2s"
                }}
              >
                {user?.membership_tier === tier.id ? "Current Plan Active" : `Subscribe to ${tier.name}`}
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Trust signals */}
      <div style={{ textAlign: "center", padding: "16px", background: "var(--color-surface)", borderRadius: "var(--radius-md)", border: "1px solid var(--color-border)", marginTop: 16 }}>
        <p style={{ fontSize: 11, color: "var(--color-text-secondary)", margin: 0, lineHeight: 1.5 }}>
          🔒 Payments secured by Razorpay. Cancel anytime.
        </p>
      </div>

      {selectedTier && (
        <CheckoutModal
          isOpen={showCheckout}
          onClose={() => setShowCheckout(false)}
          onSuccess={() => {
            if (user) {
              setUser({
                ...user,
                membership_tier: selectedTier.id as any
              });
            }
            setShowCheckout(false);
          }}
          amount={selectedTier.price}
          title={`${selectedTier.name} Access Subscription`}
          description={`Unlock priority auditions and casting agency placement.`}
        />
      )}
    </div>
  );
}

