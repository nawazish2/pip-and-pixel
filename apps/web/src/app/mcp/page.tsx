import { CopyButton } from "@/components/CopyButton";
import { ChapterBanner } from "@/components/ChapterBanner";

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

export default function McpPage() {
  return (
    <main>
      <ChapterBanner page="mcp" />
      <section className="page-section">
        <div className="shell" style={{ display: "grid", gap: 24 }}>
          <div className="two-col">
            <div className="card-panel">
              <code>search_icons</code>
              <p style={{ marginTop: 8 }}>Filter all 100 icons by keyword, category, or motion support.</p>
            </div>
            <div className="card-panel">
              <code>inspect_icon</code>
              <p style={{ marginTop: 8 }}>Read exact ID, viewBox, source paths, and motion metadata.</p>
            </div>
            <div className="card-panel">
              <code>get_icon</code>
              <p style={{ marginTop: 8 }}>Return static or animated SVG tuned to custom size, stroke, and color.</p>
            </div>
            <div className="card-panel">
              <code>suggest_flow</code>
              <p style={{ marginTop: 8 }}>Recommend a curated icon set and stateful React components for flows like auth, checkout, toolbar, or developer.</p>
            </div>
          </div>

          <div className="code-box">
            <div className="code-head">
              <span>Cursor / Claude Desktop / Antigravity MCP config</span>
              <CopyButton value={mcpConfig} label="Copy JSON" />
            </div>
            <pre>
              <code>{mcpConfig}</code>
            </pre>
          </div>
        </div>
      </section>
    </main>
  );
}
