"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Video, ImageIcon, FileText, Check, Plus, AlertCircle, Sparkles } from "lucide-react";

export default function QuickUploadHubPage() {
  const [strength, setStrength] = useState(35);
  
  // Simulated uploads array
  const [uploads, setUploads] = useState<{ id: string; name: string; type: "reel" | "headshot"; progress: number; compress: number; status: "uploading" | "compressing" | "complete" }[]>([]);

  // Simulation loop for uploads
  useEffect(() => {
    const timer = setInterval(() => {
      setUploads((prev) =>
        prev.map((up) => {
          if (up.status === "uploading") {
            const nextProgress = up.progress + 20;
            if (nextProgress >= 100) {
              return { ...up, progress: 100, status: up.type === "reel" ? "compressing" : "complete" };
            }
            return { ...up, progress: nextProgress };
          }
          if (up.status === "compressing") {
            const nextCompress = up.compress + 25;
            if (nextCompress >= 100) {
              // Complete! Add to profile strength
              setStrength((s) => Math.min(s + 20, 100));
              return { ...up, compress: 100, status: "complete" };
            }
            return { ...up, compress: nextCompress };
          }
          return up;
        })
      );
    }, 400);

    return () => clearInterval(timer);
  }, []);

  const addReel = () => {
    const id = Math.random().toString();
    setUploads((prev) => [
      ...prev,
      { id, name: "reel_monologue_final.mp4", type: "reel", progress: 0, compress: 0, status: "uploading" }
    ]);
  };

  const addHeadshot = () => {
    const id = Math.random().toString();
    setUploads((prev) => [
      ...prev,
      { id, name: "headshot_studio.jpg", type: "headshot", progress: 0, compress: 0, status: "uploading" }
    ]);
  };

  return (
    <div style={{ padding: "20px", minHeight: "100dvh", background: "var(--color-bg)", paddingBottom: 80 }}>
      
      {/* Header */}
      <div style={{ marginBottom: 24, paddingTop: "max(16px, env(safe-area-inset-top, 16px))", maxWidth: 1400, margin: "0 auto 24px" }} className="px-4">
        <span style={{ fontSize: 9, fontWeight: 700, color: "var(--color-accent)", letterSpacing: "0.08em", textTransform: "uppercase" }}>QUICK UPLOADS</span>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700, color: "var(--color-text)", margin: "2px 0 0" }}>Talent Hub</h1>
      </div>

      <div className="max-w-[1400px] w-full mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Upload triggers and trackers (Col Span 7) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Quick action buttons grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <button
                onClick={addReel}
                style={{
                  padding: "24px 16px",
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-md)",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                  textAlign: "center",
                  transition: "border-color 0.2s"
                }}
                className="hover:border-[var(--color-accent)]"
              >
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--color-bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Video size={16} color="var(--color-accent)" />
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text)" }}>Upload Monologue Reel</span>
              </button>

              <button
                onClick={addHeadshot}
                style={{
                  padding: "24px 16px",
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-md)",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                  textAlign: "center",
                  transition: "border-color 0.2s"
                }}
                className="hover:border-[var(--color-accent)]"
              >
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--color-bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <ImageIcon size={16} color="var(--color-accent)" />
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text)" }}>Upload Headshot</span>
              </button>
            </div>

            {/* Video Upload Tracker UX (Timeline queue) */}
            {uploads.length > 0 && (
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>
                  Processing Queue ({uploads.filter(u => u.status !== "complete").length} active)
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {uploads.map((up) => (
                    <div
                      key={up.id}
                      style={{
                        padding: "16px",
                        background: "var(--color-surface)",
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius-md)",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", justifyItems: "center", gap: 12, marginBottom: 10 }}>
                        <div style={{ width: 28, height: 28, borderRadius: 4, background: "var(--color-bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          {up.type === "reel" ? <Video size={13} color="var(--color-accent)" /> : <ImageIcon size={13} color="var(--color-accent)" />}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{up.name}</div>
                          <div style={{ fontSize: 11, color: "var(--color-text-secondary)", marginTop: 2 }}>
                            {up.status === "uploading"
                              ? `Uploading (${up.progress}%)`
                              : up.status === "compressing"
                              ? `Compressing video (${up.compress}%)`
                              : "Process completed successfully"}
                          </div>
                        </div>
                        {up.status === "complete" && <Check size={14} color="var(--color-success)" strokeWidth={3} />}
                      </div>

                      {up.status !== "complete" && (
                        <div style={{ height: 3, background: "var(--color-bg-secondary)", borderRadius: 1.5, overflow: "hidden" }}>
                          <div style={{
                            height: "100%",
                            background: up.status === "compressing" ? "var(--color-accent)" : "var(--color-primary)",
                            width: `${up.status === "compressing" ? up.compress : up.progress}%`,
                            transition: "width 0.3s ease"
                          }} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Profile strength and recommendations (Col Span 5) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Profile Strength progressive card */}
            <div style={{ padding: "20px", background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "0.04em" }}>Profile Completeness</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: "var(--color-accent)" }}>{strength}%</span>
              </div>
              
              <div style={{ height: 3, background: "var(--color-bg-secondary)", borderRadius: 1.5, overflow: "hidden", marginBottom: 16 }}>
                <div style={{ width: `${strength}%`, height: "100%", background: "var(--color-accent)", transition: "width 0.4s ease" }} />
              </div>

              <div style={{ fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.4 }}>
                {strength < 60 ? (
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <AlertCircle size={13} color="var(--color-accent)" /> Add an acting reel or headshot portrait to get discovered.
                  </span>
                ) : (
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <Check size={13} color="var(--color-success)" strokeWidth={3} className="flex-shrink-0" /> Good strength. Your profile is visible to casting directors.
                  </span>
                )}
              </div>
            </div>

            {/* Recommendations Widget */}
            <div style={{ padding: "24px 20px", background: "var(--color-bg-secondary)", border: "1px dashed var(--color-border)", borderRadius: "var(--radius-md)", textAlign: "center" }}>
              <Sparkles size={18} color="var(--color-accent)" style={{ margin: "0 auto 10px" }} />
              <div style={{ fontSize: 13, fontWeight: 700, color: "var(--color-text)" }}>Explore Casting Calls</div>
              <div style={{ fontSize: 11, color: "var(--color-text-secondary)", margin: "4px 0 16px", lineHeight: 1.4 }}>
                Once your portfolio looks complete, scan through active audition cards and submit.
              </div>
              <Link href="/discover" style={{ display: "inline-flex", padding: "8px 16px", background: "var(--color-primary)", color: "#FFFFFF", borderRadius: "var(--radius-sm)", fontSize: 12, fontWeight: 600, textDecoration: "none" }}>
                Start Audition Scan
              </Link>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
