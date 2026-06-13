"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Plus, Image as ImageIcon, Video, Eye, Trash2 } from "lucide-react";

interface MediaItem {
  id: string;
  type: "photo" | "video";
  url: string;
  title: string;
}

const INITIAL_MEDIA: MediaItem[] = [
  { id: "m1", type: "photo", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80", title: "Main Headshot" },
  { id: "m2", type: "photo", url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80", title: "Profile Side Profile" },
  { id: "m3", type: "video", url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", title: "NSD Theatre Monologue" },
  { id: "m4", type: "video", url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4", title: "Commercial Reel 2026" },
];

export default function PortfolioPage() {
  const [mediaList, setMediaList] = useState<MediaItem[]>(INITIAL_MEDIA);
  const [activeMedia, setActiveMedia] = useState<MediaItem | null>(null);

  const handleAddMedia = () => {
    // Mock adding new item
    const newItem: MediaItem = {
      id: "m" + (mediaList.length + 1),
      type: "photo",
      url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
      title: "New Headshot " + (mediaList.length - 1),
    };
    setMediaList((prev) => [...prev, newItem]);
  };

  const handleRemoveMedia = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setMediaList((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div style={{ padding: "20px", minHeight: "100dvh", background: "var(--color-bg)", paddingBottom: 40 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <Link href="/profile" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 12, background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "white", textDecoration: "none" }}>
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, color: "white", margin: 0, letterSpacing: "-0.02em" }}>Portfolio & Reels</h1>
          <p style={{ fontSize: 13, color: "var(--color-text-muted)", margin: "2px 0 0" }}>Manage your headshots and acting reels</p>
        </div>
      </div>

      {/* Upload button card */}
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={handleAddMedia}
        style={{
          width: "100%",
          padding: "24px",
          background: "var(--color-surface)",
          border: "2.5px dashed var(--color-border)",
          borderRadius: "var(--radius-xl)",
          color: "var(--color-text-secondary)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          cursor: "pointer",
          marginBottom: 24,
          transition: "all 0.2s",
        }}
      >
        <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(229,9,20,0.12)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-primary)" }}>
          <Plus size={22} />
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "white" }}>Upload New Media</div>
          <div style={{ fontSize: 11, color: "var(--color-text-muted)", marginTop: 4 }}>Supports photos and video reels (Max 100MB)</div>
        </div>
      </motion.button>

      {/* Media Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {mediaList.map((item) => (
          <motion.div
            key={item.id}
            layoutId={item.id}
            onClick={() => setActiveMedia(item)}
            style={{
              position: "relative",
              aspectRatio: "1/1.2",
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-lg)",
              overflow: "hidden",
              cursor: "pointer",
            }}
          >
            {item.type === "photo" ? (
              <Image src={item.url} alt={item.title} fill style={{ objectFit: "cover" }} />
            ) : (
              <div style={{ width: "100%", height: "100%", position: "relative" }}>
                <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(5,5,5,0.75)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Video size={16} />
                  </div>
                </div>
                <video src={item.url} muted playsInline style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            )}

            {/* Remove / Options overlay */}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "8px 10px", background: "linear-gradient(to top, rgba(5,5,5,0.9) 0%, transparent 100%)", zIndex: 2, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: 11, color: "white", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", width: "70%" }}>
                {item.title}
              </span>
              <button
                onClick={(e) => handleRemoveMedia(item.id, e)}
                style={{ background: "none", border: "none", color: "var(--color-text-muted)", cursor: "pointer", padding: 4 }}
              >
                <Trash2 size={13} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox / Media Player Overlay */}
      <AnimatePresence>
        {activeMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMedia(null)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(5, 5, 5, 0.95)",
              zIndex: 100,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px",
            }}
          >
            {/* Top Close button */}
            <div style={{ width: "100%", maxWidth: 500, display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ color: "white", fontWeight: 700, fontSize: 16 }}>{activeMedia.title}</div>
              <button style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", color: "white", padding: "6px 12px", borderRadius: "var(--radius-full)", cursor: "pointer", fontSize: 13 }}>
                Close
              </button>
            </div>

            {/* Media Content */}
            <motion.div
              layoutId={activeMedia.id}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: 450,
                aspectRatio: "1/1.2",
                position: "relative",
                borderRadius: "var(--radius-xl)",
                overflow: "hidden",
                boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
              }}
            >
              {activeMedia.type === "photo" ? (
                <Image src={activeMedia.url} alt={activeMedia.title} fill style={{ objectFit: "contain" }} />
              ) : (
                <video src={activeMedia.url} controls autoPlay style={{ width: "100%", height: "100%", background: "#000" }} />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
