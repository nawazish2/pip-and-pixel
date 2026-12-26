import Link from "next/link";
import { Compass } from "pip-and-pixel";
import { registry, getIconComponent } from "@/lib/catalog";
import { HeroArt } from "@/components/HeroArt";
import { LandingPlayground } from "@/components/LandingPlayground";
import { StatefulShowcase } from "@/components/StatefulShowcase";
import { RealUiPreview } from "@/components/RealUiPreview";
import { CopyButton } from "@/components/CopyButton";

const sampleIds = [
  "heart",
  "home",
  "coffee",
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

const featuredMotion = [
  "heart",
  "notification",
  "coffee",
  "search",
  "camera",
  "moon",
]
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
    <main>
      <section className="hero">
        <HeroArt />
        <div className="shell hero-content">
          <div className="eyebrow">
            <i aria-hidden="true" />
            <span>100 SVGs · 30 animations · 16 stateful icons · MCP ready</span>
          </div>
          <h1>
            Little icons.
            <br />
            Big <em>personality</em>
          </h1>
          <p>
            Handcrafted React icons with pure-CSS motion and built-in UI states.
            Zero JS overhead.
          </p>
          <div className="hero-cta">
            <Link href="/icons" className="btn-primary">
              Browse 100 icons →
            </Link>
            <Link href="/docs" className="btn-outline">
              Install library
            </Link>
            <Link href="/mcp" className="btn-outline">
              Setup MCP
            </Link>
          </div>
        </div>
      </section>

      <div className="spec-bar">
        <div className="shell spec-inner">
          <span>
            <strong>100</strong> static SVGs
          </span>
          <span>
            <strong>30</strong> CSS animations
          </span>
          <span>
            <strong>24×24</strong> optical grid
          </span>
          <span>
            <strong>MIT</strong> license
          </span>
          <span>
            <strong>npx</strong> shadcn &amp; MCP
          </span>
        </div>
      </div>

      <section className="page-section">
        <div className="shell">
          <div className="section-row">
            <div>
              <span className="kicker">Live package preview</span>
              <h2>Powered directly by pip-and-pixel</h2>
            </div>
            <Link href="/icons" className="btn-outline">
              View all 100 →
            </Link>
          </div>
          <LandingPlayground icons={sampleIcons} />
        </div>
      </section>

      <section
        className="page-section"
        style={{
          background: "#f4f3ee",
          borderTop: "1px solid var(--line)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div className="shell">
          <div className="section-row">
            <div>
              <span className="kicker">SVG motion</span>
              <h2>Pure CSS animations, zero JS overhead</h2>
            </div>
            <Link href="/motion" className="btn-outline">
              Explore all 30 →
            </Link>
          </div>
          <div className="icon-grid">
            {featuredMotion.map((icon) => {
              const Icon = getIconComponent(icon.name);
              return (
                <Link
                  key={icon.id}
                  href={`/icons/${icon.id}`}
                  className="icon-card"
                >
                  <span className="motion-dot">motion</span>
                  <Icon size={32} animated />
                  <span>{icon.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="shell">
          <div className="section-row">
            <div>
              <span className="kicker">Stateful UI verbs</span>
              <h2>One component, every UI state</h2>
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
              <span className="kicker">In a real UI</span>
              <h2>Crisp at 16px in light and dark apps</h2>
            </div>
            <Link href="/icons" className="btn-outline">
              Browse 100 icons →
            </Link>
          </div>
          <RealUiPreview />
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 0 }}>
        <div className="shell two-col">
          <div className="card-panel">
            <div className="stage-dots" style={{ minHeight: 168, marginBottom: 16 }}>
              <Compass size={48} strokeWidth={1.75} />
            </div>
            <span className="kicker">Design system</span>
            <h3>Optical 24×24 grid &amp; 1.75px stroke</h3>
            <p style={{ margin: "8px 0 16px" }}>
              Every drawing uses round caps, round joins, and currentColor so
              icons stay balanced next to UI text at any size.
            </p>
            <Link href="/design" className="btn-outline">
              Read design notes →
            </Link>
          </div>

          <div className="card-panel">
            <div
              className="stage-dots"
              style={{
                minHeight: 168,
                marginBottom: 16,
                backgroundColor: "#fdf6f2",
                display: "flex",
                gap: 10,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <span className="btn-outline">Like</span>
              <span className="btn-outline">Save</span>
              <span className="btn-outline">Copy SVG</span>
            </div>
            <span className="kicker">Micro-interactions</span>
            <h3>Installable button patterns</h3>
            <p style={{ margin: "8px 0 16px" }}>
              Drop springy Like, Save, and Copy buttons straight into your app
              with one shadcn CLI command.
            </p>
            <Link href="/interactions" className="btn-outline">
              Open interactions →
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="dark-band">
            <div>
              <span className="kicker">
                MCP &amp; Agentic
              </span>
              <h2>Zero-clone MCP and public agent discovery</h2>
              <p>
                Run <code>pip-and-pixel-mcp</code> over stdio via npx, or point
                any agent at <code>/llms.txt</code> and{" "}
                <code>/registry.json</code>.
              </p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <Link href="/mcp" className="btn-primary">
                  Open MCP guide →
                </Link>
                <a href="/llms.txt" className="btn-outline">
                  /llms.txt
                </a>
                <a href="/r/registry.json" className="btn-outline">
                  /r/registry.json
                </a>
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
