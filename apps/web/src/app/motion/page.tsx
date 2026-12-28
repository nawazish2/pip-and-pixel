"use client";
import { CanvasToggle } from "@/components/CanvasToggle";
import { usePreviewTheme } from "@/lib/preview";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, Search } from "pip-and-pixel";
import {
  registry,
  getIconComponent,
  matchesIcon,
  toPascal,
  releaseCategories,
} from "@/lib/catalog";
import { ChapterBanner } from "@/components/ChapterBanner";

const NIGHT = [
  "#1c2c46",
  "#372632",
  "#362e22",
  "#2a2641",
  "#183430",
  "#382821",
];
const TINTS = [
  "#dcecff",
  "#ffe3e1",
  "#ffedb8",
  "#e7e1ff",
  "#ddf2dd",
  "#ffe6cf",
];

const featured = ["bot", "tiny-rocket", "happy-folder", "sleepy-cloud"];
const rank = (id: string) =>
  featured.includes(id) ? featured.indexOf(id) : featured.length;
const motions = registry.icons
  .filter((i) => i.motion)
  .sort((a, b) => rank(a.id) - rank(b.id));
const latest = motions.filter(
  (i) => featured.includes(i.id) || releaseCategories.includes(i.category),
);

export default function MotionPage() {
  const [query, setQuery] = useState("");
  const [newOnly, setNewOnly] = useState(false);
  const animated = (newOnly ? latest : motions).filter((icon) =>
    matchesIcon(icon, query),
  );
  const [playAll, setPlayAll] = useState(0);
  const [runs, setRuns] = useState<Record<string, number>>({});
  const [hoverMode, setHoverMode] = useState(false);
  const [darkPreview, setDarkPreview, pending] = usePreviewTheme();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const replay = (id: string) =>
    setRuns((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));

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
          <div className="gallery-controls">
            <div className="search-wrap">
              <Search size={17} aria-hidden="true" />
              <input
                className="search-input"
                type="search"
                aria-label="Search animations"
                placeholder="Search animations…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <div className="gallery-actions">
              <button
                type="button"
                className="btn-primary"
                disabled={!animated.length}
                onClick={() => setPlayAll((n) => n + 1)}
              >
                ↻ Play {animated.length}
              </button>
              <button
                type="button"
                className="btn-outline"
                aria-pressed={newOnly}
                onClick={() => setNewOnly((v) => !v)}
              >
                {newOnly ? "Show all" : `New (${latest.length})`}
              </button>
              <button
                type="button"
                className="btn-outline"
                aria-pressed={hoverMode}
                onClick={() => {
                  setPlayAll(0);
                  setRuns({});
                  setHoverMode((v) => !v);
                }}
              >
                {hoverMode ? "On hover" : "On load"}
              </button>
              <CanvasToggle
                dark={darkPreview}
                toggle={() => setDarkPreview((v) => !v)}
              />
            </div>
          </div>
          {!animated.length && (
            <div className="empty-shelf">
              <p role="status">No matching animations.</p>
              <button
                type="button"
                className="btn-outline"
                onClick={() => {
                  setNewOnly(false);
                  setQuery("");
                }}
              >
                Show all animations
              </button>
            </div>
          )}
          <div className="motion-grid">
            {animated.map((icon) => {
              const Icon = getIconComponent(icon.name);
              const runKey = `${playAll}-${runs[icon.id] ?? 0}-${hoverMode}`;
              return (
                <div key={icon.id} className="motion-tile-card">
                  <button
                    type="button"
                    data-preview-pending={pending || undefined}
                    className="motion-tile-stage"
                    data-night={darkPreview}
                    aria-label={`Replay ${icon.name}`}
                    title={icon.motion?.description}
                    onPointerEnter={(event) => {
                      if (hoverMode && event.pointerType === "mouse")
                        replay(icon.id);
                    }}
                    onClick={() => replay(icon.id)}
                    style={{
                      backgroundColor: (darkPreview ? NIGHT : TINTS)[
                        motions.indexOf(icon) % TINTS.length
                      ],
                      color: darkPreview ? "#f8fafc" : "var(--ink)",
                    }}
                  >
                    <Icon
                      key={runKey}
                      size={featured.includes(icon.id) ? 52 : 40}
                      color={darkPreview ? "#f8fafc" : "#0f172a"}
                      animated={!hoverMode || playAll > 0 || !!runs[icon.id]}
                      trigger="mount"
                    />
                    <span
                      className="replay-btn"
                      aria-hidden="true"
                      style={{ position: "absolute", right: 8, bottom: 8 }}
                    >
                      ↻
                    </span>
                  </button>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "10px 6px 2px",
                      gap: 8,
                    }}
                  >
                    <strong style={{ fontSize: "0.875rem" }}>
                      {icon.name}
                    </strong>
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 10 }}
                    >
                      <button
                        type="button"
                        aria-label={`Copy ${icon.name} JSX`}
                        onClick={() => copyJsx(icon.id, icon.name)}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                          fontSize: "0.75rem",
                          color:
                            copiedId === icon.id
                              ? "var(--blue)"
                              : "var(--muted)",
                          fontWeight: 500,
                          background: "none",
                          border: "none",
                          padding: 0,
                          cursor: "pointer",
                        }}
                      >
                        {copiedId === icon.id ? (
                          <Check size={12} />
                        ) : (
                          <Copy size={12} />
                        )}
                        {copiedId === icon.id ? "Copied" : "JSX"}
                      </button>
                      <Link
                        href={`/icons/${icon.id}`}
                        style={{
                          fontSize: "0.75rem",
                          color: "var(--blue)",
                          fontWeight: 500,
                        }}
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
