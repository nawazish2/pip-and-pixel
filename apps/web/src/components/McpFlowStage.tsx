"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Agent,
  Check,
  PullRequest,
  Deploy,
  Eye,
  GitBranch,
  Headphones,
  Pause,
  Lock,
  Mail,
  Play,
  Prompt,
  Workflow,
  Server,
  ToolCall,
  Volume,
} from "pip-and-pixel";
import { CopyButton } from "./CopyButton";

const FLOW_SCENARIOS = [
  {
    id: "auth",
    prompt: "Sign-in screen",
    summary: "Sign-in · Auth",
    importLine: `import { Mail, Lock, Eye, Check } from "pip-and-pixel";`,
    picks: [
      { name: "Mail", role: "Email field", Icon: Mail },
      { name: "Lock", role: "Password", Icon: Lock },
      { name: "Eye", role: "Reveal input", Icon: Eye },
      { name: "Check", role: "Verified", Icon: Check },
    ],
  },
  {
    id: "agent",
    prompt: "AI agent trace",
    summary: "Agent activity",
    importLine: `import { Prompt, Workflow, ToolCall, Agent } from "pip-and-pixel";`,
    picks: [
      { name: "Prompt", role: "User turn", Icon: Prompt },
      { name: "Workflow", role: "Steps", Icon: Workflow },
      { name: "ToolCall", role: "MCP call", Icon: ToolCall },
      { name: "Agent", role: "Assistant", Icon: Agent },
    ],
  },
  {
    id: "deploy",
    prompt: "Deploy pipeline",
    summary: "Deployment · Developer",
    importLine: `import { GitBranch, PullRequest, Deploy, Server } from "pip-and-pixel";`,
    picks: [
      { name: "GitBranch", role: "Branch", Icon: GitBranch },
      { name: "PullRequest", role: "Review", Icon: PullRequest },
      { name: "Deploy", role: "Ship live", Icon: Deploy },
      { name: "Server", role: "Server", Icon: Server },
    ],
  },
  {
    id: "media",
    prompt: "Media player bar",
    summary: "Playback · Media",
    importLine: `import { Headphones, Play, Volume, Pause } from "pip-and-pixel";`,
    picks: [
      { name: "Headphones", role: "Now playing", Icon: Headphones },
      { name: "Play", role: "Play", Icon: Play },
      { name: "Volume", role: "Output level", Icon: Volume },
      { name: "Pause", role: "Pause", Icon: Pause },
    ],
  },
] as const;

const MCP_JSON = JSON.stringify(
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

const CLAUDE_CLI = "claude mcp add pip-and-pixel -- npx -y pip-and-pixel-mcp";

export function McpFlowStage() {
  const [scenario, setScenario] = useState<(typeof FLOW_SCENARIOS)[number]>(
    FLOW_SCENARIOS[0],
  );
  const [configTab, setConfigTab] = useState<"json" | "cli">("json");

  const examplePrompt = `Use Pip & Pixel to find four icons for this UI: ${scenario.prompt}. Include a React import and explain where each icon fits.`;
  const activeConfig = configTab === "json" ? MCP_JSON : CLAUDE_CLI;

  return (
    <div className="bezel-tray">
      <div className="mcp-console-grid">
        <div className="bezel-core mcp-prompt-pane">
          <div style={{ display: "grid", gap: 8 }}>
            <span className="kicker">MCP for coding assistants</span>
            <h2>Find icons for a whole screen</h2>
            <p style={{ fontSize: "0.9rem", lineHeight: 1.55 }}>
              Connect the local MCP server and ask your agent for a set of
              icons. The examples below show four picks from each collection.
            </p>
          </div>

          <div style={{ display: "grid", gap: 10 }}>
            <small
              style={{
                fontWeight: 600,
                color: "var(--muted)",
                fontSize: "0.76rem",
              }}
            >
              Explore example screens
            </small>
            <div
              className="mcp-prompt-list"
              role="group"
              aria-label="Sample MCP prompts"
            >
              {FLOW_SCENARIOS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className="mcp-prompt-btn"
                  aria-pressed={scenario.id === s.id}
                  onClick={() => setScenario(s)}
                >
                  <span>{s.prompt}</span>
                  <ArrowRight size={14} />
                </button>
              ))}
            </div>
          </div>

          <div className="mcp-resolved-tray" key={scenario.id}>
            <div className="mcp-resolved-head">
              <span>{scenario.summary}</span>
              <CopyButton value={scenario.importLine} label="Copy import" />
            </div>
            <div className="mcp-resolved-icons">
              {scenario.picks.map(({ name, role, Icon }) => (
                <div key={name} className="mcp-resolved-chip">
                  <Icon size={24} animated />
                  <code>{name}</code>
                  <small>{role}</small>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bezel-core mcp-output-pane">
          <div style={{ display: "grid", gap: 12 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
                flexWrap: "wrap",
              }}
            >
              <strong style={{ fontSize: "0.95rem" }}>
                Connect your agent
              </strong>
              <div
                className="segmented"
                role="group"
                aria-label="MCP client format"
              >
                <button
                  type="button"
                  aria-pressed={configTab === "json"}
                  onClick={() => setConfigTab("json")}
                >
                  mcpServers.json
                </button>
                <button
                  type="button"
                  aria-pressed={configTab === "cli"}
                  onClick={() => setConfigTab("cli")}
                >
                  Claude CLI
                </button>
              </div>
            </div>

            {configTab === "cli" && (
              <p className="mcp-instruction">
                Run this command in your project directory. Then open Claude Code
                and try the prompt for the selected screen.
              </p>
            )}
            <div className="code-box">
              <div className="code-head">
                <span>
                  {configTab === "json"
                    ? "Cursor · Claude Desktop · Antigravity"
                    : "Terminal one-liner"}
                </span>
                <CopyButton
                  value={activeConfig}
                  label={configTab === "json" ? "Copy config" : "Copy command"}
                />
              </div>
              <pre>
                <code>{activeConfig}</code>
              </pre>
            </div>
            {configTab === "cli" && (
              <div className="code-box">
                <div className="code-head">
                  <span>Try in Claude Code</span>
                  <CopyButton value={examplePrompt} label="Copy prompt" />
                </div>
                <p className="mcp-example">{examplePrompt}</p>
              </div>
            )}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <a
                href="/llms.txt"
                target="_blank"
                rel="noopener"
                className="btn-outline"
                style={{ borderRadius: 999 }}
              >
                /llms.txt
              </a>
              <a
                href="/registry.json"
                target="_blank"
                rel="noopener"
                className="btn-outline"
                style={{ borderRadius: 999 }}
              >
                /registry.json
              </a>
            </div>
            <Link
              href="/mcp"
              className="btn-primary btn-kinetic"
              style={{ minHeight: 38 }}
            >
              <span>MCP setup guide</span>
              <span className="btn-icon-chip" aria-hidden="true">
                <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
