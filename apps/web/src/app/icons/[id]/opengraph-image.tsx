import { ImageResponse } from "next/og";
import { registry } from "@/lib/catalog";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return registry.icons.map((icon) => ({ id: icon.id }));
}

export default async function IconOpenGraphImage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const icon = registry.icons.find((i) => i.id === id);
  const title = icon?.name ?? id;
  const category = icon?.category ?? "Icons";
  const animated = Boolean(icon?.motion);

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
          background: "linear-gradient(135deg, #faf9f6 0%, #eef3ff 100%)",
          color: "#0f172a",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 26, fontWeight: 700 }}>Pip &amp; Pixel</span>
          <span style={{ color: "#94a3b8", fontSize: 26 }}>/</span>
          <span style={{ fontSize: 24, color: "#526075" }}>{category}</span>
          {animated && (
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
              Pure-CSS Animated
            </span>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              fontSize: 80,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 26, color: "#475569" }}>
            {icon?.motion?.description ??
              "Handcrafted 24×24 SVG icon with 1.75px stroke and round caps."}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "18px 24px",
            borderRadius: 14,
            background: "#ffffff",
            border: "1px solid rgba(15, 23, 42, 0.1)",
            fontSize: 22,
            color: "#1e293b",
          }}
        >
          <span>npx shadcn@latest add https://pip-and-pixel.vercel.app/r/{id}.json</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
