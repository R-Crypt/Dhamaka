"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ email: "", password: "" });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    const isPlaceholder = !process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");
    if (isPlaceholder) {
      document.cookie = "dhamaka_demo_mode=true; path=/";
      await new Promise((r) => setTimeout(r, 800));
      router.push("/home");
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: form.email,
        password: form.password,
      });
      if (authError) throw authError;
      router.push("/home");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Login failed. Check your credentials.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", height: 52, paddingLeft: 44, paddingRight: 16,
    background: "var(--color-surface-2)", border: "1px solid var(--color-border)",
    borderRadius: "var(--radius-md)", color: "var(--color-text)", fontSize: 15,
    fontFamily: "var(--font-body)", outline: "none",
  };

  return (
    <div style={{ minHeight: "100dvh", display: "flex", flexDirection: "column", padding: "0 24px" }}>
      <div style={{ paddingTop: "max(52px, env(safe-area-inset-top, 52px))", display: "flex", alignItems: "center", gap: 12, marginBottom: 40 }}>
        <Link href="/welcome" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 12, background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "white" }}>
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, color: "white", margin: 0, letterSpacing: "-0.02em" }}>Welcome Back</h1>
          <p style={{ fontSize: 13, color: "var(--color-text-muted)", margin: "2px 0 0" }}>Sign in to your account</p>
        </div>
      </div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleLogin}
        style={{ display: "flex", flexDirection: "column", gap: 14 }}
      >
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "var(--color-text-subtle)" }}><Mail size={18} /></div>
          <input type="email" placeholder="Email Address" required style={inputStyle} value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            onFocus={(e) => { e.target.style.borderColor = "var(--color-primary)"; e.target.style.boxShadow = "0 0 0 3px var(--color-primary-muted)"; }}
            onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; e.target.style.boxShadow = "none"; }} />
        </div>

        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "var(--color-text-subtle)" }}><Lock size={18} /></div>
          <input type={showPassword ? "text" : "password"} placeholder="Password" required style={{ ...inputStyle, paddingRight: 48 }} value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            onFocus={(e) => { e.target.style.borderColor = "var(--color-primary)"; e.target.style.boxShadow = "0 0 0 3px var(--color-primary-muted)"; }}
            onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; e.target.style.boxShadow = "none"; }} />
          <button type="button" onClick={() => setShowPassword(!showPassword)}
            style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--color-text-muted)", padding: 4 }}>
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <div style={{ textAlign: "right" }}>
          <Link href="/forgot-password" style={{ fontSize: 13, color: "var(--color-primary)", textDecoration: "none", fontWeight: 500 }}>Forgot Password?</Link>
        </div>

        {error && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: "12px 16px", background: "rgba(229,9,20,0.1)", border: "1px solid rgba(229,9,20,0.3)", borderRadius: "var(--radius-md)", fontSize: 13, color: "#FF6B6B" }}>
            {error}
          </motion.div>
        )}

        <button type="submit" disabled={loading} style={{ marginTop: 8, height: 56, background: loading ? "rgba(229,9,20,0.5)" : "var(--color-primary)", color: "white", border: "none", borderRadius: "var(--radius-full)", fontWeight: 700, fontSize: 16, fontFamily: "var(--font-body)", cursor: loading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: loading ? "none" : "0 0 24px rgba(229,9,20,0.3)" }}>
          {loading ? <><Loader2 size={20} style={{ animation: "spin 1s linear infinite" }} /> Signing in…</> : "Sign In"}
        </button>

        <p style={{ textAlign: "center", fontSize: 14, color: "var(--color-text-muted)", marginTop: 8 }}>
          New to DHAMAKA?{" "}
          <Link href="/signup" style={{ color: "var(--color-primary)", fontWeight: 600, textDecoration: "none" }}>Create account</Link>
        </p>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          style={{ marginTop: 20, padding: "16px", background: "var(--glass-bg)", border: "1px solid var(--glass-border)", borderRadius: "var(--radius-lg)", backdropFilter: "blur(10px)" }}>
          <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-muted)", textAlign: "center" }}>
            🎬 <strong style={{ color: "var(--color-text-secondary)" }}>Demo:</strong> Skip auth and{" "}
            <button
              type="button"
              onClick={() => {
                document.cookie = "dhamaka_demo_mode=true; path=/";
                router.push("/home");
              }}
              style={{ background: "none", border: "none", color: "var(--color-primary)", fontWeight: 600, cursor: "pointer", padding: 0, textDecoration: "underline", fontSize: 12 }}
            >
              explore the app →
            </button>
          </p>
        </motion.div>
      </motion.form>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
