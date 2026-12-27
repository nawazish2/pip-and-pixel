import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Pip & Pixel — Handcrafted React icons with pure-CSS motion";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #e7f1ff 0%, #f4f1ff 50%, #faf9f6 100%)",
          color: "#0f172a",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: 7,
              background: "linear-gradient(135deg, #facc15 0%, #2553d4 100%)",
            }}
          />
          <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.03em" }}>
            Pip &amp; Pixel
          </span>
          <span
            style={{
              marginLeft: "auto",
              fontSize: 18,
              color: "#2553d4",
              background: "rgba(37, 83, 212, 0.1)",
              padding: "8px 18px",
              borderRadius: 999,
              fontWeight: 600,
            }}
          >
            MIT Open Source
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Little icons.</span>
            <span style={{ color: "#2553d4" }}>Big personality.</span>
          </div>
          <div style={{ fontSize: 28, color: "#475569", maxWidth: 820 }}>
            Handcrafted React icons with pure-CSS motion and built-in UI states.
            Zero JS overhead.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 28,
            fontSize: 20,
            color: "#334155",
            borderTop: "1px solid rgba(15, 23, 42, 0.1)",
            paddingTop: 24,
          }}
        >
          <span>100 SVGs</span>
          <span>·</span>
          <span>30 CSS animations</span>
          <span>·</span>
          <span>16 stateful icons</span>
          <span>·</span>
          <span>shadcn &amp; MCP ready</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
