"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Mail, Loader2, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const isPlaceholder = !process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");
    if (isPlaceholder) {
      await new Promise((r) => setTimeout(r, 800));
      setSuccess(true);
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (resetError) throw resetError;
      setSuccess(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to send reset link. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    height: 52,
    paddingLeft: 44,
    paddingRight: 16,
    background: "var(--color-surface-2)",
    border: "1px solid var(--color-border)",
    borderRadius: "var(--radius-md)",
    color: "var(--color-text)",
    fontSize: 15,
    fontFamily: "var(--font-body)",
    outline: "none",
    transition: "all 0.2s ease",
  };

  return (
    <div style={{ minHeight: "100dvh", display: "flex", flexDirection: "column", padding: "0 24px" }}>
      {/* Header */}
      <div style={{ paddingTop: "max(52px, env(safe-area-inset-top, 52px))", display: "flex", alignItems: "center", gap: 12, marginBottom: 40 }}>
        <Link href="/login" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 12, background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "white" }}>
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, color: "white", margin: 0, letterSpacing: "-0.02em" }}>Reset Password</h1>
          <p style={{ fontSize: 13, color: "var(--color-text-muted)", margin: "2px 0 0" }}>Recover your account access</p>
        </div>
      </div>

      {success ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            padding: "24px",
            background: "var(--color-surface)",
            border: "1px solid rgba(74, 222, 128, 0.2)",
            borderRadius: "var(--radius-xl)",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(74, 222, 128, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#4ade80" }}>
            <CheckCircle2 size={32} />
          </div>
          <div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "white", margin: "0 0 8px" }}>Reset Link Sent</h3>
            <p style={{ fontSize: 14, color: "var(--color-text-muted)", lineHeight: 1.5, margin: 0 }}>
              We have sent a secure password reset link to <strong style={{ color: "var(--color-text-secondary)" }}>{email}</strong>. Please check your inbox and spam folders.
            </p>
          </div>
          <Link
            href="/login"
            style={{
              marginTop: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: 48,
              width: "100%",
              background: "rgba(255,255,255,0.06)",
              color: "white",
              borderRadius: "var(--radius-full)",
              fontWeight: 600,
              fontSize: 14,
              textDecoration: "none",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            Back to Sign In
          </Link>
        </motion.div>
      ) : (
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleReset}
          style={{ display: "flex", flexDirection: "column", gap: 16 }}
        >
          <p style={{ fontSize: 14, color: "var(--color-text-secondary)", lineHeight: 1.6, margin: "0 0 8px" }}>
            Enter the email address associated with your DHAMAKA account. We will email you a link to reset your password.
          </p>

          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "var(--color-text-subtle)" }}>
              <Mail size={18} />
            </div>
            <input
              type="email"
              placeholder="Email Address"
              required
              style={inputStyle}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={(e) => { e.target.style.borderColor = "var(--color-primary)"; e.target.style.boxShadow = "0 0 0 3px var(--color-primary-muted)"; }}
              onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; e.target.style.boxShadow = "none"; }}
            />
          </div>

          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: "12px 16px", background: "rgba(229,9,20,0.1)", border: "1px solid rgba(229,9,20,0.3)", borderRadius: "var(--radius-md)", fontSize: 13, color: "#FF6B6B" }}>
              {error}
            </motion.div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: 8,
              height: 56,
              background: loading ? "rgba(229,9,20,0.5)" : "var(--color-primary)",
              color: "white",
              border: "none",
              borderRadius: "var(--radius-full)",
              fontWeight: 700,
              fontSize: 16,
              fontFamily: "var(--font-body)",
              cursor: loading ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              boxShadow: loading ? "none" : "0 0 24px rgba(229,9,20,0.3)",
              transition: "all 0.2s ease",
            }}
          >
            {loading ? <><Loader2 size={20} style={{ animation: "spin 1s linear infinite" }} /> Sending link…</> : "Send Reset Link"}
          </button>

          <p style={{ textAlign: "center", fontSize: 14, color: "var(--color-text-muted)", marginTop: 8 }}>
            Remembered your password?{" "}
            <Link href="/login" style={{ color: "var(--color-primary)", fontWeight: 600, textDecoration: "none" }}>Sign in</Link>
          </p>
        </motion.form>
      )}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
