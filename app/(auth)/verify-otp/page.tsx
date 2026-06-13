"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Loader2, CheckCircle2, ShieldAlert } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

function VerifyOtpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "your email";

  const [otp, setOtp] = useState<string[]>(new Array(6).fill(""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [resendTimer, setResendTimer] = useState(59);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (resendTimer > 0) {
      const interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [resendTimer]);

  const handleChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return;

    const value = element.value;
    const newOtp = [...otp];
    // Take only the last character entered
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace") {
      const newOtp = [...otp];
      if (!otp[index] && index > 0) {
        // Empty current and focus previous
        newOtp[index - 1] = "";
        setOtp(newOtp);
        inputRefs.current[index - 1]?.focus();
      } else {
        newOtp[index] = "";
        setOtp(newOtp);
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();
    if (pastedData.length === 6 && !isNaN(Number(pastedData))) {
      const newOtp = pastedData.split("");
      setOtp(newOtp);
      inputRefs.current[5]?.focus();
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = otp.join("");
    if (token.length < 6) {
      setError("Please enter the complete 6-digit OTP code.");
      return;
    }

    setLoading(true);
    setError("");

    const isPlaceholder = !process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");
    if (isPlaceholder) {
      document.cookie = "dhamaka_demo_mode=true; path=/";
      setSuccess(true);
      setTimeout(() => {
        router.push("/home");
      }, 1500);
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();
      const { error: verifyError } = await supabase.auth.verifyOtp({
        email,
        token,
        type: "signup",
      });

      if (verifyError) throw verifyError;

      setSuccess(true);
      setTimeout(() => {
        router.push("/home");
      }, 1500);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Invalid code. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendTimer > 0) return;
    setLoading(true);
    setError("");

    const isPlaceholder = !process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");
    if (isPlaceholder) {
      setResendTimer(59);
      setOtp(new Array(6).fill(""));
      inputRefs.current[0]?.focus();
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();
      const { error: resendError } = await supabase.auth.resend({
        type: "signup",
        email,
      });

      if (resendError) throw resendError;

      setResendTimer(59);
      setOtp(new Array(6).fill(""));
      inputRefs.current[0]?.focus();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to resend code.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100dvh", display: "flex", flexDirection: "column", padding: "0 24px" }}>
      {/* Header */}
      <div style={{ paddingTop: "max(52px, env(safe-area-inset-top, 52px))", display: "flex", alignItems: "center", gap: 12, marginBottom: 40 }}>
        <Link href="/signup" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 12, background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "white" }}>
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, color: "white", margin: 0, letterSpacing: "-0.02em" }}>Verification</h1>
          <p style={{ fontSize: 13, color: "var(--color-text-muted)", margin: "2px 0 0" }}>Enter the code sent to your email</p>
        </div>
      </div>

      {success ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            padding: "32px 24px",
            background: "var(--color-surface)",
            border: "1px solid rgba(74, 222, 128, 0.2)",
            borderRadius: "var(--radius-xl)",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            marginTop: 20,
          }}
        >
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(74, 222, 128, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#4ade80" }}>
            <CheckCircle2 size={36} />
          </div>
          <div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "white", margin: "0 0 8px" }}>Account Verified!</h3>
            <p style={{ fontSize: 14, color: "var(--color-text-muted)", lineHeight: 1.5, margin: 0 }}>
              Welcome to DHAMAKA. Redirecting to your cinematic home experience…
            </p>
          </div>
          <div style={{ width: 24, height: 24, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.1)", borderTopColor: "var(--color-primary)", animation: "spin 0.8s linear infinite", marginTop: 8 }} />
        </motion.div>
      ) : (
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleVerify}
          style={{ display: "flex", flexDirection: "column", gap: 24 }}
        >
          <div>
            <p style={{ fontSize: 14, color: "var(--color-text-secondary)", lineHeight: 1.6, margin: 0 }}>
              We&apos;ve sent a 6-digit OTP to <strong style={{ color: "white" }}>{email}</strong>. It will expire shortly.
            </p>
          </div>

          {/* OTP Box Input Group */}
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => { inputRefs.current[index] = el; }}
                type="text"
                pattern="[0-9]*"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onPaste={index === 0 ? handlePaste : undefined}
                style={{
                  width: "14%",
                  aspectRatio: "1/1.2",
                  textAlign: "center",
                  fontSize: 22,
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  color: "white",
                  background: "var(--color-surface-2)",
                  border: `1px solid ${digit ? "rgba(229,9,20,0.4)" : "var(--color-border)"}`,
                  borderRadius: "var(--radius-md)",
                  outline: "none",
                  transition: "all 0.2s ease",
                  boxShadow: digit ? "0 0 12px rgba(229,9,20,0.15)" : "none",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "var(--color-primary)";
                  e.target.style.boxShadow = "0 0 12px rgba(229,9,20,0.25)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = digit ? "rgba(229,9,20,0.4)" : "var(--color-border)";
                  e.target.style.boxShadow = digit ? "0 0 12px rgba(229,9,20,0.15)" : "none";
                }}
              />
            ))}
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                padding: "12px 16px",
                background: "rgba(229,9,20,0.1)",
                border: "1px solid rgba(229,9,20,0.3)",
                borderRadius: "var(--radius-md)",
                fontSize: 13,
                color: "#FF6B6B",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <ShieldAlert size={16} style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </motion.div>
          )}

          {/* Action buttons */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 12 }}>
            <button
              type="submit"
              disabled={loading}
              style={{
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
              {loading ? <><Loader2 size={20} style={{ animation: "spin 1s linear infinite" }} /> Verifying…</> : "Verify & Continue"}
            </button>

            {/* Resend status */}
            <div style={{ textAlign: "center" }}>
              {resendTimer > 0 ? (
                <p style={{ fontSize: 13, color: "var(--color-text-muted)" }}>
                  Resend code in <strong style={{ color: "var(--color-text-secondary)" }}>{resendTimer}s</strong>
                </p>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={loading}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--color-primary)",
                    fontWeight: 600,
                    fontSize: 13,
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                >
                  Resend Verification Code
                </button>
              )}
            </div>
          </div>
          
          {/* Demo bypass */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          style={{ marginTop: 20, padding: "16px", background: "var(--glass-bg)", border: "1px solid var(--glass-border)", borderRadius: "var(--radius-lg)", backdropFilter: "blur(10px)" }}>
          <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-muted)", textAlign: "center" }}>
            🎬 <strong style={{ color: "var(--color-text-secondary)" }}>Demo:</strong> Click here to{" "}
            <button
              type="button"
              onClick={() => {
                document.cookie = "dhamaka_demo_mode=true; path=/";
                router.push("/home");
              }}
              style={{ background: "none", border: "none", color: "var(--color-primary)", fontWeight: 600, cursor: "pointer", padding: 0, textDecoration: "underline", fontSize: 12 }}
            >
              Bypass verification & enter app →
            </button>
          </p>
        </motion.div>
        </motion.form>
      )}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={
      <div style={{ minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center", background: "#050505" }}>
        <Loader2 size={40} style={{ animation: "spin 1s linear infinite", color: "var(--color-primary)" }} />
      </div>
    }>
      <VerifyOtpContent />
    </Suspense>
  );
}
