"use client";

import { use, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronLeft, Video, ImageIcon, FileText, Check, ArrowRight, Sparkles } from "lucide-react";
import { MOCK_AUDITIONS } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import CheckoutModal from "@/components/payment/checkout-modal";

const STEPS = [
  { id: 1, label: "REEL", description: "Upload video reel" },
  { id: 2, label: "PORTRAIT", description: "Upload headshot" },
  { id: 3, label: "NOTE", description: "Add cover note" },
  { id: 4, label: "REVIEW", description: "Review details" },
  { id: 5, label: "DONE", description: "Submission confirmed" },
];

export default function ApplyPage({ params }: { params: Promise<{ auditionId: string }> }) {
  const { auditionId } = use(params);
  const audition = MOCK_AUDITIONS.find((a) => a.id === auditionId) || MOCK_AUDITIONS[0];
  const [step, setStep] = useState(1);
  const [coverNote, setCoverNote] = useState("");
  const [showCheckout, setShowCheckout] = useState(false);
  
  // File upload state tracking
  const [reelName, setReelName] = useState("");
  const [reelProgress, setReelProgress] = useState(0);
  const [compressProgress, setCompressProgress] = useState(0);
  const [reelSuccess, setReelSuccess] = useState(false);

  const [headshotName, setHeadshotName] = useState("");
  const [headshotProgress, setHeadshotProgress] = useState(0);
  const [headshotSuccess, setHeadshotSuccess] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Background mock progress for Reel Upload
  useEffect(() => {
    if (reelName && reelProgress < 100) {
      const interval = setInterval(() => {
        setReelProgress((p) => {
          if (p >= 100) {
            clearInterval(interval);
            return 100;
          }
          return p + 25;
        });
      }, 300);
      return () => clearInterval(interval);
    }
  }, [reelName, reelProgress]);

  // Background compression mock progress after upload completes
  useEffect(() => {
    if (reelProgress === 100 && compressProgress < 100) {
      const interval = setInterval(() => {
        setCompressProgress((c) => {
          if (c >= 100) {
            clearInterval(interval);
            setReelSuccess(true);
            return 100;
          }
          return c + 20;
        });
      }, 250);
      return () => clearInterval(interval);
    }
  }, [reelProgress, compressProgress]);

  // Background mock progress for Headshot Upload
  useEffect(() => {
    if (headshotName && headshotProgress < 100) {
      const interval = setInterval(() => {
        setHeadshotProgress((p) => {
          if (p >= 100) {
            clearInterval(interval);
            setHeadshotSuccess(true);
            return 100;
          }
          return p + 25;
        });
      }, 200);
      return () => clearInterval(interval);
    }
  }, [headshotName, headshotProgress]);

  const selectReel = () => {
    setReelName("acting_reel_arjun.mp4");
    setReelProgress(0);
    setCompressProgress(0);
    setReelSuccess(false);
  };

  const selectHeadshot = () => {
    setHeadshotName("headshot_main.jpg");
    setHeadshotProgress(0);
    setHeadshotSuccess(false);
  };

  const handleSubmit = async () => {
    if (audition.submission_fee > 0) {
      setShowCheckout(true);
    } else {
      setIsSubmitting(true);
      await new Promise((r) => setTimeout(r, 1200));
      setStep(5);
      setIsSubmitting(false);
    }
  };

  const handlePaymentSuccess = () => {
    setShowCheckout(false);
    setStep(5);
  };

  return (
    <div style={{ minHeight: "100dvh", background: "var(--color-bg)", paddingBottom: 60 }}>
      {/* Header */}
      <div style={{ padding: "max(52px, env(safe-area-inset-top, 52px)) 24px 16px", display: "flex", alignItems: "center", gap: 16 }}>
        <Link href={`/auditions/${audition.id}`} style={{ width: 38, height: 38, borderRadius: "50%", background: "var(--color-surface)", border: "1px solid var(--color-border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-text)", textDecoration: "none" }}>
          <ChevronLeft size={18} />
        </Link>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 9, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>Casting Submission</div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, color: "var(--color-text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{audition.title}</div>
        </div>
      </div>

      <div style={{ padding: "0 24px 28px", maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
          <div style={{ position: "absolute", left: 0, right: 0, height: 1, background: "var(--color-border)", zIndex: 1 }} />
          {STEPS.map((s, i) => {
            const isActive = step === s.id;
            const isCompleted = step > s.id;
            return (
              <div key={s.id} style={{ position: "relative", zIndex: 2, background: "var(--color-bg)", padding: "0 8px", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    background: isCompleted ? "var(--color-primary)" : isActive ? "var(--color-accent)" : "var(--color-surface)",
                    border: `1px solid ${isCompleted ? "var(--color-primary)" : isActive ? "var(--color-accent)" : "var(--color-border)"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 9,
                    fontWeight: 700,
                    color: isCompleted || isActive ? "#FFFFFF" : "var(--color-text-muted)",
                    transition: "all 0.3s ease",
                  }}
                >
                  {isCompleted ? <Check size={10} strokeWidth={3} /> : s.id}
                </div>
                <span style={{ fontSize: 8, fontWeight: 700, letterSpacing: "0.08em", color: isActive ? "var(--color-text)" : "var(--color-text-muted)", marginTop: 6 }}>
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Description */}
      <div style={{ padding: "0 24px 24px", maxWidth: 1000, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, color: "var(--color-text)", margin: "0 0 4px" }}>
          {STEPS[step - 1]?.label.charAt(0) + STEPS[step - 1]?.label.slice(1).toLowerCase()}
        </h2>
        <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: 0 }}>
          {STEPS[step - 1]?.description}
        </p>
      </div>

      <AnimatePresence mode="wait">
        {/* ── Step 1: Upload Reel ── */}
        {step === 1 && (
          <motion.div key="reel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} style={{ padding: "0 24px", maxWidth: 1000, margin: "0 auto" }}>
            <div style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)", padding: "32px 24px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, marginBottom: 24, minHeight: 200 }}>
              
              {!reelName ? (
                <>
                  <div style={{ width: 50, height: 50, borderRadius: "50%", background: "var(--color-bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Video size={20} color="var(--color-text-secondary)" />
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "var(--color-text)" }}>Select Video Reel</div>
                    <div style={{ fontSize: 11, color: "var(--color-text-muted)", marginTop: 4 }}>Drag acting reel or tap to search</div>
                  </div>
                  <button onClick={selectReel} style={{ height: 40, padding: "0 20px", background: "transparent", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", fontSize: 12, fontWeight: 600, color: "var(--color-text)", cursor: "pointer" }}>
                    Browse Files
                  </button>
                </>
              ) : (
                <div style={{ width: "100%" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 6, background: "var(--color-bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Video size={16} color="var(--color-accent)" />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{reelName}</div>
                      <div style={{ fontSize: 11, color: "var(--color-text-muted)", marginTop: 2 }}>
                        {reelSuccess ? "Successfully compressed & ready" : compressProgress > 0 ? `Compressing (${compressProgress}%)` : `Uploading (${reelProgress}%)`}
                      </div>
                    </div>
                    {reelSuccess && <Check size={16} color="var(--color-success)" strokeWidth={3} />}
                  </div>

                  {/* Progress Line */}
                  <div style={{ height: 4, background: "var(--color-bg-secondary)", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{
                      height: "100%",
                      background: reelSuccess ? "var(--color-success)" : "var(--color-accent)",
                      width: `${reelSuccess ? 100 : compressProgress > 0 ? compressProgress : reelProgress}%`,
                      transition: "width 0.3s ease"
                    }} />
                  </div>
                </div>
              )}
            </div>

            {/* Note: Background upload capability is built in. User can click next even if progress continues */}
            <button
              onClick={() => setStep(2)}
              disabled={!reelName}
              style={{
                width: "100%",
                height: 50,
                background: reelName ? "var(--color-primary)" : "var(--color-bg-secondary)",
                color: reelName ? "#FFFFFF" : "var(--color-text-muted)",
                border: "none",
                borderRadius: "var(--radius-sm)",
                fontWeight: 600,
                fontSize: 14,
                cursor: reelName ? "pointer" : "not-allowed",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8
              }}
            >
              Continue <ArrowRight size={14} />
            </button>
          </motion.div>
        )}

        {/* ── Step 2: Upload Headshot ── */}
        {step === 2 && (
          <motion.div key="headshot" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} style={{ padding: "0 24px", maxWidth: 1000, margin: "0 auto" }}>
            <div style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)", padding: "32px 24px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, marginBottom: 24, minHeight: 200 }}>
              
              {!headshotName ? (
                <>
                  <div style={{ width: 50, height: 50, borderRadius: "50%", background: "var(--color-bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <ImageIcon size={20} color="var(--color-text-secondary)" />
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "var(--color-text)" }}>Select Headshot Portrait</div>
                    <div style={{ fontSize: 11, color: "var(--color-text-muted)", marginTop: 4 }}>PNG, JPG format up to 5MB</div>
                  </div>
                  <button onClick={selectHeadshot} style={{ height: 40, padding: "0 20px", background: "transparent", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", fontSize: 12, fontWeight: 600, color: "var(--color-text)", cursor: "pointer" }}>
                    Browse Files
                  </button>
                </>
              ) : (
                <div style={{ width: "100%" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 6, background: "var(--color-bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <ImageIcon size={16} color="var(--color-accent)" />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{headshotName}</div>
                      <div style={{ fontSize: 11, color: "var(--color-text-muted)", marginTop: 2 }}>
                        {headshotSuccess ? "Upload complete" : `Uploading (${headshotProgress}%)`}
                      </div>
                    </div>
                    {headshotSuccess && <Check size={16} color="var(--color-success)" strokeWidth={3} />}
                  </div>

                  <div style={{ height: 4, background: "var(--color-bg-secondary)", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{
                      height: "100%",
                      background: headshotSuccess ? "var(--color-success)" : "var(--color-accent)",
                      width: `${headshotProgress}%`,
                      transition: "width 0.2s ease"
                    }} />
                  </div>
                </div>
              )}
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => setStep(1)} style={{ flex: 1, height: 50, background: "transparent", color: "var(--color-text)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={!headshotName}
                style={{
                  flex: 2,
                  height: 50,
                  background: headshotName ? "var(--color-primary)" : "var(--color-bg-secondary)",
                  color: headshotName ? "#FFFFFF" : "var(--color-text-muted)",
                  border: "none",
                  borderRadius: "var(--radius-sm)",
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: headshotName ? "pointer" : "not-allowed",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8
                }}
              >
                Continue <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        )}

        {/* ── Step 3: Optional Cover Note ── */}
        {step === 3 && (
          <motion.div key="note" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} style={{ padding: "0 24px", maxWidth: 1000, margin: "0 auto" }}>
            <div style={{ marginBottom: 24 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: "var(--color-text)", textTransform: "uppercase", letterSpacing: "0.04em", display: "block", marginBottom: 8 }}>Cover Note</label>
              <textarea
                value={coverNote}
                onChange={(e) => setCoverNote(e.target.value)}
                placeholder="A brief message explaining why you fit this role (optional)..."
                rows={5}
                style={{ width: "100%", padding: "14px 16px", background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", color: "var(--color-text)", fontSize: 14, fontFamily: "var(--font-body)", resize: "none", outline: "none" }}
              />
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => setStep(2)} style={{ flex: 1, height: 50, background: "transparent", color: "var(--color-text)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>
                Back
              </button>
              <button onClick={() => setStep(4)} style={{ flex: 2, height: 50, background: "var(--color-primary)", color: "#FFFFFF", border: "none", borderRadius: "var(--radius-sm)", fontWeight: 600, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                Preview <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        )}

        {/* ── Step 4: Review ── */}
        {step === 4 && (
          <motion.div key="review" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} style={{ padding: "0 24px", maxWidth: 1000, margin: "0 auto" }}>
            <div style={{ background: "var(--color-surface)", borderRadius: "var(--radius-sm)", border: "1px solid var(--color-border)", overflow: "hidden", marginBottom: 24 }}>
              <div style={{ padding: "20px", borderBottom: "1px solid var(--color-border)" }}>
                <div style={{ fontSize: 9, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>Opportunity</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "var(--color-text)" }}>{audition.title}</div>
                <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginTop: 2 }}>{audition.production_house}</div>
              </div>
              
              <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--color-border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text)" }}>Video Reel</span>
                <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>{reelName || "Not uploaded"}</span>
              </div>
              <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--color-border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text)" }}>Headshot Portrait</span>
                <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>{headshotName || "Not uploaded"}</span>
              </div>
              
              {coverNote && (
                <div style={{ padding: "16px 20px" }}>
                  <div style={{ fontSize: 9, color: "var(--color-text-muted)", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700 }}>Cover Note</div>
                  <div style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.4 }}>{coverNote}</div>
                </div>
              )}
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => setStep(3)} style={{ flex: 1, height: 50, background: "transparent", color: "var(--color-text)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>
                Edit
              </button>
              <button onClick={handleSubmit} disabled={isSubmitting} style={{ flex: 2, height: 50, background: "var(--color-primary)", color: "#FFFFFF", border: "none", borderRadius: "var(--radius-sm)", fontWeight: 600, fontSize: 14, cursor: isSubmitting ? "not-allowed" : "pointer" }}>
                {isSubmitting ? "Submitting..." : audition.submission_fee > 0 ? `Pay & Submit (${formatCurrency(audition.submission_fee * 1.18)})` : "Submit Application"}
              </button>
            </div>
          </motion.div>
        )}

        {/* ── Step 5: Done Confirmation ── */}
        {step === 5 && (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }} style={{ padding: "0 24px", textAlign: "center", maxWidth: 1000, margin: "0 auto" }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(31,81,53,0.08)", border: "1px solid rgba(31,81,53,0.2)", display: "flex", alignItems: "center", justifyContent: "center", margin: "16px auto 24px" }}>
              <Check size={26} color="var(--color-success)" strokeWidth={2.5} />
            </div>

            <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700, color: "var(--color-text)", marginBottom: 12 }}>
              Submission Complete
            </h1>
            <p style={{ fontSize: 14, color: "var(--color-text-secondary)", lineHeight: 1.6, marginBottom: 28 }}>
              Your application for <strong>{audition.title}</strong> was submitted successfully in under 90 seconds. You can track progress in the Activity center.
            </p>

            <div style={{ padding: "16px 20px", background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", marginBottom: 32, display: "flex", alignItems: "flex-start", gap: 12, textAlign: "left" }}>
              <Sparkles size={16} color="var(--color-accent)" style={{ marginTop: 2, flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--color-text)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 2 }}>Next Recommended Step</div>
                <div style={{ fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.4 }}>Complete your details in the portfolio page to increase shortlist matches.</div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Link href="/profile/applications" style={{ height: 50, background: "var(--color-primary)", color: "#FFFFFF", borderRadius: "var(--radius-sm)", fontWeight: 600, fontSize: 14, textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                Track Application
              </Link>
              <Link href="/home" style={{ height: 50, background: "transparent", color: "var(--color-text)", borderRadius: "var(--radius-sm)", fontWeight: 600, fontSize: 14, textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid var(--color-border)" }}>
                Back to Discover
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CheckoutModal
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        onSuccess={handlePaymentSuccess}
        amount={audition.submission_fee}
        title={`Casting Audition Fee — ${audition.title}`}
        description={`Application submission slot for ${audition.production_house}`}
      />
    </div>
  );
}
