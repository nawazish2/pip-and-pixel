import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Pip & Pixel — Little icons. Big personality.";

function art(name: string) {
  const svg = readFileSync(resolve(process.cwd(), "public/art", name + ".svg"));
  return "data:image/svg+xml;base64," + svg.toString("base64");
}

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "linear-gradient(#e3efff,#fffdf8)",
        color: "#17263e",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <img
        src={art("park")}
        alt=""
        width={1200}
        height={630}
        style={{ position: "absolute", bottom: 0 }}
      />
      <img
        src={art("flutter")}
        width={150}
        height={90}
        alt=""
        style={{ position: "absolute", left: 95, top: 75 }}
      />
      <img
        src={art("flight")}
        width={160}
        height={90}
        alt=""
        style={{ position: "absolute", right: 95, top: 70 }}
      />
      <div
        style={{
          display: "flex",
          marginTop: 62,
          fontSize: 34,
          fontWeight: 700,
          alignItems: "center",
          gap: 12,
        }}
      >
        <img src={art("mark")} width={54} height={54} alt="" />
        Pip &amp; Pixel
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 88,
          fontWeight: 700,
          letterSpacing: "-0.055em",
          marginTop: 36,
        }}
      >
        Little icons.
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 88,
          fontWeight: 700,
          letterSpacing: "-0.055em",
          color: "#2f53bd",
          marginTop: -12,
        }}
      >
        Big personality.
      </div>
      <div style={{ display: "flex", fontSize: 27, marginTop: 28 }}>
        SVG icons, motion and React components
      </div>
      <img
        src={art("pip")}
        alt=""
        width={272}
        height={286}
        style={{ position: "absolute", bottom: 60, left: 22 }}
      />
      <img
        src={art("pixel")}
        alt=""
        width={272}
        height={286}
        style={{ position: "absolute", bottom: 60, right: 22 }}
      />
    </div>,
    size,
  );
}
