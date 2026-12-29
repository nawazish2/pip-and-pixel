"use client";

import { useAnnouncement } from "./useAnnouncement";
import { useEffect, useState } from "react";
import { Check, Copy } from "pip-and-pixel";

const INSTALL_MODES = [
  {
    id: "npm",
    label: "npm",
    cmd: "npm install pip-and-pixel",
  },
  {
    id: "shadcn",
    label: "shadcn",
    cmd: "npx shadcn@latest add https://pip-and-pixel.vercel.app/r/heart.json",
  },
  {
    id: "mcp",
    label: "MCP",
    cmd: "npx -y pip-and-pixel-mcp",
  },
] as const;

export function HeroInstallBar() {
  const { status, announce } = useAnnouncement();
  const [mode, setMode] = useState<(typeof INSTALL_MODES)[number]>(
    INSTALL_MODES[0],
  );
  const [feedback, setFeedback] = useState("");
  const copied = feedback === "Copied";
  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(""), 1800);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(mode.cmd);
      setFeedback("Copied");
      announce(mode.label + " command copied to clipboard.");
    } catch {
      setFeedback("Select text");
      announce(
        "Clipboard unavailable. Select the command to copy it manually.",
      );
    }
  }

  return (
    <div className="hero-capsule" aria-label="Quick install commands">
      <div
        className="hero-capsule-tabs"
        role="group"
        aria-label="Install method"
      >
        {INSTALL_MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={mode.id === m.id}
            onClick={() => {
              setMode(m);
              setFeedback("");
            }}
          >
            {m.label}
          </button>
        ))}
      </div>
      <div className="hero-capsule-cmd">
        <code key={mode.id} tabIndex={0} title={mode.cmd}>
          {mode.cmd}
        </code>
        <button
          type="button"
          className="hero-capsule-copy"
          data-copied={copied || undefined}
          onClick={copyCommand}
          aria-label={`Copy ${mode.label} command`}
        >
          {copied ? <Check size={14} animated /> : <Copy size={14} />}
          <span>{feedback || "Copy"}</span>
        </button>
        {status}
      </div>
    </div>
  );
}
