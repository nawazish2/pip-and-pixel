"use client";
import { useAnnouncement } from "./useAnnouncement";
import { CanvasToggle } from "@/components/CanvasToggle";
import { usePreviewTheme } from "@/lib/preview";

import { useEffect, useMemo, useRef, useState } from "react";
import { IconInspector } from "./IconInspector";
import { Save, useCollection } from "./Collection";
import { Disclosure } from "./Disclosure";
import { Sliders, Check, Copy, PipProvider, Search } from "pip-and-pixel";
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
const collections = categories.filter(
  (category) => !shortcuts.includes(category),
);
const filters = [...shortcuts, ...collections];

const categoryTints: Record<string, number> = {
  Playful: 1,
  Companions: 1,
  Everyday: 1,
  Travel: 1,
  Social: 1,
  Nature: 2,
  Finance: 2,
  Commerce: 2,
  Weather: 2,
  Design: 3,
  Craft: 3,
  Audio: 3,
  Studio: 3,
};

// Replaying one drawing should never rerender the whole collection.
function IconPreview({
  icon,
  inspect,
}: {
  icon: RegistryIcon;
  inspect: (icon: RegistryIcon) => void;
}) {
  const [hover, setHover] = useState(false);
  const Icon = getIconComponent(icon.name);
  return (
    <button
      className="icon-card"
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      aria-label={"Inspect " + icon.name + (icon.motion ? ", animated" : "")}
      onClick={() => inspect(icon)}
    >
      {icon.motion && (
        <span className="motion-dot" title="Animated" aria-hidden="true" />
      )}
      <div
        style={{
          height: 34,
          display: "grid",
          placeItems: "center",
        }}
      >
        <Icon animated={Boolean(icon.motion) && hover} />
      </div>
      <span>{icon.name}</span>
    </button>
  );
}

export function IconBrowser({ icons }: { icons: RegistryIcon[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [darkPreview, setDarkPreview, pending] = usePreviewTheme();
  const [preset, setPreset] = useState<(typeof PRESETS)[number]>(PRESETS[0]);
  const { status, announce } = useAnnouncement();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { shelf, record } = useCollection();
  const [selected, select] = useState<RegistryIcon | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const data = JSON.parse(sessionStorage.getItem("pip-browser") || "{}");
      if (typeof data.query === "string") setQuery(data.query);
      if (filters.includes(data.category)) setCategory(data.category);
      setPreset(PRESETS.find((p) => p.id === data.preset) || PRESETS[0]);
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
          }),
        );
      } catch {}
  }, [ready, query, category, preset]);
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
      } else if (
        !collection &&
        category !== "All" &&
        icon.category !== category
      ) {
        return false;
      }
      return matchesIcon(icon, q);
    });
  }, [icons, query, category, shelf]);

  const broaderResults =
    !filtered.length && query.trim() && category !== "All"
      ? icons.filter((icon) => matchesIcon(icon, query)).length
      : 0;
  function inspect(icon: RegistryIcon) {
    record(icon.id, "recent");
    select(icon);
  }

  const quickCopy = async (key: string, text: string, description: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      window.prompt("Select and copy this text", text);
      return;
    }
    announce(description + " copied to clipboard.");
    setCopiedId(key);
    setTimeout(() => setCopiedId((curr) => (curr === key ? null : curr)), 1300);
  };

  const providerSnippet = `<PipProvider size={${preset.size}} strokeWidth={${preset.stroke}}>{children}</PipProvider>`;

  return (
    <div>
      {/* Search + Dark preview + Presets */}
      <div className="browser-toolbar">
        <div className="search-wrap">
          <Search size={17} aria-hidden="true" />
          <input
            ref={inputRef}
            aria-keyshortcuts="/"
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                !event.nativeEvent.isComposing &&
                filtered.length === 1
              )
                inspect(filtered[0]);
            }}
            type="search"
            className="search-input"
            aria-label="Search icons"
            placeholder="Search icons…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <kbd className="search-kbd" aria-hidden="true">
            {query && filtered.length === 1 ? "↵" : "/"}
          </kbd>
        </div>

        <div className="toolbar-right">
          <Disclosure
            kind="settings"
            label={
              <>
                <Sliders size={16} />
                <span>Appearance</span>
              </>
            }
          >
            <strong>Preview style</strong>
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
          </Disclosure>
          <CanvasToggle
            dark={darkPreview}
            toggle={() => setDarkPreview((v) => !v)}
          />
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
            {collections.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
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
          {filtered.some((icon) => icon.motion) && (
            <span className="motion-key">Animated</span>
          )}
          <span>
            {filtered.length} / {icons.length} · {preset.size}px ·{" "}
            {preset.stroke} stroke
          </span>
        </small>
      </div>
      {status}
      {/* Icon Grid */}
      <PipProvider
        size={preset.size}
        strokeWidth={preset.stroke}
        color={darkPreview ? "#f8fafc" : "#0f172a"}
      >
        <div className="library-paper" hidden={!filtered.length}>
          <div
            data-preview-pending={pending || undefined}
            className={
              "icon-grid library-grid" + (darkPreview ? " is-dark-grid" : "")
            }
          >
            {filtered.map((icon) => {
              const comp = toPascal(icon.name);
              const jsxText = `<${comp} size={${preset.size}} strokeWidth={${preset.stroke}}${icon.motion ? " animated" : ""} />`;
              const cliText = `npx shadcn@latest add ${SITE}/r/${icon.id}.json`;
              const jsxKey = `${icon.id}-jsx`;
              const cliKey = `${icon.id}-cli`;

              return (
                <div
                  key={icon.id}
                  className="icon-card-wrap"
                  data-tone={categoryTints[icon.category] ?? 0}
                  data-copied={
                    copiedId === jsxKey || copiedId === cliKey || undefined
                  }
                >
                  <Save
                    name={icon.name}
                    saved={shelf.saved.includes(icon.id)}
                    toggle={() => record(icon.id, "saved")}
                  />
                  <IconPreview icon={icon} inspect={inspect} />
                  <div className="quick-copy-bar">
                    <button
                      type="button"
                      aria-label={"Copy " + icon.name + " JSX"}
                      title="Copy React JSX"
                      onClick={() =>
                        quickCopy(jsxKey, jsxText, icon.name + " JSX")
                      }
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
                      aria-label={"Copy " + icon.name + " CLI"}
                      title="Copy shadcn CLI"
                      onClick={() =>
                        quickCopy(cliKey, cliText, icon.name + " CLI command")
                      }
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
              <h3>No matches{category !== "All" ? ` in ${category}` : ""}</h3>
              <p>
                {broaderResults
                  ? `“${query}” matches ${broaderResults} ${broaderResults === 1 ? "icon" : "icons"} in the full library.`
                  : "Try a shorter keyword or request a new icon on GitHub."}
              </p>
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}
              >
                {broaderResults ? (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setCategory("All")}
                  >
                    Search all icons
                  </button>
                ) : (
                  <a
                    className="btn-primary"
                    target="_blank"
                    rel="noopener"
                    href={`https://github.com/nawazish2/pip-and-pixel/issues/new?template=icon-request.md&title=${encodeURIComponent("[Icon] " + query.trim())}`}
                  >
                    Request an icon ↗
                  </a>
                )}
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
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
