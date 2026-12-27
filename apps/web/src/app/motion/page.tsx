"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, Moon, Sun } from "pip-and-pixel";
import { registry, getIconComponent, toPascal } from "@/lib/catalog";
import { ChapterBanner } from "@/components/ChapterBanner";

const TINTS = ["#dcecff", "#ffe3e1", "#ffedb8", "#e7e1ff", "#ddf2dd", "#ffe6cf"];

export default function MotionPage() {
  const animated = registry.icons.filter((i) => i.motion);
  const [playAll, setPlayAll] = useState(0);
  const [runs, setRuns] = useState<Record<string, number>>({});
  const [hoverMode, setHoverMode] = useState(false);
  const [darkPreview, setDarkPreview] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyJsx = async (id: string, name: string) => {
    const comp = toPascal(name);
    const snippet = hoverMode
      ? `<${comp} animated trigger="hover" />`
      : `<${comp} animated />`;
    await navigator.clipboard.writeText(snippet);
    setCopiedId(id);
    setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1300);
  };

  return (
    <main>
      <ChapterBanner page="motion" />
      <section className="page-section">
        <div className="shell">
          <div className="section-row">
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <button
                type="button"
                className="btn-primary"
                onClick={() => setPlayAll((n) => n + 1)}
              >
                ↻ Play all {animated.length}
              </button>
              <button
                type="button"
                className="btn-outline"
                aria-pressed={hoverMode}
                onClick={() => setHoverMode((v) => !v)}
              >
                Trigger: {hoverMode ? "hover" : "mount"}
              </button>
              <button
                type="button"
                className="btn-outline"
                aria-pressed={darkPreview}
                onClick={() => setDarkPreview((v) => !v)}
              >
                {darkPreview ? <Sun size={15} /> : <Moon size={15} />}
                {darkPreview ? "Light" : "Dark"}
              </button>
            </div>
            <span style={{ fontFamily: "var(--mono)", fontSize: "0.75rem", color: "var(--muted)" }}>
              {'<Heart animated trigger="hover" />'}
            </span>
          </div>

          <div className="motion-grid">
            {animated.map((icon, idx) => {
              const Icon = getIconComponent(icon.name);
              const runKey = `${playAll}-${runs[icon.id] ?? 0}-${hoverMode}`;
              return (
                <div key={icon.id} className="motion-tile-card">
                  <div
                    className="motion-tile-stage"
                    style={{
                      backgroundColor: darkPreview
                        ? "#0f172a"
                        : TINTS[idx % TINTS.length],
                      color: darkPreview ? "#f8fafc" : "var(--ink)",
                    }}
                  >
                    <Icon
                      key={runKey}
                      size={40}
                      color={darkPreview ? "#f8fafc" : "#0f172a"}
                      animated
                      trigger={hoverMode ? "hover" : "mount"}
                    />
                    <button
                      type="button"
                      className="replay-btn"
                      style={{ position: "absolute", right: 8, bottom: 8 }}
                      aria-label={`Replay ${icon.name}`}
                      onClick={() =>
                        setRuns((prev) => ({
                          ...prev,
                          [icon.id]: (prev[icon.id] ?? 0) + 1,
                        }))
                      }
                    >
                      ↻
                    </button>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "10px 6px 2px",
                      gap: 8,
                    }}
                  >
                    <strong style={{ fontSize: "0.875rem" }}>{icon.name}</strong>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <button
                        type="button"
                        aria-label={`Copy ${icon.name} JSX`}
                        onClick={() => copyJsx(icon.id, icon.name)}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                          fontSize: "0.75rem",
                          color: copiedId === icon.id ? "var(--blue)" : "var(--muted)",
                          fontWeight: 500,
                          background: "none",
                          border: "none",
                          padding: 0,
                          cursor: "pointer",
                        }}
                      >
                        {copiedId === icon.id ? <Check size={12} /> : <Copy size={12} />}
                        {copiedId === icon.id ? "Copied" : "JSX"}
                      </button>
                      <Link
                        href={`/icons/${icon.id}`}
                        style={{ fontSize: "0.75rem", color: "var(--blue)", fontWeight: 500 }}
                      >
                        Inspect →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
