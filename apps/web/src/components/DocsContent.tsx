"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Coffee,
  CopyStateIcon,
  DownloadStateIcon,
  Heart,
  PipProvider,
  Sparkle,
} from "pip-and-pixel";
import { getIconComponent, registry, iconCount, motionCount } from "@/lib/catalog";
import { CopyButton } from "./CopyButton";

const SITE = "https://pip-and-pixel.vercel.app";

const PM_COMMANDS = {
  npm: "npm install pip-and-pixel",
  pnpm: "pnpm add pip-and-pixel",
  bun: "bun add pip-and-pixel",
} as const;

const STATEFUL_LIST = [
  "CopyStateIcon",
  "DownloadStateIcon",
  "LockStateIcon",
  "EyeStateIcon",
  "PlayStateIcon",
  "ThemeStateIcon",
  "LikeStateIcon",
  "BookmarkStateIcon",
  "VolumeStateIcon",
  "MenuStateIcon",
  "ChevronStateIcon",
  "BellStateIcon",
  "ExpandStateIcon",
  "StarStateIcon",
  "SortStateIcon",
  "SyncStateIcon",
];

const PROPS_ROWS = [
  ["size", "number | string", "24", "Width and height of the SVG"],
  [
    "strokeWidth",
    "number | string",
    "1.75",
    "Stroke weight on the 24×24 viewBox",
  ],
  [
    "color",
    "string",
    "currentColor",
    "Stroke color (inherits CSS color by default)",
  ],
  [
    "animated",
    "boolean",
    "false",
    "Enables pure-CSS @keyframes on supported icons",
  ],
  [
    "trigger",
    '"mount" | "hover" | "always"',
    '"mount"',
    "Controls when animated icons play",
  ],
  [
    "aria-label",
    "string",
    "undefined",
    'Adds role="img"; omitted sets aria-hidden="true"',
  ],
];

const providerSnippet = `import { PipProvider, Heart, Coffee } from "pip-and-pixel";

export function Toolbar() {
  return (
    <PipProvider size={20} strokeWidth={1.75}>
      <Heart animated trigger="hover" />
      <Coffee size={24} />
    </PipProvider>
  );
}`;

const statefulSnippet = `import { CopyStateIcon, DownloadStateIcon } from "pip-and-pixel";

<CopyStateIcon state={copied ? "done" : "idle"} />
<DownloadStateIcon state={status} /> // "idle" | "loading" | "done"`;

export function DocsContent() {
  const [pm, setPm] = useState<keyof typeof PM_COMMANDS>("npm");
  const [selectedId, setSelectedId] = useState("heart");
  const [copiedDemo, setCopiedDemo] = useState<"idle" | "done">("idle");
  const [dlDemo, setDlDemo] = useState<"idle" | "loading" | "done">("idle");

  const chosen =
    registry.icons.find((i) => i.id === selectedId) ?? registry.icons[0];
  const ChosenIcon = getIconComponent(chosen.name);
  const shadcnCmd = `npx shadcn@latest add ${SITE}/r/${chosen.id}.json`;

  return (
    <div className="docs-layout">
      <aside className="docs-toc" aria-label="On this page">
        <strong>On this page</strong>
        <a href="#quick-start">Quick start</a>
        <a href="#provider">PipProvider</a>
        <a href="#stateful">Stateful icons</a>
        <a href="#shadcn">shadcn CLI</a>
        <a href="#props">Props API</a>
        <a href="#principles">Accessibility</a>
      </aside>

      <div className="docs-main">
        {/* 1. Quick start */}
        <section id="quick-start" className="docs-block">
          <div className="docs-step-head">
            <span className="step-num">01</span>
            <div>
              <h2>Install the package</h2>
              <p>
                Tree-shakeable ESM + TypeScript types with zero runtime
                dependencies. With tree shaking enabled, you can import three
                icons without bundling all {registry.icons.length}.
              </p>
            </div>
          </div>

          <div className="code-box">
            <div className="code-head">
              <div
                className="segmented"
                role="group"
                aria-label="Package manager"
              >
                {(Object.keys(PM_COMMANDS) as (keyof typeof PM_COMMANDS)[]).map(
                  (key) => (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={pm === key}
                      onClick={() => setPm(key)}
                    >
                      {key}
                    </button>
                  ),
                )}
              </div>
              <CopyButton value={PM_COMMANDS[pm]} label="Copy" />
            </div>
            <pre>
              <code>{PM_COMMANDS[pm]}</code>
            </pre>
          </div>
        </section>

        {/* 2. PipProvider */}
        <section id="provider" className="docs-block">
          <div className="docs-step-head">
            <span className="step-num">02</span>
            <div>
              <h2>Configure defaults with PipProvider</h2>
              <p>
                Wrap your app or toolbar once to keep size, stroke weight, and
                motion triggers consistent across every icon.
              </p>
            </div>
          </div>

          <div className="docs-split">
            <div className="docs-preview-card">
              <span className="docs-preview-label">
                Live preview (hover Heart)
              </span>
              <div className="docs-preview-stage">
                <PipProvider size={22} strokeWidth={1.75}>
                  <span className="docs-icon-chip">
                    <Heart animated trigger="hover" />
                  </span>
                  <span className="docs-icon-chip">
                    <Coffee size={24} />
                  </span>
                  <span className="docs-icon-chip">
                    <Sparkle animated trigger="hover" />
                  </span>
                </PipProvider>
              </div>
              <span className="docs-preview-meta">
                <code>size=20</code> · <code>strokeWidth=1.75</code>
              </span>
            </div>

            <div className="code-box">
              <div className="code-head">
                <span>Toolbar.tsx</span>
                <CopyButton value={providerSnippet} label="Copy JSX" />
              </div>
              <pre>
                <code>{providerSnippet}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* 3. Stateful Icons */}
        <section id="stateful" className="docs-block">
          <div className="docs-step-head">
            <span className="step-num">03</span>
            <div>
              <h2>Stateful UI verb icons</h2>
              <p>
                Skip manual icon ternaries. Pass your real UI state and let pure
                CSS handle the transition.
              </p>
            </div>
          </div>

          <div className="docs-split">
            <div className="docs-preview-card">
              <span className="docs-preview-label">Click to cycle states</span>
              <div className="docs-preview-stage" style={{ gap: 10 }}>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() =>
                    setCopiedDemo((s) => (s === "idle" ? "done" : "idle"))
                  }
                >
                  <CopyStateIcon size={18} state={copiedDemo} />
                  {copiedDemo === "done" ? "Copied" : "Copy"}
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() =>
                    setDlDemo((s) =>
                      s === "idle"
                        ? "loading"
                        : s === "loading"
                          ? "done"
                          : "idle",
                    )
                  }
                >
                  <DownloadStateIcon size={18} state={dlDemo} />
                  {dlDemo}
                </button>
              </div>
              <span className="docs-preview-meta">
                16 stateful icons included
              </span>
            </div>

            <div className="code-box">
              <div className="code-head">
                <span>Stateful usage</span>
                <CopyButton value={statefulSnippet} label="Copy JSX" />
              </div>
              <pre>
                <code>{statefulSnippet}</code>
              </pre>
            </div>
          </div>

          <div className="stateful-chips">
            {STATEFUL_LIST.map((name) => (
              <code key={name}>{name}</code>
            ))}
          </div>
        </section>

        {/* 4. shadcn CLI */}
        <section id="shadcn" className="docs-block">
          <div className="docs-step-head">
            <span className="step-num">04</span>
            <div>
              <h2>Add individual components via shadcn CLI</h2>
              <p>
                Prefer owning the TSX files in your repo? Pick any of the{" "}
                {registry.icons.length} icons to copy its standalone
                zero-dependency registry command.
              </p>
            </div>
          </div>

          <div className="docs-shadcn-bar">
            <label className="docs-picker">
              <span>Icon</span>
              <select
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
              >
                {registry.icons.map((icon) => (
                  <option key={icon.id} value={icon.id}>
                    {icon.name} ({icon.category})
                  </option>
                ))}
              </select>
            </label>
            <div className="docs-picker-preview">
              <ChosenIcon size={24} animated={Boolean(chosen.motion)} />
              <span>{chosen.name}</span>
              <Link
                href={`/icons/${chosen.id}`}
                className="btn-outline"
                style={{
                  minHeight: 30,
                  padding: "0 10px",
                  fontSize: "0.78rem",
                }}
              >
                Inspect →
              </Link>
            </div>
          </div>

          <div className="code-box">
            <div className="code-head">
              <span>Terminal · shadcn registry</span>
              <CopyButton value={shadcnCmd} label="Copy CLI" />
            </div>
            <pre>
              <code>{shadcnCmd}</code>
            </pre>
          </div>
        </section>

        {/* 5. Props API */}
        <section id="props" className="docs-block">
          <div className="docs-step-head">
            <span className="step-num">05</span>
            <div>
              <h2>Props API</h2>
              <p>
                Every icon forwards refs and accepts all standard{" "}
                <code>SVGSVGElement</code> attributes.
              </p>
            </div>
          </div>

          <div className="props-table-wrap" role="region" aria-label="Icon props" tabIndex={0}>
            <table className="props-table">
              <thead>
                <tr>
                  <th>Prop</th>
                  <th>Type</th>
                  <th>Default</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {PROPS_ROWS.map(([prop, type, def, desc]) => (
                  <tr key={prop}>
                    <td>
                      <code>{prop}</code>
                    </td>
                    <td>
                      <code className="type-code">{type}</code>
                    </td>
                    <td>
                      <code>{def}</code>
                    </td>
                    <td>{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 6. Accessibility & principles */}
        <section id="principles" className="docs-block">
          <div className="three-col">
            <div className="card-panel">
              <h3>Accessible by default</h3>
              <p style={{ marginTop: 6, fontSize: "0.875rem" }}>
                Decorative icons set <code>aria-hidden=&quot;true&quot;</code>.
                Passing <code>aria-label</code> automatically switches to{" "}
                <code>role=&quot;img&quot;</code>.
              </p>
            </div>
            <div className="card-panel">
              <h3>Reduced motion safe</h3>
              <p style={{ marginTop: 6, fontSize: "0.875rem" }}>
                All {motionCount} animated icons wrap keyframes in{" "}
                <code>prefers-reduced-motion: no-preference</code> with zero JS.
              </p>
            </div>
            <div className="card-panel">
              <h3>Agent &amp; MCP ready</h3>
              <p style={{ marginTop: 6, fontSize: "0.875rem" }}>
                Query all {iconCount} icons from Cursor, Claude, or Antigravity via{" "}
                <Link
                  href="/mcp"
                  style={{ color: "var(--blue)", fontWeight: 500 }}
                >
                  pip-and-pixel-mcp →
                </Link>
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
