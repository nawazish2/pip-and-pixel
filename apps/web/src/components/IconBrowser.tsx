"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Check, Copy, Moon, PipProvider, Sun } from "pip-and-pixel";
import {
  categories,
  getIconComponent,
  toPascal,
  type RegistryIcon,
} from "@/lib/catalog";
import { CopyButton } from "./CopyButton";

const SITE = "https://pip-and-pixel.vercel.app";

const PRESETS = [
  { id: "default", label: "Default", size: 24, stroke: 1.75 },
  { id: "crisp", label: "Crisp", size: 18, stroke: 1.5 },
  { id: "soft", label: "Soft", size: 28, stroke: 1.75 },
  { id: "bold", label: "Bold", size: 24, stroke: 2.25 },
] as const;

export function IconBrowser({ icons }: { icons: RegistryIcon[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [darkPreview, setDarkPreview] = useState(false);
  const [preset, setPreset] = useState<(typeof PRESETS)[number]>(PRESETS[0]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === "Escape" && document.activeElement === inputRef.current) {
        if (query) setQuery("");
        else inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [query]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return icons.filter((icon) => {
      if (category !== "All" && icon.category !== category) return false;
      if (!q) return true;
      return (
        icon.name.toLowerCase().includes(q) ||
        icon.id.includes(q) ||
        icon.category.toLowerCase().includes(q) ||
        icon.keywords.some((k) => k.includes(q))
      );
    });
  }, [icons, query, category]);

  const quickCopy = async (key: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(key);
    setTimeout(() => setCopiedId((curr) => (curr === key ? null : curr)), 1300);
  };

  const providerSnippet = `<PipProvider size={${preset.size}} strokeWidth={${preset.stroke}}>{children}</PipProvider>`;

  return (
    <div>
      {/* Search + Dark preview + Presets */}
      <div className="browser-toolbar">
        <div className="search-wrap">
          <input
            ref={inputRef}
            type="search"
            className="search-input"
            placeholder={`Search ${icons.length} icons by name, category, or keyword...`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <kbd className="search-kbd" aria-hidden="true">
            /
          </kbd>
        </div>

        <div className="toolbar-right">
          <div className="segmented" role="group" aria-label="Match my app presets">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={preset.id === p.id}
                onClick={() => setPreset(p)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <CopyButton value={providerSnippet} label="Copy PipProvider" />

          <button
            type="button"
            className="btn-outline"
            aria-pressed={darkPreview}
            onClick={() => setDarkPreview((v) => !v)}
            style={{ minHeight: 34, padding: "0 12px", fontSize: "0.8rem" }}
          >
            {darkPreview ? <Sun size={15} /> : <Moon size={15} />}
            {darkPreview ? "Light" : "Dark"}
          </button>
        </div>
      </div>

      {/* Category filters */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 6,
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 20,
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={category === cat ? "btn-primary" : "btn-outline"}
              style={{ minHeight: 30, padding: "0 11px", fontSize: "0.78rem" }}
            >
              {cat}
            </button>
          ))}
        </div>
        <span
          style={{
            fontFamily: "var(--mono)",
            fontSize: "0.75rem",
            color: "var(--muted)",
          }}
        >
          {filtered.length} / {icons.length} · {preset.size}px · {preset.stroke} stroke
        </span>
      </div>

      {/* Icon Grid */}
      <PipProvider
        size={preset.size}
        strokeWidth={preset.stroke}
        color={darkPreview ? "#f8fafc" : "#0f172a"}
      >
        <div className={"icon-grid" + (darkPreview ? " is-dark-grid" : "")}>
          {filtered.map((icon) => {
            const Icon = getIconComponent(icon.name);
            const comp = toPascal(icon.name);
            const jsxText = `<${comp} size={${preset.size}} strokeWidth={${preset.stroke}}${icon.motion ? " animated" : ""} />`;
            const cliText = `npx shadcn@latest add ${SITE}/r/${icon.id}.json`;
            const jsxKey = `${icon.id}-jsx`;
            const cliKey = `${icon.id}-cli`;

            return (
              <div key={icon.id} className="icon-card-wrap">
                <Link href={`/icons/${icon.id}`} className="icon-card">
                  {icon.motion && <span className="motion-dot">motion</span>}
                  <div style={{ height: 34, display: "grid", placeItems: "center" }}>
                    <Icon animated={Boolean(icon.motion)} trigger="hover" />
                  </div>
                  <span>{icon.name}</span>
                </Link>
                <div className="quick-copy-bar">
                  <button
                    type="button"
                    title="Copy React JSX"
                    onClick={() => quickCopy(jsxKey, jsxText)}
                  >
                    {copiedId === jsxKey ? <Check size={12} /> : <Copy size={12} />}
                    JSX
                  </button>
                  <button
                    type="button"
                    title="Copy shadcn CLI"
                    onClick={() => quickCopy(cliKey, cliText)}
                  >
                    {copiedId === cliKey ? <Check size={12} /> : <Copy size={12} />}
                    CLI
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        {filtered.length === 0 && (
          <div
            className="card-panel"
            style={{
              textAlign: "center",
              padding: "44px 24px",
              display: "grid",
              gap: 12,
              justifyItems: "center",
            }}
          >
            <h3>No icons match &ldquo;{query}&rdquo;</h3>
            <p style={{ maxWidth: "42ch" }}>
              Missing an icon you need for your project? Open a one-click
              request and we will prioritize it in the next release.
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
              <a
                className="btn-primary"
                target="_blank"
                rel="noopener"
                href={`https://github.com/nawazish2/pip-and-pixel/issues/new?template=icon-request.md&title=${encodeURIComponent("[Icon] " + query.trim())}`}
              >
                Request &ldquo;{query.trim()}&rdquo; on GitHub ↗
              </a>
              <button
                type="button"
                className="btn-outline"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
              >
                Clear search
              </button>
            </div>
          </div>
        )}
      </PipProvider>
    </div>
  );
}
