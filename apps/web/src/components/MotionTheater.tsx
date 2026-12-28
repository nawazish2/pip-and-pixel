"use client";
import { CanvasToggle } from "@/components/CanvasToggle";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Refresh } from "pip-and-pixel";
import { registry, getIconComponent, toPascal } from "@/lib/catalog";
import { usePreviewTheme } from "@/lib/preview";
import { CopyButton } from "./CopyButton";

const SHOWCASE_IDS = [
  "bot",
  "tiny-rocket",
  "happy-folder",
  "sleepy-cloud",
  "equalizer",
  "little-whale",
  "coffee",
  "sunrise",
  "sparkle",
  "heart",
  "stamp",
  "piggy-bank",
] as const;

const DAY_TINTS = [
  "#dcecff",
  "#ffe3e1",
  "#ffedb8",
  "#e7e1ff",
  "#ddf2dd",
  "#ffe6cf",
];
const NIGHT_TINTS = [
  "#1c2c46",
  "#372632",
  "#362e22",
  "#2a2641",
  "#183430",
  "#382821",
];

const showcaseIcons = SHOWCASE_IDS.map((id) =>
  registry.icons.find((i) => i.id === id && i.motion)!,
).filter(Boolean);

export function MotionTheater() {
  const [darkCanvas, setDarkCanvas, pending] = usePreviewTheme();
  const [selected, setSelected] = useState(showcaseIcons[0]);
  const [runs, setRuns] = useState<Record<string, number>>({});
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => timers.current.forEach((t) => clearTimeout(t));
  }, []);

  function triggerOne(id: string) {
    setRuns((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }

  function triggerWave() {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = showcaseIcons.map((icon, idx) =>
      window.setTimeout(() => triggerOne(icon.id), idx * 55),
    );
  }

  const comp = toPascal(selected.name);
  const jsxCode = `import { ${comp} } from "pip-and-pixel";\n\n<${comp} size={24} animated trigger="hover" />`;

  return (
    <div className="bezel-tray">
      <div className="motion-bento">
        <div className="bezel-core motion-wall-core">
          <div className="motion-wall-toolbar">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                flexWrap: "wrap",
              }}
            >
              <button
                type="button"
                className="btn-primary"
                style={{
                  minHeight: 34,
                  padding: "0 13px",
                  fontSize: "0.8rem",
                  borderRadius: 999,
                }}
                onClick={triggerWave}
              >
                <Refresh size={14} />
                Play sequence
              </button>
              <CanvasToggle
                dark={darkCanvas}
                toggle={() => setDarkCanvas((v) => !v)}
              />
            </div>
            <small style={{ color: "var(--muted)", fontSize: "0.78rem" }}>
              Select an icon to replay it.
            </small>
          </div>

          <div className="motion-wall-grid">
            {showcaseIcons.map((icon, idx) => {
              const Icon = getIconComponent(icon.name);
              const bg = (darkCanvas ? NIGHT_TINTS : DAY_TINTS)[
                idx % DAY_TINTS.length
              ];
              const fg = darkCanvas ? "#f8fafc" : "#17263e";
              const active = selected.id === icon.id;
              return (
                <button
                  key={icon.id}
                  type="button"
                  data-preview-pending={pending || undefined}
                  data-active={active || undefined}
                  aria-pressed={active}
                  className="motion-wall-tile"
                  style={{ backgroundColor: bg, color: fg }}
                  onClick={() => {
                    setSelected(icon);
                    triggerOne(icon.id);
                  }}
                >
                  <Icon
                    key={`${icon.id}-${runs[icon.id] ?? 0}`}
                    size={34}
                    color={fg}
                    animated
                    trigger="mount"
                  />
                  <span>{icon.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bezel-core motion-xray-core">
          <div style={{ display: "grid", gap: 10 }}>
            <div className="xray-badges">
              <span className="xray-badge">CSS animation</span>
              <span className="xray-badge">Supports reduced motion</span>
            </div>
            <h3 aria-live="polite">{selected.name}</h3>
            <p style={{ fontSize: "0.875rem", lineHeight: 1.55 }}>
              {selected.motion?.description}
            </p>
          </div>

          <div className="code-box">
            <div className="code-head">
              <span>{comp}.tsx</span>
              <CopyButton value={jsxCode} label="Copy JSX" />
            </div>
            <pre>
              <code>{jsxCode}</code>
            </pre>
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
            <Link
              href={`/icons/${selected.id}`}
              className="btn-outline"
              style={{ borderRadius: 999 }}
            >
              Open {selected.name}
            </Link>
            <Link
              href={`/studio?icon=${selected.id}&animated=1`}
              className="btn-primary btn-kinetic"
              style={{ minHeight: 38 }}
            >
              <span>Edit in Studio</span>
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
