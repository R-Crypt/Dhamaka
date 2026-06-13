"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, Lock, ShieldCheck, CreditCard, QrCode, 
  Sparkles, Check, CheckCircle2, ArrowRight, Loader2
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  amount: number;
  title: string;
  description?: string;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  onSuccess,
  amount,
  title,
  description = "Talent Discovery Priority Access",
}: CheckoutModalProps) {
  const [activeTab, setActiveTab] = useState<"card" | "upi">("card");
  const [paymentState, setPaymentState] = useState<"idle" | "processing" | "success">("idle");
  const [processingStep, setProcessingStep] = useState(0);

  // Card input states
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [isFlipped, setIsFlipped] = useState(false);

  // UPI states
  const [upiId, setUpiId] = useState("");
  const [isUpiVerifying, setIsUpiVerifying] = useState(false);
  const [qrTimer, setQrTimer] = useState(300); // 5 mins

  // Error/validation states
  const [errors, setErrors] = useState<Record<string, string>>({});

  // QR Code expiration timer
  useEffect(() => {
    if (!isOpen || activeTab !== "upi" || paymentState !== "idle") return;
    const interval = setInterval(() => {
      setQrTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen, activeTab, paymentState]);

  // Format QR Timer
  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Card Number Formatting
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    const formatted = value
      .replace(/(\d{4})/g, "$1 ")
      .trim()
      .slice(0, 19);
    setCardNumber(formatted);
    if (errors.cardNumber) setErrors((prev) => ({ ...prev, cardNumber: "" }));
  };

  // Expiry Date Formatting (MM/YY)
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 2) {
      value = value.slice(0, 2) + "/" + value.slice(2, 4);
    }
    setCardExpiry(value.slice(0, 5));
    if (errors.cardExpiry) setErrors((prev) => ({ ...prev, cardExpiry: "" }));
  };

  // CVV Formatting
  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 4);
    setCardCvv(value);
    if (errors.cardCvv) setErrors((prev) => ({ ...prev, cardCvv: "" }));
  };

  // Validate fields before checkout
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (activeTab === "card") {
      if (cardNumber.replace(/\s/g, "").length < 16) {
        newErrors.cardNumber = "Invalid card number";
      }
      if (!cardName.trim()) {
        newErrors.cardName = "Cardholder name required";
      }
      if (cardExpiry.length < 5) {
        newErrors.cardExpiry = "Required (MM/YY)";
      }
      if (cardCvv.length < 3) {
        newErrors.cardCvv = "Required";
      }
    } else {
      if (!upiId.includes("@") || upiId.length < 5) {
        newErrors.upiId = "Enter a valid UPI ID (e.g. name@bank)";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Multi-stage processing simulation
  const startPaymentProcessing = () => {
    if (!validateForm()) return;
    
    setPaymentState("processing");
    setProcessingStep(0);

    const steps = [
      "Establishing handshake with Razorpay API...",
      "Authorizing token with credit server...",
      "Simulating bank 3D-Secure approval...",
      "Finalizing ledger credentials..."
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep += 1;
      if (currentStep < steps.length) {
        setProcessingStep(currentStep);
      } else {
        clearInterval(interval);
        setPaymentState("success");
      }
    }, 1100);
  };

  // Handle immediate UPI payment simulated via QR
  const handleQrSimulation = () => {
    setPaymentState("processing");
    setProcessingStep(0);
    
    const steps = [
      "Listening for mobile app scan response...",
      "Received intent from Google Pay client...",
      "Authenticating transaction ledger...",
      "Success! Finalizing order entry..."
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep += 1;
      if (currentStep < steps.length) {
        setProcessingStep(currentStep);
      } else {
        clearInterval(interval);
        setPaymentState("success");
      }
    }, 1000);
  };

  // Success checklist state
  const [successChecked, setSuccessChecked] = useState([false, false, false]);
  useEffect(() => {
    if (paymentState === "success") {
      const timers = [
        setTimeout(() => setSuccessChecked([true, false, false]), 600),
        setTimeout(() => setSuccessChecked([true, true, false]), 1200),
        setTimeout(() => setSuccessChecked([true, true, true]), 1800)
      ];
      return () => timers.forEach(clearTimeout);
    } else {
      setSuccessChecked([false, false, false]);
    }
  }, [paymentState]);

  const subtotal = amount;
  const gst = amount * 0.18;
  const total = subtotal + gst;

  const stepsList = [
    "Establishing secure tunnel...",
    "Authorizing transaction with bank...",
    "Waiting for gateway verification...",
    "Finalizing invoice details..."
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
            overflowY: "auto",
          }}
        >
          {/* Dark Glass Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={paymentState === "processing" ? undefined : onClose}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(3, 2, 2, 0.82)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
            }}
          />

          {/* Checkout Window Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", damping: 26, stiffness: 220 }}
            style={{
              width: "100%",
              maxWidth: 480,
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadow-lg), 0 0 50px rgba(138, 18, 24, 0.15)",
              overflow: "hidden",
              position: "relative",
              zIndex: 10,
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: "20px 24px",
                borderBottom: "1px solid var(--color-border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: "rgba(9, 7, 7, 0.4)",
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Lock size={14} color="var(--color-primary)" />
                  <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-text)" }}>
                    SECURE CHECKOUT
                  </span>
                </div>
                <span style={{ fontSize: 10, color: "var(--color-text-muted)" }}>
                  Powered by <strong style={{ color: "var(--color-text-secondary)" }}>Razorpay</strong>
                </span>
              </div>
              
              {paymentState !== "processing" && (
                <button
                  onClick={onClose}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--color-text-secondary)",
                    cursor: "pointer",
                    padding: 4,
                  }}
                >
                  <X size={18} />
                </button>
              )}
            </div>

            {paymentState === "idle" && (
              <>
                {/* Billing Summary Box */}
                <div style={{ padding: "20px 24px", background: "var(--color-bg-secondary)", borderBottom: "1px solid var(--color-border)" }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "var(--color-accent)", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 4 }}>
                    ORDER DETAILS
                  </div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "var(--color-text)", marginBottom: 12 }}>
                    {title}
                  </div>
                  
                  <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 12, color: "var(--color-text-secondary)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Subtotal</span>
                      <span>{formatCurrency(subtotal)}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>GST (18%)</span>
                      <span>{formatCurrency(gst)}</span>
                    </div>
                    <div style={{ height: 1, background: "var(--color-border)", margin: "4px 0" }} />
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700, color: "#FFFFFF" }}>
                      <span>Amount Payable</span>
                      <span style={{ color: "var(--color-primary)" }}>{formatCurrency(total)}</span>
                    </div>
                  </div>
                </div>

                {/* Tabs */}
                <div style={{ display: "flex", borderBottom: "1px solid var(--color-border)" }}>
                  <button
                    onClick={() => setActiveTab("card")}
                    style={{
                      flex: 1,
                      height: 48,
                      background: "none",
                      border: "none",
                      borderBottom: activeTab === "card" ? "2px solid var(--color-primary)" : "none",
                      color: activeTab === "card" ? "#FFFFFF" : "var(--color-text-secondary)",
                      fontWeight: activeTab === "card" ? 600 : 500,
                      fontSize: 12,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                    }}
                  >
                    <CreditCard size={14} /> Credit / Debit Card
                  </button>
                  <button
                    onClick={() => setActiveTab("upi")}
                    style={{
                      flex: 1,
                      height: 48,
                      background: "none",
                      border: "none",
                      borderBottom: activeTab === "upi" ? "2px solid var(--color-primary)" : "none",
                      color: activeTab === "upi" ? "#FFFFFF" : "var(--color-text-secondary)",
                      fontWeight: activeTab === "upi" ? 600 : 500,
                      fontSize: 12,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                    }}
                  >
                    <QrCode size={14} /> UPI QR / Netbanking
                  </button>
                </div>

                <div style={{ padding: 24 }}>
                  {activeTab === "card" ? (
                    <div>
                      {/* Interactive Credit Card Widget */}
                      <div
                        style={{
                          perspective: 1000,
                          width: "100%",
                          height: 180,
                          marginBottom: 24,
                          cursor: "pointer",
                        }}
                        onClick={() => setIsFlipped(!isFlipped)}
                      >
                        <motion.div
                          animate={{ rotateY: isFlipped ? 180 : 0 }}
                          transition={{ type: "spring", stiffness: 150, damping: 20 }}
                          style={{
                            width: "100%",
                            height: "100%",
                            position: "relative",
                            transformStyle: "preserve-3d",
                          }}
                        >
                          {/* Card Front */}
                          <div
                            style={{
                              position: "absolute",
                              inset: 0,
                              background: "linear-gradient(135deg, #1A1414 0%, #301A1C 50%, #0F0A0A 100%)",
                              border: "1px solid var(--color-border)",
                              boxShadow: "0 10px 25px rgba(0,0,0,0.6)",
                              borderRadius: 12,
                              padding: 20,
                              backfaceVisibility: "hidden",
                              WebkitBackfaceVisibility: "hidden",
                              display: "flex",
                              flexDirection: "column",
                              justifyContent: "space-between",
                            }}
                          >
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                              {/* Card Type Chip */}
                              <div style={{ width: 34, height: 24, borderRadius: 4, background: "rgba(138, 18, 24, 0.4)", display: "flex", border: "1px solid var(--color-border)" }} />
                              <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.1em", color: "var(--color-primary)", fontFamily: "var(--font-display)" }}>
                                DHAMAKA ELITE
                              </span>
                            </div>

                            {/* Card Number */}
                            <div style={{ fontFamily: "monospace", fontSize: 18, letterSpacing: "0.12em", wordSpacing: "0.05em", color: "#F5F5F5", margin: "14px 0" }}>
                              {cardNumber || "•••• •••• •••• ••••"}
                            </div>

                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                              <div>
                                <div style={{ fontSize: 7, textTransform: "uppercase", color: "var(--color-text-muted)", letterSpacing: "0.08em" }}>Cardholder Name</div>
                                <div style={{ fontSize: 11, fontWeight: 600, color: "#FFFFFF", letterSpacing: "0.04em", textTransform: "uppercase", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                  {cardName || "Arjun Sharma"}
                                </div>
                              </div>
                              <div style={{ textAlign: "right" }}>
                                <div style={{ fontSize: 7, textTransform: "uppercase", color: "var(--color-text-muted)", letterSpacing: "0.08em" }}>Expires</div>
                                <div style={{ fontSize: 11, fontWeight: 600, color: "#FFFFFF", fontFamily: "monospace" }}>
                                  {cardExpiry || "MM/YY"}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Card Back */}
                          <div
                            style={{
                              position: "absolute",
                              inset: 0,
                              background: "linear-gradient(135deg, #0F0A0A 0%, #1E0F11 50%, #1A1414 100%)",
                              border: "1px solid var(--color-border)",
                              boxShadow: "0 10px 25px rgba(0,0,0,0.6)",
                              borderRadius: 12,
                              backfaceVisibility: "hidden",
                              WebkitBackfaceVisibility: "hidden",
                              transform: "rotateY(180deg)",
                              display: "flex",
                              flexDirection: "column",
                              justifyContent: "space-between",
                              paddingBottom: 20,
                            }}
                          >
                            <div style={{ height: 38, background: "#050505", width: "100%", marginTop: 16 }} />
                            
                            <div style={{ padding: "0 20px" }}>
                              <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
                                <span style={{ fontSize: 8, color: "var(--color-text-muted)", marginRight: 8, textTransform: "uppercase" }}>CVV</span>
                                <div style={{ width: 48, height: 26, background: "#FFFFFF", color: "#000000", fontFamily: "monospace", fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 3 }}>
                                  {cardCvv || "•••"}
                                </div>
                              </div>
                            </div>

                            <div style={{ padding: "0 20px", fontSize: 7, color: "var(--color-text-muted)", lineHeight: 1.3 }}>
                              This credentials display is secured via Razorpay PCI-DSS compliance. Tap card to flip back.
                            </div>
                          </div>
                        </motion.div>
                      </div>

                      {/* Card Inputs */}
                      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        <div>
                          <input
                            type="text"
                            placeholder="Card Number"
                            value={cardNumber}
                            onChange={handleCardNumberChange}
                            onFocus={() => setIsFlipped(false)}
                            style={{
                              height: 44,
                              width: "100%",
                              padding: "0 14px",
                              background: "var(--color-surface-3)",
                              border: `1px solid ${errors.cardNumber ? "var(--color-primary)" : "var(--color-border)"}`,
                              borderRadius: "var(--radius-sm)",
                              color: "#FFFFFF",
                              fontSize: 14,
                              outline: "none",
                            }}
                          />
                          {errors.cardNumber && <div style={{ fontSize: 10, color: "red", marginTop: 4 }}>{errors.cardNumber}</div>}
                        </div>

                        <div>
                          <input
                            type="text"
                            placeholder="Cardholder Name"
                            value={cardName}
                            onChange={(e) => {
                              setCardName(e.target.value);
                              if (errors.cardName) setErrors((prev) => ({ ...prev, cardName: "" }));
                            }}
                            onFocus={() => setIsFlipped(false)}
                            style={{
                              height: 44,
                              width: "100%",
                              padding: "0 14px",
                              background: "var(--color-surface-3)",
                              border: `1px solid ${errors.cardName ? "var(--color-primary)" : "var(--color-border)"}`,
                              borderRadius: "var(--radius-sm)",
                              color: "#FFFFFF",
                              fontSize: 14,
                              outline: "none",
                            }}
                          />
                          {errors.cardName && <div style={{ fontSize: 10, color: "red", marginTop: 4 }}>{errors.cardName}</div>}
                        </div>

                        <div style={{ display: "flex", gap: 12 }}>
                          <div style={{ flex: 1 }}>
                            <input
                              type="text"
                              placeholder="Expiry (MM/YY)"
                              value={cardExpiry}
                              onChange={handleExpiryChange}
                              onFocus={() => setIsFlipped(false)}
                              style={{
                                height: 44,
                                width: "100%",
                                padding: "0 14px",
                                background: "var(--color-surface-3)",
                                border: `1px solid ${errors.cardExpiry ? "var(--color-primary)" : "var(--color-border)"}`,
                                borderRadius: "var(--radius-sm)",
                                color: "#FFFFFF",
                                fontSize: 14,
                                outline: "none",
                              }}
                            />
                            {errors.cardExpiry && <div style={{ fontSize: 10, color: "red", marginTop: 4 }}>{errors.cardExpiry}</div>}
                          </div>

                          <div style={{ flex: 1 }}>
                            <input
                              type="password"
                              placeholder="CVV"
                              value={cardCvv}
                              onChange={handleCvvChange}
                              onFocus={() => setIsFlipped(true)}
                              onBlur={() => setIsFlipped(false)}
                              style={{
                                height: 44,
                                width: "100%",
                                padding: "0 14px",
                                background: "var(--color-surface-3)",
                                border: `1px solid ${errors.cardCvv ? "var(--color-primary)" : "var(--color-border)"}`,
                                borderRadius: "var(--radius-sm)",
                                color: "#FFFFFF",
                                fontSize: 14,
                                outline: "none",
                              }}
                            />
                            {errors.cardCvv && <div style={{ fontSize: 10, color: "red", marginTop: 4 }}>{errors.cardCvv}</div>}
                          </div>
                        </div>

                        <button
                          onClick={startPaymentProcessing}
                          style={{
                            height: 48,
                            width: "100%",
                            background: "var(--color-primary)",
                            color: "#FFFFFF",
                            border: "none",
                            borderRadius: "var(--radius-sm)",
                            fontWeight: 600,
                            fontSize: 14,
                            cursor: "pointer",
                            marginTop: 12,
                            boxShadow: "var(--shadow-glow-red)",
                            transition: "transform 0.2s",
                          }}
                        >
                          Pay Securely {formatCurrency(total)}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      {/* UPI QR & Inputs */}
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                        
                        {/* QR Code Graphic wrapper */}
                        <div
                          onClick={handleQrSimulation}
                          style={{
                            padding: 12,
                            background: "#FFFFFF",
                            borderRadius: 12,
                            border: "3px solid var(--color-primary)",
                            boxShadow: "0 0 20px rgba(138, 18, 24, 0.3)",
                            position: "relative",
                            cursor: "pointer",
                            width: 160,
                            height: 160,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                          title="Click to simulate mobile scan payment success"
                        >
                          {/* Animated scanner overlay */}
                          <motion.div
                            animate={{ y: [0, 130, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            style={{
                              position: "absolute",
                              left: 6,
                              right: 6,
                              height: 2,
                              background: "rgba(138, 18, 24, 0.85)",
                              boxShadow: "0 0 8px rgba(138, 18, 24, 0.8)",
                              zIndex: 5,
                            }}
                          />
                          
                          {/* Inside Mock QR Code Blocks */}
                          <div style={{ width: 130, height: 130, background: "#FFFFFF", display: "grid", gridTemplateColumns: "repeat(13, 1fr)", gridTemplateRows: "repeat(13, 1fr)", gap: "1px" }}>
                            {/* Static mock QR grid styling */}
                            {Array.from({ length: 169 }).map((_, idx) => {
                              const isCorner = 
                                (idx < 4 || (idx >= 13 && idx < 17) || (idx >= 26 && idx < 30) || (idx >= 39 && idx < 43)) || // Top Left
                                ((idx % 13 >= 9) && (idx < 52)) || // Top Right
                                (idx >= 117 && idx % 13 < 4); // Bottom Left
                              const isCenter = idx === 84 || idx === 85 || idx === 97 || idx === 98 || idx === 60 || idx === 125;
                              const randFill = (idx * 7) % 5 === 0 || (idx * 3) % 4 === 0;

                              return (
                                <div
                                  key={idx}
                                  style={{
                                    background: isCorner || isCenter || randFill ? "#090707" : "transparent",
                                    borderRadius: "1px",
                                  }}
                                />
                              );
                            })}
                          </div>
                        </div>

                        <div style={{ textAlign: "center" }}>
                          <div style={{ fontSize: 13, color: "#FFFFFF", fontWeight: 600 }}>Scan QR with any UPI App</div>
                          <div style={{ fontSize: 11, color: "var(--color-text-muted)", marginTop: 2 }}>
                            Google Pay, PhonePe, Paytm, or BHIM
                          </div>
                          <div style={{ fontSize: 11, color: "var(--color-text-secondary)", fontWeight: 700, marginTop: 4 }}>
                            QR Expires in: {formatTimer(qrTimer)}
                          </div>
                        </div>

                        <div style={{ width: "100%", height: 1, background: "var(--color-border)", margin: "8px 0" }} />

                        {/* UPI ID (VPA) Input */}
                        <div style={{ width: "100%" }}>
                          <span style={{ fontSize: 11, fontWeight: 700, color: "var(--color-text-muted)", textTransform: "uppercase", display: "block", marginBottom: 6 }}>
                            Or Pay via UPI ID
                          </span>
                          
                          <div style={{ display: "flex", gap: 8 }}>
                            <input
                              type="text"
                              placeholder="Enter UPI ID (e.g. user@okhdfc)"
                              value={upiId}
                              onChange={(e) => {
                                setUpiId(e.target.value);
                                if (errors.upiId) setErrors((prev) => ({ ...prev, upiId: "" }));
                              }}
                              style={{
                                flex: 1,
                                height: 44,
                                padding: "0 14px",
                                background: "var(--color-surface-3)",
                                border: `1px solid ${errors.upiId ? "var(--color-primary)" : "var(--color-border)"}`,
                                borderRadius: "var(--radius-sm)",
                                color: "#FFFFFF",
                                fontSize: 14,
                                outline: "none",
                              }}
                            />
                            
                            <button
                              onClick={startPaymentProcessing}
                              style={{
                                padding: "0 16px",
                                background: "var(--color-primary)",
                                color: "#FFFFFF",
                                border: "none",
                                borderRadius: "var(--radius-sm)",
                                fontWeight: 600,
                                fontSize: 13,
                                cursor: "pointer",
                              }}
                            >
                              Pay Now
                            </button>
                          </div>
                          {errors.upiId && <div style={{ fontSize: 10, color: "red", marginTop: 4 }}>{errors.upiId}</div>}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Processing State Loader */}
            {paymentState === "processing" && (
              <div style={{ padding: "48px 24px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <div style={{ position: "relative", width: 70, height: 70, marginBottom: 24 }}>
                  {/* Rotating spinners */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      border: "3px solid transparent",
                      borderTopColor: "var(--color-primary)",
                      borderRadius: "50%",
                    }}
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    style={{
                      position: "absolute",
                      inset: 8,
                      border: "2px solid transparent",
                      borderBottomColor: "var(--color-primary)",
                      borderRadius: "50%",
                    }}
                  />
                  <ShieldCheck size={26} color="var(--color-primary)" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)" }} />
                </div>

                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "var(--color-text)", margin: "0 0 8px" }}>
                  Securing Transaction
                </h3>
                <p style={{ fontSize: 13, color: "var(--color-text-secondary)", maxWidth: 280, margin: "0 auto 16px", height: 20 }}>
                  {stepsList[processingStep]}
                </p>
                
                {/* Progress bar */}
                <div style={{ width: 200, height: 2, background: "var(--color-border)", borderRadius: 1, margin: "0 auto", overflow: "hidden" }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(processingStep + 1) * 25}%` }}
                    transition={{ duration: 1 }}
                    style={{ height: "100%", background: "var(--color-primary)" }}
                  />
                </div>
              </div>
            )}

            {/* Success Notification Overlay */}
            {paymentState === "success" && (
              <div style={{ padding: "40px 24px", textAlign: "center" }}>
                
                {/* Animated checkmark icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: "rgba(31,81,53,0.1)",
                    border: "1px solid rgba(31,81,53,0.4)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 20px",
                    boxShadow: "0 0 20px rgba(31,81,53,0.2)",
                  }}
                >
                  <Check size={28} color="#4ade80" strokeWidth={3} />
                </motion.div>

                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, color: "#FFFFFF", margin: "0 0 6px" }}>
                  Payment Approved
                </h3>
                <div style={{ fontSize: 11, color: "var(--color-text-muted)", fontFamily: "monospace", letterSpacing: "0.02em", marginBottom: 20 }}>
                  Transaction ID: PAY-DMK-{Math.floor(100000 + Math.random() * 900000)}
                </div>

                {/* Simulated updates loading */}
                <div style={{ background: "var(--color-bg-secondary)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", padding: "16px 20px", textAlign: "left", marginBottom: 24, display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {successChecked[0] ? <CheckCircle2 size={13} color="#4ade80" /> : <Loader2 size={13} className="animate-spin" color="var(--color-accent)" />}
                    <span style={{ fontSize: 12, color: successChecked[0] ? "var(--color-text)" : "var(--color-text-secondary)" }}>Verifying settlement signatures</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {successChecked[1] ? <CheckCircle2 size={13} color="#4ade80" /> : <Loader2 size={13} className="animate-spin" color="var(--color-accent)" />}
                    <span style={{ fontSize: 12, color: successChecked[1] ? "var(--color-text)" : "var(--color-text-secondary)" }}>Generating digital casting invoice</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {successChecked[2] ? <CheckCircle2 size={13} color="#4ade80" /> : <Loader2 size={13} className="animate-spin" color="var(--color-accent)" />}
                    <span style={{ fontSize: 12, color: successChecked[2] ? "var(--color-text)" : "var(--color-text-secondary)" }}>Unlocking premium account parameters</span>
                  </div>
                </div>

                <button
                  onClick={onSuccess}
                  disabled={!successChecked[2]}
                  style={{
                    height: 48,
                    width: "100%",
                    background: successChecked[2] ? "var(--color-primary)" : "var(--color-bg-secondary)",
                    color: successChecked[2] ? "#FFFFFF" : "var(--color-text-muted)",
                    border: "none",
                    borderRadius: "var(--radius-sm)",
                    fontWeight: 600,
                    fontSize: 14,
                    cursor: successChecked[2] ? "pointer" : "not-allowed",
                    boxShadow: successChecked[2] ? "var(--shadow-glow-red)" : "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    transition: "all 0.3s",
                  }}
                >
                  Enter Dhamaka Elite <ArrowRight size={14} />
                </button>
              </div>
            )}

            {/* Footer Trust badge */}
            <div
              style={{
                padding: "12px 24px",
                background: "rgba(9, 7, 7, 0.2)",
                borderTop: "1px solid var(--color-border)",
                textAlign: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                fontSize: 10,
                color: "var(--color-text-muted)",
              }}
            >
              <ShieldCheck size={12} color="var(--color-primary)" /> Secure 256-bit SSL encrypted connection
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
