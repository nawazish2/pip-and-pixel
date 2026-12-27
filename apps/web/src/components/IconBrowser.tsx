"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { IconInspector } from "./IconInspector";
import { Save, useCollection } from "./Collection";
import { Check, Copy, Moon, PipProvider, Sun } from "pip-and-pixel";
import {
  categories,
  matchesIcon,
  releaseCategories,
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

const shortcuts = ["All", "New", "Animated", "Saved", "Recent"];
const collections = categories.filter((category) => !shortcuts.includes(category));
const filters = [...shortcuts, ...collections];

export function IconBrowser({ icons }: { icons: RegistryIcon[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [darkPreview, setDarkPreview] = useState(false);
  const [preset, setPreset] = useState<(typeof PRESETS)[number]>(PRESETS[0]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { shelf, record } = useCollection();
  const [selected, select] = useState<RegistryIcon | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const data = JSON.parse(sessionStorage.getItem("pip-browser") || "{}");
      if (typeof data.query === "string") setQuery(data.query);
      if (filters.includes(data.category))
        setCategory(data.category);
      setPreset(PRESETS.find((p) => p.id === data.preset) || PRESETS[0]);
      setDarkPreview(
        data.dark ?? document.documentElement.hasAttribute("data-dark"),
      );
    } catch {}
    const params = new URLSearchParams(window.location.search);
    const filter = params.get("category");
    if (filter && filters.includes(filter)) {
      setCategory(filter);
      setQuery("");
    }
    const paramIcon = params.get("icon");
    if (paramIcon) {
      const match = icons.find((i) => i.id === paramIcon);
      if (match) select(match);
    }
    setReady(true);
    const sync = () =>
      setDarkPreview(document.documentElement.hasAttribute("data-dark"));
    window.addEventListener("pip-mode-change", sync);
    return () => window.removeEventListener("pip-mode-change", sync);
  }, [icons]);
  useEffect(() => {
    if (ready)
      try {
        sessionStorage.setItem(
          "pip-browser",
          JSON.stringify({
            query,
            category,
            preset: preset.id,
            dark: darkPreview,
          }),
        );
      } catch {}
  }, [ready, query, category, preset, darkPreview]);
  useEffect(() => {
    if (selected) dialog.current?.showModal();
    if (!ready) return;
    const url = new URL(window.location.href);
    if (category === "All") url.searchParams.delete("category");
    else url.searchParams.set("category", category);
    if (selected) url.searchParams.set("icon", selected.id);
    else url.searchParams.delete("icon");
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  }, [selected, ready, category]);
  const [hover, setHover] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (dialog.current?.open) return;
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (
        e.key === "Escape" &&
        document.activeElement === inputRef.current
      ) {
        if (query) setQuery("");
        else inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [query]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const collection =
      category === "Saved"
        ? shelf.saved
        : category === "Recent"
          ? shelf.recent
          : null;
    const pool = collection
      ? collection
          .map((id) => icons.find((icon) => icon.id === id))
          .filter((i): i is RegistryIcon => !!i)
      : icons;
    return pool.filter((icon) => {
      if (category === "Animated") {
        if (!icon.motion) return false;
      } else if (category === "New") {
        if (!releaseCategories.includes(icon.category)) return false;
      } else if (!collection && category !== "All" && icon.category !== category) {
        return false;
      }
      return matchesIcon(icon, q);
    });
  }, [icons, query, category, shelf]);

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
            aria-label="Search icons"
            placeholder="Search icons…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <kbd className="search-kbd" aria-hidden="true">
            /
          </kbd>
        </div>

        <div className="toolbar-right">
          <div
            className="segmented"
            role="group"
            aria-label="Match my app presets"
          >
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

      <div className="filter-row library-filters">
        <div className="filters" role="group" aria-label="Filter icons">
          {shortcuts.map((cat) => (
            <button
              key={cat}
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
          <select
            aria-label="Browse by category"
            value={collections.includes(category) ? category : ""}
            onChange={(e) => setCategory(e.target.value || "All")}
          >
            <option value="">Categories</option>
            {collections.map((cat) => <option key={cat}>{cat}</option>)}
          </select>
        </div>
        <select
          value={category}
          aria-label="Filter icons"
          onChange={(e) => setCategory(e.target.value)}
        >
          {filters.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
        <small className="grid-meta" role="status">
          {filtered.some((icon) => icon.motion) && <span className="motion-key">Animated</span>}
          <span>
            {filtered.length} / {icons.length} · {preset.size}px ·{" "}
            {preset.stroke} stroke
          </span>
        </small>
      </div>
      {/* Icon Grid */}
      <PipProvider
        size={preset.size}
        strokeWidth={preset.stroke}
        color={darkPreview ? "#f8fafc" : "#0f172a"}
      >
        <div
          className={
            "icon-grid library-grid" + (darkPreview ? " is-dark-grid" : "")
          }
        >
          {filtered.map((icon) => {
            const Icon = getIconComponent(icon.name);
            const comp = toPascal(icon.name);
            const jsxText = `<${comp} size={${preset.size}} strokeWidth={${preset.stroke}}${icon.motion ? " animated" : ""} />`;
            const cliText = `npx shadcn@latest add ${SITE}/r/${icon.id}.json`;
            const jsxKey = `${icon.id}-jsx`;
            const cliKey = `${icon.id}-cli`;

            return (
              <div key={icon.id} className="icon-card-wrap">
                <Save
                  name={icon.name}
                  saved={shelf.saved.includes(icon.id)}
                  toggle={() => record(icon.id, "saved")}
                />
                <button
                  className="icon-card"
                  onPointerEnter={() => setHover(icon.id)}
                  onPointerLeave={() => setHover("")}
                  onFocus={() => setHover(icon.id)}
                  onBlur={() => setHover("")}
                  aria-label={"Inspect " + icon.name}
                  onClick={() => {
                    record(icon.id, "recent");
                    select(icon);
                  }}
                >
                  {icon.motion && (
                    <span className="motion-dot" title="Animated">
                      motion
                    </span>
                  )}
                  <div
                    style={{
                      height: 34,
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <Icon
                      animated={Boolean(icon.motion) && hover === icon.id}
                    />
                  </div>
                  <span>{icon.name}</span>
                </button>
                <div className="quick-copy-bar">
                  <button
                    type="button"
                    title="Copy React JSX"
                    onClick={() => quickCopy(jsxKey, jsxText)}
                  >
                    {copiedId === jsxKey ? (
                      <Check size={12} />
                    ) : (
                      <Copy size={12} />
                    )}
                    JSX
                  </button>
                  <button
                    type="button"
                    title="Copy shadcn CLI"
                    onClick={() => quickCopy(cliKey, cliText)}
                  >
                    {copiedId === cliKey ? (
                      <Check size={12} />
                    ) : (
                      <Copy size={12} />
                    )}
                    CLI
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        {filtered.length === 0 && !query ? (
          <div className="empty-shelf">
            <p>
              {category === "Saved"
                ? "Use the bookmark on any icon to save it here."
                : "Open an icon to add it here."}
            </p>
            <button className="btn-outline" onClick={() => setCategory("All")}>
              Browse all icons
            </button>
          </div>
        ) : (
          filtered.length === 0 && (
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
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}
              >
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
          )
        )}
      </PipProvider>
      <dialog
        ref={dialog}
        aria-label="Icon inspector"
        onClose={() => select(null)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        {selected && (
          <div>
            <div className="sheet-head">
              <Save
                name={selected.name}
                saved={shelf.saved.includes(selected.id)}
                toggle={() => record(selected.id, "saved")}
              />
              <span>{selected.category}</span>
              <button
                className="btn-outline"
                onClick={() => dialog.current?.close()}
              >
                Close ×
              </button>
            </div>
            <IconInspector
              icon={selected}
              initialSize={preset.size}
              initialStroke={preset.stroke}
              dark={darkPreview}
            />
          </div>
        )}
      </dialog>
    </div>
  );
}
