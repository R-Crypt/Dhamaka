// Admin layout — in production would check user role from Supabase
// styled in a monochrome Notion/Linear console aesthetic
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100dvh", background: "#09090b", color: "#f4f4f5" }}>
      {/* Admin console header */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          height: 52,
          background: "#09090b",
          borderBottom: "1px solid #27272a",
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          gap: 12,
        }}
      >
        <div
          style={{
            width: 22,
            height: 22,
            borderRadius: 4,
            background: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 12,
            fontWeight: 800,
            color: "#09090b",
            fontFamily: "var(--font-body)",
          }}
        >
          D
        </div>
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 14,
            fontWeight: 600,
            color: "#f4f4f5",
            letterSpacing: "-0.01em"
          }}
        >
          DHAMAKA Console
        </span>
        <span
          style={{
            marginLeft: "auto",
            padding: "2px 8px",
            background: "transparent",
            border: "1px solid #3f3f46",
            borderRadius: "4px",
            fontSize: 9,
            fontWeight: 600,
            color: "#a1a1aa",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          System Admin
        </span>
      </div>
      <main style={{ padding: "20px" }}>{children}</main>
    </div>
  );
}
