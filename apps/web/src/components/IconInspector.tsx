"use client";

import { useState } from "react";
import Link from "next/link";
import { PipProvider } from "pip-and-pixel";
import { getIconComponent, toPascal, type RegistryIcon } from "@/lib/catalog";
import { CopyButton } from "./CopyButton";

const SITE = "https://forma-little-icons.knawazish153.chatgpt.site";
const TINTS: Record<string, string> = {
  heart: "#ffe3e1",
  home: "#dcecff",
  coffee: "#ffe6cf",
  camera: "#dcecff",
  bookmark: "#ffedb8",
  plant: "#ddf2dd",
  notification: "#e7e1ff",
  moon: "#e7e1ff",
  folder: "#ffedb8",
  search: "#ddf2dd",
};

export function IconInspector({
  icon,
  hideDetailLink = false,
}: {
  icon: RegistryIcon;
  hideDetailLink?: boolean;
}) {
  const [size, setSize] = useState(24);
  const [stroke, setStroke] = useState(1.75);
  const [color, setColor] = useState("#0f172a");
  const [animated, setAnimated] = useState(Boolean(icon.motion));
  const [run, setRun] = useState(0);
  const [codeTab, setCodeTab] = useState<"react" | "shadcn">("react");

  const Icon = getIconComponent(icon.name);
  const comp = toPascal(icon.name);
  const tint = TINTS[icon.id] ?? "#f3f6ff";
  const reactSnippet = `import { ${comp} } from "pip-and-pixel";\n\n<${comp} size={${size}} strokeWidth={${stroke}}${color !== "#0f172a" ? ` color="${color}"` : ""}${animated && icon.motion ? " animated" : ""} />`;
  const shadcnCmd = `npx shadcn@latest add ${SITE}/r/${icon.id}.json`;

  return (
    <div className="desk-panel">
      <div className="desk-stage" style={{ backgroundColor: tint }}>
        <div className="desk-stage-top">
          <h3>{icon.name}</h3>
          {icon.motion && (
            <div className="segmented" role="group" aria-label="Icon style">
              <button
                type="button"
                aria-pressed={!animated}
                onClick={() => setAnimated(false)}
              >
                Static
              </button>
              <button
                type="button"
                aria-pressed={animated}
                onClick={() => {
                  setAnimated(true);
                  setRun((r) => r + 1);
                }}
              >
                Animated
              </button>
            </div>
          )}
        </div>

        <div className="desk-canvas">
          <PipProvider
            size={size * 3}
            strokeWidth={stroke}
            color={color}
            animated={animated}
          >
            <Icon key={`${icon.id}-${animated}-${run}`} />
          </PipProvider>
        </div>

        <div className="desk-stage-bottom">
          <span className="scale-pill">
            <Icon size={Math.min(size, 24)} strokeWidth={stroke} color={color} />
            <span>{size}px · 3× stage</span>
          </span>
          {icon.motion && animated && (
            <button
              type="button"
              className="replay-btn"
              onClick={() => setRun((r) => r + 1)}
            >
              ↻ Replay
            </button>
          )}
        </div>
      </div>

      <div className="desk-controls">
        <div className="controls-grid">
          <label className="control-row">
            <span>Size</span>
            <input
              type="range"
              className="pip-range"
              min={16}
              max={48}
              step={2}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
            />
            <output>{size}px</output>
          </label>
          <label className="control-row">
            <span>Stroke</span>
            <input
              type="range"
              className="pip-range"
              min={1}
              max={2.5}
              step={0.25}
              value={stroke}
              onChange={(e) => setStroke(Number(e.target.value))}
            />
            <output>{stroke}</output>
          </label>
          <div className="control-row">
            <span>Color</span>
            <div className="swatch-row">
              {["#0f172a", "#2553d4", "#dc2626", "#15803d", "#7c3aed"].map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Color ${c}`}
                  aria-pressed={color === c}
                  className="swatch-dot"
                  onClick={() => setColor(c)}
                  style={{ background: c }}
                />
              ))}
              <input
                type="color"
                aria-label="Custom color"
                className="swatch-picker"
                value={color}
                onChange={(e) => setColor(e.target.value)}
              />
            </div>
            <output>{color}</output>
          </div>
        </div>

        <div className="code-box">
          <div className="code-head">
            <div className="segmented" role="group" aria-label="Snippet format">
              <button
                type="button"
                aria-pressed={codeTab === "react"}
                onClick={() => setCodeTab("react")}
              >
                React
              </button>
              <button
                type="button"
                aria-pressed={codeTab === "shadcn"}
                onClick={() => setCodeTab("shadcn")}
              >
                shadcn CLI
              </button>
            </div>
            <CopyButton
              value={codeTab === "react" ? reactSnippet : shadcnCmd}
              label={codeTab === "react" ? "Copy JSX" : "Copy CLI"}
            />
          </div>
          <pre>
            <code>{codeTab === "react" ? reactSnippet : shadcnCmd}</code>
          </pre>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {!hideDetailLink && (
            <Link href={`/icons/${icon.id}`} className="btn-outline">
              Open /icons/{icon.id}
            </Link>
          )}
          <a
            href={`/r/${icon.id}.json`}
            className="btn-outline"
            target="_blank"
            rel="noopener"
          >
            /r/{icon.id}.json
          </a>
        </div>
      </div>
    </div>
  );
}
