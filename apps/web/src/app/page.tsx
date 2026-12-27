import Link from "next/link";

import { registry } from "@/lib/catalog";
import { HeroArt } from "@/components/HeroArt";
import { LandingPlayground } from "@/components/LandingPlayground";
import { StatefulShowcase } from "@/components/StatefulShowcase";
import { RealUiPreview } from "@/components/RealUiPreview";
import { CopyButton } from "@/components/CopyButton";

export const metadata = { alternates: { canonical: "/" } };

const sampleIds = [
  "coffee",
  "heart",
  "download",
  "camera",
  "bookmark",
  "plant",
  "notification",
  "moon",
  "folder",
  "search",
];
const sampleIcons = sampleIds
  .map((id) => registry.icons.find((i) => i.id === id)!)
  .filter(Boolean);

export default function HomePage() {
  const mcpConfig = JSON.stringify(
    {
      mcpServers: {
        "pip-and-pixel": {
          command: "npx",
          args: ["-y", "pip-and-pixel-mcp"],
        },
      },
    },
    null,
    2,
  );

  return (
    <main className="landing">
      <section className="hero">
        <HeroArt />
        <div className="shell hero-content">
          <h1>
            Little icons.
            <br />
            Big <em>personality.</em>
          </h1>
          <p>
            {registry.icons.length} hand-drawn SVG icons with playful motion and ready-to-use React components.
          </p>
          <div className="hero-cta">
            <Link href="/icons" className="btn-primary">
              Explore icons →
            </Link>
            <Link href="/studio" className="btn-outline">
              Open Studio
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="shell">
          <div className="section-row">
            <div>
              <h2>Icon playground</h2>
              <Link className="new-icons-link" href="/icons?category=New">Explore 50 new icons →</Link>
            </div>
            <Link href="/icons" className="btn-outline">
              Browse all {registry.icons.length} →
            </Link>
          </div>
          <LandingPlayground icons={sampleIcons} />
        </div>
      </section>

      <section className="page-section">
        <div className="shell">
          <div className="section-row">
            <div>
              <h2>Icons that respond</h2>
            </div>
            <Link href="/docs" className="btn-outline">
              Read usage docs →
            </Link>
          </div>
          <StatefulShowcase />
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="section-row">
            <div>
              <h2>In the workspace</h2>
            </div>
            <Link href="/icons" className="btn-outline">
              Explore icons →
            </Link>
          </div>
          <RealUiPreview />
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="dark-band">
            <div>
              <span className="kicker">MCP for coding assistants</span>
              <h2>Give your agent an eye for icons.</h2>
              <p>
                Ask for a sign-in screen and get matching icons for email,
                password visibility and verification.
              </p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <Link href="/mcp" className="btn-primary">
                  Connect MCP →
                </Link>
                <Link href="/mcp#flow-demo" className="btn-outline">
                  Preview flows
                </Link>
              </div>
            </div>
            <div className="code-box">
              <div className="code-head">
                <span>mcpServers.json</span>
                <CopyButton value={mcpConfig} label="Copy config" />
              </div>
              <pre>
                <code>{mcpConfig}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
