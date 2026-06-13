"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, User, MapPin, AlignLeft, Camera, Video, Save, Lock, LogOut } from "lucide-react";

export default function SettingsPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: "Arjun Sharma",
    city: "Mumbai",
    bio: "Passionate actor with 5 years of theatre experience. Trained at NSD. Available for pan-India projects.",
    instagram: "arjunsharma_actor",
    youtube: "arjunacts",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mock save delay
    await new Promise((r) => setTimeout(r, 1200));
    setSuccess(true);
    setLoading(false);
    setTimeout(() => {
      router.push("/profile");
    }, 1000);
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    paddingLeft: 44,
    background: "var(--color-surface-2)",
    border: "1px solid var(--color-border)",
    borderRadius: "var(--radius-md)",
    color: "var(--color-text)",
    fontSize: 14,
    fontFamily: "var(--font-body)",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <div style={{ padding: "20px", minHeight: "100dvh", background: "var(--color-bg)", paddingBottom: 40 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
        <Link href="/profile" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 12, background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "white", textDecoration: "none" }}>
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, color: "white", margin: 0, letterSpacing: "-0.02em" }}>Account Settings</h1>
          <p style={{ fontSize: 13, color: "var(--color-text-muted)", margin: "2px 0 0" }}>Manage your profile & account preferences</p>
        </div>
      </div>

      <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Profile Details Section */}
        <div>
          <h3 style={{ fontSize: 12, fontWeight: 700, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>Profile Information</h3>
          
          <div style={{ display: "flex", flexDirection: "column", gap: 14, background: "var(--color-surface)", border: "1px solid var(--color-border)", padding: "16px", borderRadius: "var(--radius-xl)" }}>
            
            {/* Full Name */}
            <div>
              <label style={{ fontSize: 12, color: "var(--color-text-secondary)", fontWeight: 500, display: "block", marginBottom: 6 }}>Full Name</label>
              <div style={{ position: "relative" }}>
                <User size={16} color="var(--color-text-subtle)" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = "var(--color-primary)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }}
                />
              </div>
            </div>

            {/* City */}
            <div>
              <label style={{ fontSize: 12, color: "var(--color-text-secondary)", fontWeight: 500, display: "block", marginBottom: 6 }}>Location (City)</label>
              <div style={{ position: "relative" }}>
                <MapPin size={16} color="var(--color-text-subtle)" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                <input
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = "var(--color-primary)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }}
                />
              </div>
            </div>

            {/* Bio */}
            <div>
              <label style={{ fontSize: 12, color: "var(--color-text-secondary)", fontWeight: 500, display: "block", marginBottom: 6 }}>Bio / Introduction</label>
              <div style={{ position: "relative" }}>
                <AlignLeft size={16} color="var(--color-text-subtle)" style={{ position: "absolute", left: 14, top: 14 }} />
                <textarea
                  rows={3}
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  style={{ ...inputStyle, paddingLeft: 44, resize: "none", fontFamily: "var(--font-body)" }}
                  onFocus={(e) => { e.target.style.borderColor = "var(--color-primary)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }}
                />
              </div>
            </div>

          </div>
        </div>

        {/* Socials Section */}
        <div>
          <h3 style={{ fontSize: 12, fontWeight: 700, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>Social Media Handles</h3>
          
          <div style={{ display: "flex", flexDirection: "column", gap: 14, background: "var(--color-surface)", border: "1px solid var(--color-border)", padding: "16px", borderRadius: "var(--radius-xl)" }}>
            
            {/* Instagram */}
            <div>
              <label style={{ fontSize: 12, color: "var(--color-text-secondary)", fontWeight: 500, display: "block", marginBottom: 6 }}>Instagram Username</label>
              <div style={{ position: "relative" }}>
                <Camera size={16} color="var(--color-text-subtle)" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                <input
                  type="text"
                  placeholder="username"
                  value={form.instagram}
                  onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                  style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = "var(--color-primary)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }}
                />
              </div>
            </div>

            {/* YouTube */}
            <div>
              <label style={{ fontSize: 12, color: "var(--color-text-secondary)", fontWeight: 500, display: "block", marginBottom: 6 }}>YouTube Channel ID/Alias</label>
              <div style={{ position: "relative" }}>
                <Video size={16} color="var(--color-text-subtle)" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                <input
                  type="text"
                  placeholder="@handle"
                  value={form.youtube}
                  onChange={(e) => setForm({ ...form, youtube: e.target.value })}
                  style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = "var(--color-primary)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }}
                />
              </div>
            </div>

          </div>
        </div>

        {/* Security Section */}
        <div>
          <h3 style={{ fontSize: 12, fontWeight: 700, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>Security</h3>
          <div style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-xl)", overflow: "hidden" }}>
            <button
              type="button"
              style={{
                width: "100%",
                padding: "16px",
                background: "none",
                border: "none",
                display: "flex",
                alignItems: "center",
                gap: 12,
                cursor: "pointer",
                textAlign: "left",
                color: "white",
              }}
              onClick={() => router.push("/forgot-password")}
            >
              <Lock size={18} color="var(--color-text-secondary)" />
              <div style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>Reset Password via Email</div>
            </button>
          </div>
        </div>

        {/* Status banner */}
        {success && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ padding: "12px", background: "rgba(74,222,128,0.15)", border: "1px solid rgba(74,222,128,0.3)", borderRadius: "var(--radius-md)", color: "#4ade80", fontSize: 13, textAlign: "center" }}>
            Changes saved successfully!
          </motion.div>
        )}

        {/* Action Buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 12 }}>
          <button
            type="submit"
            disabled={loading}
            style={{
              height: 52,
              background: "var(--color-primary)",
              color: "white",
              border: "none",
              borderRadius: "var(--radius-full)",
              fontWeight: 700,
              fontSize: 15,
              cursor: loading ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              boxShadow: "0 0 20px rgba(229,9,20,0.25)",
            }}
          >
            {loading ? "Saving..." : <><Save size={16} /> Save Changes</>}
          </button>

          <button
            type="button"
            onClick={() => router.push("/welcome")}
            style={{
              height: 52,
              background: "rgba(239, 68, 68, 0.08)",
              border: "1px solid rgba(239, 68, 68, 0.15)",
              color: "#f87171",
              borderRadius: "var(--radius-full)",
              fontWeight: 600,
              fontSize: 15,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </form>
    </div>
  );
}
