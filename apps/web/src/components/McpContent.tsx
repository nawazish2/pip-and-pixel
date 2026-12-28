"use client";

import { FlowExample } from "./FlowExample";
import { useState } from "react";
import Link from "next/link";
import { getIconComponent, registry, iconCount, motionCount } from "@/lib/catalog";
import { CopyButton } from "./CopyButton";

const CLIENTS = {
  cursor: {
    label: "Cursor",
    file: ".cursor/mcp.json",
    code: JSON.stringify(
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
    ),
  },
  claude: {
    label: "Claude Desktop",
    file: "claude_desktop_config.json",
    code: JSON.stringify(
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
    ),
  },
  antigravity: {
    label: "Antigravity",
    file: "mcp_config.json",
    code: JSON.stringify(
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
    ),
  },
  cli: {
    label: "Claude Code CLI",
    file: "Terminal",
    code: "claude mcp add pip-and-pixel -- npx -y pip-and-pixel-mcp",
  },
} as const;

const FLOWS = {
  auth: {
    label: "Auth form",
    icons: [
      "mail",
      "lock",
      "unlock",
      "eye",
      "eye-off",
      "key",
      "check",
      "alert",
    ],
    stateful: ["LockStateIcon", "EyeStateIcon"],
    note: "Sign-in, sign-up, password visibility, and verification feedback.",
  },
  toolbar: {
    label: "App toolbar",
    icons: [
      "search",
      "filter",
      "sort",
      "copy",
      "share",
      "download",
      "refresh",
      "sidebar",
    ],
    stateful: [
      "CopyStateIcon",
      "DownloadStateIcon",
      "ThemeStateIcon",
      "MenuStateIcon",
      "SortStateIcon",
      "SyncStateIcon",
    ],
    note: "Header actions, search, sorting, and theme toggle.",
  },
  checkout: {
    label: "Checkout",
    icons: [
      "bag",
      "card",
      "gift",
      "package",
      "receipt",
      "tag",
      "lock",
      "check",
    ],
    stateful: ["LockStateIcon"],
    note: "Cart, payment, promo tags, and order confirmation.",
  },
  social: {
    label: "Social feed",
    icons: [
      "heart",
      "bookmark",
      "star",
      "thumbs-up",
      "message",
      "share",
      "notification",
      "users",
    ],
    stateful: [
      "LikeStateIcon",
      "BookmarkStateIcon",
      "StarStateIcon",
      "BellStateIcon",
    ],
    note: "Feeds, reactions, saves, and team collaboration.",
  },
  media: {
    label: "Media player",
    icons: [
      "play",
      "pause",
      "volume",
      "volume-off",
      "maximize",
      "minimize",
      "camera",
      "music",
    ],
    stateful: ["PlayStateIcon", "VolumeStateIcon", "ExpandStateIcon"],
    note: "Audio, video, and studio playback controls.",
  },
  agent: {
    label: "AI agent",
    icons: ["agent", "prompt", "workflow", "tool-call", "memory", "tokens", "voice", "guardrails", "send"],
    stateful: ["CopyStateIcon", "SyncStateIcon", "ChevronStateIcon"],
    note: "Agent conversations, tool calls, memory and token usage.",
  },
  design: {
    label: "Design editor",
    icons: ["palette", "bezier", "frame", "eyedropper", "align-left", "component", "brush", "layers"],
    stateful: ["EyeStateIcon", "ExpandStateIcon"],
    note: "Design editors, artboards and vector toolbars.",
  },
  developer: {
    label: "Developer UI",
    icons: [
      "terminal",
      "code",
      "file-code",
      "git-branch",
      "pull-request",
      "git-merge",
      "bug",
      "deploy",
      "database",
      "server",
      "cpu",
      "copy",
    ],
    stateful: ["CopyStateIcon", "ChevronStateIcon", "SyncStateIcon"],
    note: "Docs, code blocks, CLI panels, and infra dashboards.",
  },
} as const;

const TOOLS = [
  {
    name: "search_icons",
    sig: "{ query?, category?, motion? }",
    desc: `Filter all ${iconCount} icons by keyword, category, or pure-CSS animation support.`,
  },
  {
    name: "inspect_icon",
    sig: "{ id }",
    desc: "Read exact ID, 24×24 viewBox, source paths, keywords, and motion notes.",
  },
  {
    name: "get_icon",
    sig: "{ id, variant?, size?, stroke?, color? }",
    desc: "Return static or animated SVG tuned to custom size, stroke weight, and color.",
  },
  {
    name: "suggest_flow",
    sig: "{ flow }",
    desc: "Recommend a balanced icon set, stateful React components, and import statement for a whole screen flow.",
  },
];

export function McpContent() {
  const [client, setClient] = useState<keyof typeof CLIENTS>("cursor");
  const [flowKey, setFlowKey] = useState<keyof typeof FLOWS>("auth");

  const activeClient = CLIENTS[client];
  const [request, write] = useState("");
  const [missing, warn] = useState(false);
  const matchers: [keyof typeof FLOWS, RegExp][] = [
    ["agent", /\b(agents?|ai|chatbot|copilot)\b/i],
    ["design", /\bdesign(er)?\b/i],
    ["auth", /auth|login|sign[ -]?(in|up)|password|register/i],
    ["checkout", /checkout|payment|cart|shop|order/i],
    ["social", /social|post|like|feed|comment/i],
    ["media", /media|music|play|audio|video/i],
    ["developer", /developer|build|terminal|code|deploy|console/i],
    ["toolbar", /toolbar|search|menu|filter|sort/i],
  ];
  const activeFlow = FLOWS[flowKey];
  const flowIcons = activeFlow.icons
    .map((id) => registry.icons.find((i) => i.id === id))
    .filter((i): i is (typeof registry.icons)[number] => Boolean(i));

  const flowPrompt = `Use the pip-and-pixel MCP tool suggest_flow with { "flow": "${flowKey}" }. Install or import the recommended stateful icons (${activeFlow.stateful.join(", ")}) and matching static icons into my React component.`;

  const webAgentPrompt = `Read /llms.txt and /registry.json from Pip & Pixel, pick matching 24x24 icons for my UI, and use the original SVGs with currentColor and prefers-reduced-motion styles.`;

  return (
    <div className="docs-layout">
      <aside className="docs-toc" aria-label="On this page">
        <strong>On this page</strong>
        <a href="#connect">Connect MCP</a>
        <a href="#tools">MCP tools</a>
        <a href="#flow-demo">Try suggest_flow</a>
        <a href="#registry">Agentic registry</a>
      </aside>

      <div className="docs-main">
        {/* 01 Connect */}
        <section id="connect" className="docs-block">
          <div className="docs-step-head">
            <span className="step-num">01</span>
            <div>
              <h2>Connect over local stdio</h2>
              <p>
                Zero API keys and no repo clone required. Pick your coding
                assistant below and paste the config.
              </p>
            </div>
          </div>

          <div className="code-box">
            <div className="code-head">
              <div className="segmented" role="group" aria-label="MCP client">
                {(Object.keys(CLIENTS) as (keyof typeof CLIENTS)[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={client === k}
                    onClick={() => setClient(k)}
                  >
                    {CLIENTS[k].label}
                  </button>
                ))}
              </div>
              <CopyButton value={activeClient.code} label="Copy config" />
            </div>
            <pre>
              <code>{activeClient.code}</code>
            </pre>
          </div>
          <p style={{ fontSize: "0.8rem", fontFamily: "var(--mono)" }}>
            Target: <code>{activeClient.file}</code>
          </p>
        </section>

        {/* 02 Tools */}
        <section id="tools" className="docs-block">
          <div className="docs-step-head">
            <span className="step-num">02</span>
            <div>
              <h2>Four read-only MCP tools</h2>
              <p>
                Every tool is read-only, idempotent, and returns structured JSON
                metadata alongside ready-to-use SVG markup.
              </p>
            </div>
          </div>

          <div className="two-col">
            {TOOLS.map((t) => (
              <div key={t.name} className="card-panel" style={{ padding: 18 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                    flexWrap: "wrap",
                  }}
                >
                  <code
                    style={{
                      fontSize: "0.82rem",
                      fontWeight: 600,
                      color: "var(--blue)",
                      background: "var(--wash)",
                      padding: "2px 8px",
                      borderRadius: 6,
                    }}
                  >
                    {t.name}
                  </code>
                  <code style={{ fontSize: "0.72rem", color: "var(--muted)" }}>
                    {t.sig}
                  </code>
                </div>
                <p style={{ marginTop: 10, fontSize: "0.86rem" }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 03 Interactive suggest_flow */}
        <section id="flow-demo" className="docs-block">
          <div className="docs-step-head">
            <span className="step-num">03</span>
            <div>
              <h2>Preview suggest_flow</h2>
              <p>
                Click a UI flow to see the exact icons and stateful React
                components <code>suggest_flow</code> returns to your agent.
              </p>
            </div>
          </div>

          <form
            className="flow-search"
            onSubmit={(e) => {
              e.preventDefault();
              const match = matchers.find(([, pattern]) =>
                pattern.test(request),
              );
              warn(!match);
              if (match) setFlowKey(match[0]);
            }}
          >
            <input
              className="search-input"
              aria-label="Describe a screen"
              placeholder="Try a checkout screen"
              value={request}
              onChange={(e) => write(e.target.value)}
              required
            />
            <button className="btn-primary">Find flow</button>
            <small role="status">
              {missing
                ? "No matching example. Choose a flow below."
                : "Local keyword preview of eight flows. No agent connection needed."}
            </small>
          </form>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {(Object.keys(FLOWS) as (keyof typeof FLOWS)[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setFlowKey(k);
                  warn(false);
                  write("");
                }}
                aria-pressed={flowKey === k}
                className={flowKey === k ? "btn-primary" : "btn-outline"}
                style={{ minHeight: 32, padding: "0 12px", fontSize: "0.8rem" }}
              >
                {FLOWS[k].label}
              </button>
            ))}
          </div>

          <div className="card-panel" style={{ display: "grid", gap: 16 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              <p style={{ fontSize: "0.875rem" }}>{activeFlow.note}</p>
              <div className="stateful-chips">
                {activeFlow.stateful.map((s) => (
                  <code key={s}>{s}</code>
                ))}
              </div>
            </div>

            <div
              className="docs-preview-stage"
              style={{
                margin: 0,
                padding: 16,
                flexWrap: "wrap",
                gap: 10,
                minHeight: 84,
              }}
            >
              {flowIcons.map((icon) => {
                const Icon = getIconComponent(icon.name);
                return (
                  <Link
                    key={icon.id}
                    href={`/icons/${icon.id}`}
                    className="docs-icon-chip"
                    title={icon.name}
                  >
                    <Icon
                      size={22}
                      animated={Boolean(icon.motion)}
                      trigger="hover"
                    />
                  </Link>
                );
              })}
            </div>

            <FlowExample key={flowKey} flow={flowKey} />
            <div className="code-box">
              <div className="code-head">
                <span>Prompt for your coding assistant</span>
                <CopyButton value={flowPrompt} label="Copy prompt" />
              </div>
              <pre>
                <code>{flowPrompt}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* 04 Public Agentic Registry */}
        <section id="registry" className="docs-block">
          <div className="docs-step-head">
            <span className="step-num">04</span>
            <div>
              <h2>Public agent discovery</h2>
              <p>
                For web-enabled agents without local MCP, point them directly to
                our machine-readable endpoints.
              </p>
            </div>
          </div>

          <div className="three-col">
            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener"
              className="card-panel"
              style={{ padding: 18 }}
            >
              <code style={{ color: "var(--blue)", fontSize: "0.82rem" }}>
                /llms.txt
              </code>
              <p style={{ marginTop: 6, fontSize: "0.84rem" }}>
                Concise markdown index for LLMs and web agents.
              </p>
            </a>
            <a
              href="/registry.json"
              target="_blank"
              rel="noopener"
              className="card-panel"
              style={{ padding: 18 }}
            >
              <code style={{ color: "var(--blue)", fontSize: "0.82rem" }}>
                /registry.json
              </code>
              <p style={{ marginTop: 6, fontSize: "0.84rem" }}>
                Full catalog of {iconCount} icons, {motionCount} animations, and keywords.
              </p>
            </a>
            <a
              href="/r/registry.json"
              target="_blank"
              rel="noopener"
              className="card-panel"
              style={{ padding: 18 }}
            >
              <code style={{ color: "var(--blue)", fontSize: "0.82rem" }}>
                /r/registry.json
              </code>
              <p style={{ marginTop: 6, fontSize: "0.84rem" }}>
                276 shadcn-compatible component registry items.
              </p>
            </a>
          </div>

          <div className="code-box">
            <div className="code-head">
              <span>Web-agent prompt</span>
              <CopyButton value={webAgentPrompt} label="Copy prompt" />
            </div>
            <pre>
              <code>{webAgentPrompt}</code>
            </pre>
          </div>
        </section>
      </div>
    </div>
  );
}
