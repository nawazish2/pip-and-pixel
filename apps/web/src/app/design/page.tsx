import { routeTitles } from "@/lib/routeTitles";
import { iconCount, motionCount } from "@/lib/catalog";
import { Compass, Heart, Search } from "pip-and-pixel";
import { ChapterBanner } from "@/components/ChapterBanner";

const palette = [
  { name: "Sky", hex: "#d4eaff" },
  { name: "Meadow", hex: "#dceac2" },
  { name: "Sun", hex: "#ffdf8c" },
  { name: "Pixel", hex: "#80a3ff" },
  { name: "Dusk", hex: "#223364" },
  { name: "Ink", hex: "#0f172a" },
];

const notes = [
  {
    q: "Why a 24×24 viewBox with 1.75px default stroke?",
    a: "At 16px to 24px UI sizes, 2px strokes feel heavy on dense shapes while 1.5px can feel faint next to medium-weight DM Sans. 1.75px with round caps and joins hits the visual sweet spot.",
  },
  {
    q: "How does pure-CSS motion stay accessible?",
    a: "Every animated SVG wraps its @keyframes inside @media (prefers-reduced-motion: no-preference). Viewers who prefer reduced motion see the crisp static drawing automatically with zero JS checks.",
  },
  {
    q: "Why keep one source of truth for React, shadcn, and MCP?",
    a: `All ${iconCount} static SVGs and ${motionCount} motion SVGs live in Icons/ and Motion/. A single validation and generation pipeline builds packages/react, public/r/*.json, registry.json, and llms.txt so nothing drifts.`,
  },
];

export const metadata = {
  title: routeTitles["/design"],
  description: "Explore the grid, geometry and motion behind Pip & Pixel icons.",
  alternates: { canonical: "/design" },
};

export default function DesignPage() {
  return (
    <main>
      <ChapterBanner page="design" />

      <section className="page-section">
        <div
          className="shell"
          style={{ display: "grid", gap: 24, maxWidth: 860 }}
        >
          <div className="card-panel">
            <h3>Optical scale comparison</h3>
            <p style={{ marginTop: 6 }}>
              Consistent stroke weight across 16px, 24px, and 36px UI contexts.
            </p>
            <div
              className="stage-dots"
              style={{
                minHeight: 148,
                marginTop: 16,
                display: "flex",
                gap: 32,
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "flex-end",
                padding: 20,
              }}
            >
              {[
                { label: "16px", el: <Compass size={16} /> },
                { label: "24px", el: <Compass size={24} /> },
                { label: "36px", el: <Compass size={36} /> },
                { label: "animated", el: <Heart size={24} animated /> },
                {
                  label: "hover",
                  el: <Search size={24} animated trigger="hover" />,
                },
              ].map((s) => (
                <div
                  key={s.label}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      height: 36,
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    {s.el}
                  </div>
                  <code style={{ fontSize: "0.72rem", color: "var(--muted)" }}>
                    {s.label}
                  </code>
                </div>
              ))}
            </div>
          </div>

          <div className="card-panel">
            <h3>Day-to-night palette</h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
                gap: 10,
                marginTop: 16,
              }}
            >
              {palette.map(({ name, hex }) => (
                <div key={hex}>
                  <div
                    style={{
                      height: 52,
                      borderRadius: 10,
                      background: hex,
                      border: "1px solid rgba(15,23,42,0.08)",
                    }}
                  />
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginTop: 6,
                      fontSize: "0.75rem",
                    }}
                  >
                    <strong style={{ fontWeight: 500 }}>{name}</strong>
                    <code style={{ color: "var(--muted)", fontSize: "0.7rem" }}>
                      {hex}
                    </code>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gap: 12 }}>
            {notes.map((n) => (
              <details key={n.q} open className="card-panel">
                <summary
                  style={{
                    fontFamily: "var(--display)",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {n.q}
                </summary>
                <p style={{ marginTop: 10 }}>{n.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
