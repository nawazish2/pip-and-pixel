"use client";
import { usePreviewTheme, needsDarkCanvas } from "@/lib/preview";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  DownloadStateIcon,
  Search,
  Share,
  Copy,
  Download,
} from "pip-and-pixel";
import { getIconComponent, toPascal, type RegistryIcon } from "@/lib/catalog";
import { CopyButton } from "./CopyButton";

const SITE = "https://pip-and-pixel.vercel.app";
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
  initialSize = 24,
  initialStroke = 1.75,
  dark,
}: {
  icon: RegistryIcon;
  hideDetailLink?: boolean;
  initialSize?: number;
  initialStroke?: number;
  dark?: boolean;
}) {
  const [size, setSize] = useState(initialSize);
  const [stroke, setStroke] = useState(initialStroke);
  const [theme, , pending] = usePreviewTheme();
  const [customInk, setColor] = useState<string>();
  const [linkedNight, setNight] = useState<boolean>();
  const preferred = linkedNight ?? dark ?? theme;
  const color = customInk ?? (preferred ? "#f8fafc" : "#0f172a");
  const night = customInk ? needsDarkCanvas(customInk) : preferred;
  const [motionEnabled, setAnimated] = useState(true);
  const animated = motionEnabled && Boolean(icon.motion);
  const [run, setRun] = useState(0);
  const [codeTab, setCodeTab] = useState<"react" | "shadcn">("react");

  const [view, setView] = useState(icon.id === "download" ? "Button" : "Icon");
  const [phase, setPhase] = useState<"idle" | "loading" | "done">("idle");
  const source = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!hideDetailLink) return;
    const params = new URLSearchParams(location.search);
    const width = Number(params.get("size")),
      weight = Number(params.get("stroke")),
      ink = params.get("ink");
    if (width >= 16 && width <= 48 && width % 2 === 0) setSize(width);
    if (weight >= 1 && weight <= 2.5 && Number.isInteger(weight * 4))
      setStroke(weight);
    if (ink && /^[a-f0-9]{6}$/i.test(ink)) setColor("#" + ink);
    if (params.has("animated"))
      setAnimated(Boolean(icon.motion) && params.get("animated") === "1");
    if (params.has("night")) setNight(params.get("night") === "1");
  }, [hideDetailLink, icon]);
  const [svg, setSvg] = useState("");
  useEffect(() => {
    setSvg(source.current?.querySelector("svg")?.outerHTML ?? "");
  }, [size, stroke, color, animated, icon]);
  useEffect(() => {
    if (phase === "idle") return;
    const timer = window.setTimeout(
      () => setPhase(phase === "loading" ? "done" : "idle"),
      phase === "loading" ? 850 : 1400,
    );
    return () => clearTimeout(timer);
  }, [phase]);
  useEffect(() => setPhase("idle"), [icon.id]);
  const file = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  const Icon = getIconComponent(icon.name);
  const comp = toPascal(icon.name);
  const tint = night ? "var(--preview-night, #202b42)" : (TINTS[icon.id] ?? "#f3f6ff");
  const reactSnippet = `import { ${comp} } from "pip-and-pixel";\n\n<${comp} size={${size}} strokeWidth={${stroke}}${color !== "#0f172a" ? ` color="${color}"` : ""}${animated && icon.motion ? " animated" : ""} />`;
  const shadcnCmd = `npx shadcn@latest add ${SITE}/r/${icon.id}.json`;

  return (
    <div className="desk-panel">
      <div
        className="desk-stage"
        data-preview-pending={pending || undefined} data-night={night}
        style={{ backgroundColor: tint }}
      >
        <div className="desk-stage-top">
          {hideDetailLink ? <span /> : <h3 aria-live="polite">{icon.name}</h3>}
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
          <span ref={source} hidden>
            <Icon
              size={size}
              strokeWidth={stroke}
              color={color}
              animated={animated}
            />
          </span>
          <div className="scene" key={icon.id + view + "-" + run + "-" + animated}>
            {view === "Icon" ? (
              <Icon
                size={size * 3}
                color={color}
                strokeWidth={stroke}
                animated={animated}
              />
            ) : (
              <div className="context-preview" data-preview-pending={pending || undefined} data-night={night}>
                {view === "Toolbar" && (
                  <>
                    <Search size={20} />
                    <Copy size={20} />
                  </>
                )}
                <a
                  href={file}
                  download={icon.id + ".svg"}
                  title="Download SVG"
                  aria-label={"Download " + icon.name + " SVG"}
                  onClick={(e) => {
                    if (phase !== "idle") e.preventDefault();
                    else setPhase("loading");
                  }}
                >
                  {icon.id === "download" && animated ? (
                    <DownloadStateIcon
                      size={size}
                      strokeWidth={stroke}
                      color={color}
                      state={phase}
                    />
                  ) : (
                    <Icon
                      size={size}
                      color={color}
                      strokeWidth={stroke}
                      animated={animated}
                    />
                  )}
                  {view === "Button" && (
                    <span aria-live="polite">
                      {phase === "done"
                        ? "Download started"
                        : phase === "loading"
                          ? "Saving…"
                          : "Download SVG"}
                    </span>
                  )}
                </a>
                {view === "Toolbar" && <Share size={20} />}
              </div>
            )}
          </div>
          <div className="segmented" aria-label="Preview context" role="group">
            {["Icon", "Button", "Toolbar"].map((v) => (
              <button
                key={v}
                aria-pressed={view === v}
                onClick={() => setView(v)}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
        <div className="desk-stage-bottom">
          <span className="scale-pill">
            <Icon size={size} strokeWidth={stroke} color={color} />
            <span>
              {size}px {view === "Icon" ? "· 3× preview" : ""}
            </span>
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
              {(preferred
                ? ["#f8fafc", "#91b4ff", "#ff988b", "#85dcaf", "#c4a8ff"]
                : ["#0f172a", "#2553d4", "#dc2626", "#15803d", "#7c3aed"]).map(
                (c) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={`Color ${c}`}
                    aria-pressed={color === c}
                    className="swatch-dot"
                    onClick={() => setColor(c === (preferred ? "#f8fafc" : "#0f172a") ? undefined : c)}
                    style={{ background: c }}
                  />
                ),
              )}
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

        <div className="export-row">
          <Link
            href={`/studio?icon=${icon.id}&size=${size}&stroke=${stroke}&ink=${color.slice(1)}&animated=${Number(animated)}`}
            className="btn-primary"
          >
            Open Studio
          </Link>
          <CopyButton value={svg} label="Copy SVG" />
          <a
            href={file}
            download={icon.id + ".svg"}
            className="btn-outline"
            onClick={() => setPhase("loading")}
          >
            <Download size={16} />
            Save SVG
          </a>
          {!hideDetailLink && (
            <Link
              href={`/icons/${icon.id}?size=${size}&stroke=${stroke}&ink=${color.slice(1)}&animated=${Number(animated)}&night=${Number(night)}`}
              className="btn-outline"
            >
              Details →
            </Link>
          )}
          <a
            href={`/r/${icon.id}.json`}
            className="btn-outline"
            target="_blank"
            rel="noopener"
          >
            Registry ↗
          </a>
        </div>
      </div>
    </div>
  );
}
