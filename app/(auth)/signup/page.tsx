"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ArrowLeft, User, Mail, Phone, Lock, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

function FieldIcon({ icon: Icon }: { icon: React.ElementType }) {
  return (
    <div style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "var(--color-text-subtle)", zIndex: 1 }}>
      <Icon size={18} />
    </div>
  );
}

export default function SignupPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ fullName: "", email: "", mobile: "", password: "" });

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const isPlaceholder = !process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");
    if (isPlaceholder) {
      document.cookie = "dhamaka_demo_mode=true; path=/";
      await new Promise((r) => setTimeout(r, 800));
      router.push("/verify-otp?email=" + encodeURIComponent(form.email));
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          data: { full_name: form.fullName, mobile: form.mobile },
          emailRedirectTo: `${window.location.origin}/home`,
        },
      });
      if (authError) throw authError;
      router.push("/verify-otp?email=" + encodeURIComponent(form.email));
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Signup failed. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = (hasValue: boolean): React.CSSProperties => ({
    width: "100%",
    height: 52,
    paddingLeft: 44,
    paddingRight: 16,
    background: "var(--color-surface-2)",
    border: `1px solid ${hasValue ? "rgba(255,255,255,0.15)" : "var(--color-border)"}`,
    borderRadius: "var(--radius-md)",
    color: "var(--color-text)",
    fontSize: 15,
    fontFamily: "var(--font-body)",
    outline: "none",
    transition: "border-color 0.2s ease",
  });

  return (
    <div style={{ minHeight: "100dvh", display: "flex", flexDirection: "column", padding: "0 24px" }}>
      {/* Header */}
      <div style={{ paddingTop: "max(52px, env(safe-area-inset-top, 52px))", display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
        <Link href="/welcome" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 12, background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "white" }}>
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, color: "white", margin: 0, letterSpacing: "-0.02em" }}>Create Account</h1>
          <p style={{ fontSize: 13, color: "var(--color-text-muted)", margin: "2px 0 0" }}>Start your talent journey</p>
        </div>
      </div>

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        onSubmit={handleSignup}
        style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}
      >
        {/* Full Name */}
        <div style={{ position: "relative" }}>
          <FieldIcon icon={User} />
          <input
            type="text"
            placeholder="Full Name"
            required
            style={inputStyle(!!form.fullName)}
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            onFocus={(e) => { e.target.style.borderColor = "var(--color-primary)"; e.target.style.boxShadow = "0 0 0 3px var(--color-primary-muted)"; }}
            onBlur={(e) => { e.target.style.borderColor = form.fullName ? "rgba(255,255,255,0.15)" : "var(--color-border)"; e.target.style.boxShadow = "none"; }}
          />
        </div>

        {/* Email */}
        <div style={{ position: "relative" }}>
          <FieldIcon icon={Mail} />
          <input
            type="email"
            placeholder="Email Address"
            required
            style={inputStyle(!!form.email)}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            onFocus={(e) => { e.target.style.borderColor = "var(--color-primary)"; e.target.style.boxShadow = "0 0 0 3px var(--color-primary-muted)"; }}
            onBlur={(e) => { e.target.style.borderColor = form.email ? "rgba(255,255,255,0.15)" : "var(--color-border)"; e.target.style.boxShadow = "none"; }}
          />
        </div>

        {/* Mobile */}
        <div style={{ position: "relative" }}>
          <FieldIcon icon={Phone} />
          <input
            type="tel"
            placeholder="Mobile Number"
            style={inputStyle(!!form.mobile)}
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            onFocus={(e) => { e.target.style.borderColor = "var(--color-primary)"; e.target.style.boxShadow = "0 0 0 3px var(--color-primary-muted)"; }}
            onBlur={(e) => { e.target.style.borderColor = form.mobile ? "rgba(255,255,255,0.15)" : "var(--color-border)"; e.target.style.boxShadow = "none"; }}
          />
        </div>

        {/* Password */}
        <div style={{ position: "relative" }}>
          <FieldIcon icon={Lock} />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password (min 8 chars)"
            required
            minLength={8}
            style={{ ...inputStyle(!!form.password), paddingRight: 48 }}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            onFocus={(e) => { e.target.style.borderColor = "var(--color-primary)"; e.target.style.boxShadow = "0 0 0 3px var(--color-primary-muted)"; }}
            onBlur={(e) => { e.target.style.borderColor = form.password ? "rgba(255,255,255,0.15)" : "var(--color-border)"; e.target.style.boxShadow = "none"; }}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--color-text-muted)", padding: 4 }}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {/* Password strength bar */}
        {form.password && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: "flex", gap: 4 }}>
            {[1, 2, 3, 4].map((level) => (
              <div
                key={level}
                style={{
                  flex: 1,
                  height: 3,
                  borderRadius: 2,
                  background: form.password.length >= level * 3
                    ? (form.password.length >= 10 ? "#4ade80" : (form.password.length >= 7 ? "#fbbf24" : "var(--color-primary)"))
                    : "var(--color-surface-3)",
                  transition: "background 0.3s ease",
                }}
              />
            ))}
          </motion.div>
        )}

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ padding: "12px 16px", background: "var(--color-primary-muted)", border: "1px solid rgba(138, 18, 24, 0.3)", borderRadius: "var(--radius-md)", fontSize: 13, color: "#FF6B6B" }}
          >
            {error}
          </motion.div>
        )}

        {/* Submit */}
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
          {loading ? <><Loader2 size={20} style={{ animation: "spin 1s linear infinite" }} /> Creating account…</> : "Create My Account"}
        </button>

        <p style={{ textAlign: "center", fontSize: 14, color: "var(--color-text-muted)", marginTop: 8 }}>
          Already have an account?{" "}
          <Link href="/login" style={{ color: "var(--color-primary)", fontWeight: 600, textDecoration: "none" }}>Sign in</Link>
        </p>
      </motion.form>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
