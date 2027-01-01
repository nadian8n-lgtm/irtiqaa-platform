import Link from "next/link";

export default function RootPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui, -apple-system, sans-serif",
        background: "#faf8f5",
        color: "#1f2d2a",
        padding: "24px",
      }}
    >
      <div style={{ textAlign: "center", maxWidth: 480 }}>
        <p style={{ fontSize: 14, letterSpacing: 1, color: "#3f8d79", marginBottom: 10 }}>IRTIQAA / ارتقاء</p>
        <h1 style={{ fontSize: 32, margin: "0 0 10px" }}>اختر اللغة / Choose language</h1>
        <p style={{ color: "#5f6f6a", marginBottom: 24 }}>Select your preferred language to continue.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/ar" style={{ padding: "12px 22px", borderRadius: 999, background: "#307161", color: "#fff", textDecoration: "none", fontWeight: 600 }}>العربية</Link>
          <Link href="/fr" style={{ padding: "12px 22px", borderRadius: 999, border: "1px solid #b9dfd1", color: "#295b50", textDecoration: "none", fontWeight: 600 }}>Français</Link>
          <Link href="/en" style={{ padding: "12px 22px", borderRadius: 999, border: "1px solid #b9dfd1", color: "#295b50", textDecoration: "none", fontWeight: 600 }}>English</Link>
        </div>
      </div>
    </main>
  );
}
