"use client";
import { usePreviewTheme, needsDarkCanvas } from "@/lib/preview";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import {
  Search,
  Download,
  Refresh,
  Close,
  Add as Plus,
  Bookmark,
  Layers,
  Sliders,
  ArrowRight,
} from "pip-and-pixel";
import {
  registry,
  matchesIcon,
  getIconComponent,
  toPascal,
} from "@/lib/catalog";
import { CopyButton } from "@/components/CopyButton";
import { SharedSet } from "./SharedSet";
import { useCollection } from "@/components/Collection";
import {
  collectionHash,
  copyName,
  defaults,
  groups,
  applySettings,
  type Group,
  css,
  fillable,
  styles,
  fromParams,
  serialize,
  render,
  jsx,
  type Drawing,
  type Settings,
} from "./render";

type Props = { drawings: Record<string, Drawing> };
type Projects = Record<string, string[]>;
const storage = "pip-studio-projects-v1";
const uri = (svg: string) =>
  "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
function Tabs<T extends string>({
  label,
  values,
  value,
  change,
}: {
  label: string;
  values: readonly T[];
  value: T;
  change: (v: T) => void;
}) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {values.map((v) => (
        <button key={v} aria-pressed={v === value} onClick={() => change(v)}>
          {v}
        </button>
      ))}
    </div>
  );
}
export default function Studio(props: Props) {
  return (
    <Suspense fallback={<main className="shell">Loading studio…</main>}>
      <Workbench {...props} />
    </Suspense>
  );
}
function Workbench({ drawings }: Props) {
  const params = useSearchParams();
  const searchField = useRef<HTMLInputElement>(null);
  const [night, , pending] = usePreviewTheme();
  const [settings, set] = useState(() =>
    fromParams(new URLSearchParams(params.toString()), drawings),
  );
  const [view, show] = useState("Icon"),
    [canvas, background] = useState<string>(),
    [query, search] = useState(""),
    [filter, filterBy] = useState("All");
  const [autoInk, setAutoInk] = useState(!params.has("ink"));
  const s = autoInk && night ? { ...settings, color: "#b3caff" } : settings;
  const bg = canvas ?? (needsDarkCanvas(s.color) ? "Ink" : "Sky");
  const [custom, saveColors] = useState<string[]>([]);
  useEffect(() => {
    try {
      const a = JSON.parse(localStorage.getItem("pip-paints") || "[]");
      if (Array.isArray(a))
        saveColors(a.filter((v) => /^#[a-f0-9]{6}$/i.test(v)).slice(0, 6));
    } catch {}
  }, []);
  const [tab, select] = useState("SVG"),
    [cycle, replay] = useState(0),
    [projects, update] = useState<Projects>({ Sketchbook: [] }),
    [project, choose] = useState("Sketchbook"),
    [title, rename] = useState(""),
    [notice, tell] = useState("");
  const { shelf, record } = useCollection();
  useEffect(() => {
    const next = fromParams(new URLSearchParams(params.toString()), drawings);
    set(next);
    setAutoInk(!params.has("ink"));
    background(undefined);
  }, [params, drawings]);
  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem(storage) || "null");
      if (
        data &&
        Object.hasOwn(data, "Sketchbook") &&
        Object.values(data).every(
          (a) => Array.isArray(a) && a.every((v) => typeof v === "string"),
        )
      )
        update(data);
    } catch {}
  }, []);
  const icon = registry.icons.find((i) => i.id === s.id)!;
  const hasStyles = fillable.includes(s.id);
  const moving = !!icon.motion && s.animated;
  const svg = render(drawings[s.id], s);
  const [previewKey, previewOnce] = useState("");
  const preview =
    previewKey === svg && s.trigger === "Hover"
      ? render(drawings[s.id], { ...s, trigger: "Once" })
      : svg;
  const tokens = `:root {\n  --pip-ink: ${s.color};\n  --pip-accent: ${s.accent};\n  --pip-size: ${s.size}px;\n  --pip-stroke: ${s.stroke};\n}`;
  const files = {
    SVG: svg,
    Tokens: tokens,
    React: jsx(svg, toPascal(icon.name)),
    CSS: css(drawings[s.id], s),
    shadcn: `npx shadcn@latest add https://pip-and-pixel.vercel.app/r/${s.id}.json`,
  };
  const list = registry.icons.filter(
    (i) =>
      (filter === "All" ||
        (filter === "Saved"
          ? shelf.saved.includes(i.id)
          : filter === "Styles"
            ? fillable.includes(i.id)
            : !!i.motion)) &&
      matchesIcon(i, query),
  );
  function edit(patch: Partial<Settings>) {
    if (patch.color) setAutoInk(false);
    set({ ...settings, ...patch });
    tell("");
  }
  function range(
    key: "size" | "stroke" | "speed" | "delay",
    label: string,
    min: number,
    max: number,
    step: number,
    unit: string,
  ) {
    return (
      <label className="studio-range">
        {label}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={s[key]}
          onChange={(e) => edit({ [key]: Number(e.target.value) })}
        />
        <output>
          {s[key]}
          {unit}
        </output>
      </label>
    );
  }
  function persist(next: Projects) {
    update(next);
    try {
      localStorage.setItem(storage, JSON.stringify(next));
    } catch {
      tell("Storage unavailable. This collection will last until you leave.");
    }
  }
  const items = projects[project].map((v) =>
    fromParams(new URLSearchParams(v), drawings),
  );
  const bundle = items
    .map((i) =>
      jsx(
        render(drawings[i.id], i),
        toPascal(registry.icons.find((entry) => entry.id === i.id)!.name),
      ),
    )
    .join("\n\n");
  const [fields, setFields] = useState<Group[]>(["Size", "Stroke", "Colors"]);
  const [previous, setPrevious] = useState<{
    name: string;
    values: string[];
  }>();
  const [packing, setPacking] = useState(false);
  const eligible = groups.filter((group) =>
    group === "Style" ? hasStyles : group === "Motion" ? !!icon.motion : true,
  );
  const changes = fields.filter((field) => eligible.includes(field));
  const proposed = items.map((item) =>
    applySettings(item, s, changes, drawings),
  );
  const changed = proposed.filter(
    (item, index) => serialize(item) !== serialize(items[index]),
  ).length;
  const missing = registry.icons.filter(
    (entry) =>
      shelf.saved.includes(entry.id) &&
      !items.some((item) => item.id === entry.id),
  );
  function saveBatch(next: Settings[], message: string) {
    setPrevious({ name: project, values: projects[project] });
    tell(message);
    persist({ ...projects, [project]: next.map(serialize) });
  }
  async function downloadZip() {
    setPacking(true);
    try {
      const { collectionZip } = await import("./collection");
      const bytes = collectionZip(
        items.map((item) => {
          const drawing = drawings[item.id];
          const svg = render(drawing, item);
          const name = registry.icons.find(
            (entry) => entry.id === item.id,
          )!.name;
          return {
            id: item.id,
            svg,
            react: jsx(svg, toPascal(name)),
            css: css(drawing, item),
          };
        }),
      );
      const a = document.createElement("a");
      a.download =
        (project
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") || "pip-icons") + ".zip";
      a.href = URL.createObjectURL(
        new Blob([new Uint8Array(bytes)], { type: "application/zip" }),
      );
      document.body.append(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(a.href), 30000);
      tell("ZIP download started.");
    } catch {
      tell("ZIP export failed. Please try again.");
    } finally {
      setPacking(false);
    }
  }
  async function png() {
    const img = new Image();
    img.src = uri(render(drawings[s.id], { ...s, animated: false }));
    try {
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = s.size * 4;
      canvas
        .getContext("2d")!
        .drawImage(img, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png"),
      );
      if (!blob) throw new Error("PNG encoding failed");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = s.id + "@4x.png";
      document.body.append(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    } catch {
      tell("PNG export failed. Try Save SVG.");
    }
  }
  const previewSize = 96 + s.size * 2;
  const paint = (
    <span
      className="artwork"
      key={svg + cycle}
      dangerouslySetInnerHTML={{ __html: preview }}
      onAnimationEnd={() => previewOnce("")}
    />
  );
  return (
    <main className="shell studio">
      <SharedSet
        drawings={drawings}
        save={(name, received) => {
          const next = copyName(name, projects);
          tell("Saved a copy as " + next + ".");
          persist({ ...projects, [next]: received.map(serialize) });
          choose(next);
          setPrevious(undefined);
          set(received[0]);
          setAutoInk(false);
          background(undefined);
          requestAnimationFrame(() =>
            document
              .querySelector<HTMLSelectElement>("#collections select")
              ?.focus(),
          );
        }}
      />
      <div className="studio-heading">
        <h1>
          Icon <em>Studio</em>
        </h1>
        <a
          className="btn-outline jump-set"
          href="#starters"
          aria-haspopup="dialog"
        >
          <Layers size={15} />
          Starter sets
        </a>
        <a className="btn-outline" href="#collections">
          <Bookmark size={15} />
          Collection ({items.length})
        </a>
        <button
          className="btn-outline"
          onClick={() => {
            set({ ...defaults, id: s.id });
            setAutoInk(true);
            background(undefined);
            show("Icon");
            tell("");
          }}
        >
          <Refresh size={15} />
          Reset
        </button>
      </div>
      <div className="workbench">
        <aside className="picker">
          <label>
            <Search size={17} />
            <input
              ref={searchField}
              type="search"
              aria-label="Search studio icons"
              placeholder="Find an icon"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </label>
          <Tabs
            label="Icon filter"
            values={["All", "Motion", "Styles", "Saved"]}
            value={filter}
            change={filterBy}
          />
          {filter === "Styles" && (
            <small className="family-count" role="status">
              {list.length} of {fillable.length} icon families
            </small>
          )}
          <div className="pick-grid">
            {list.map((i) => {
              const Icon = getIconComponent(i.name);
              return (
                <button
                  title={i.name}
                  aria-label={i.name}
                  key={i.id}
                  aria-pressed={i.id === s.id}
                  onClick={() => {
                    edit({ id: i.id });
                    record(i.id, "recent");
                  }}
                >
                  {filter === "Styles" && s.style !== "Outline" ? (
                    <span
                      className="family-sample"
                      aria-hidden="true"
                      data-bg={needsDarkCanvas(s.color) ? "Ink" : "Paper"}
                      dangerouslySetInnerHTML={{
                        __html: render(drawings[i.id], {
                          ...s,
                          id: i.id,
                          animated: false,
                          size: 23,
                        }),
                      }}
                    />
                  ) : (
                    <Icon size={23} animated={!!i.motion} trigger="hover" />
                  )}
                </button>
              );
            })}
          </div>
          {!list.length && (
            <p>
              No matches.{" "}
              <button
                className="plain"
                onClick={() => {
                  search("");
                  filterBy("All");
                }}
              >
                Show all
              </button>
            </p>
          )}
        </aside>
        <section
          tabIndex={-1}
          aria-label="Icon preview"
          data-preview-pending={pending || undefined}
          className="design-stage"
          data-bg={bg}
        >
          <div className="stage-head">
            <h2>{icon.name}</h2>
            <button
              aria-label="Bookmark icon"
              aria-pressed={shelf.saved.includes(s.id)}
              onClick={() => record(s.id, "saved")}
            >
              <Bookmark
                size={19}
                fill={shelf.saved.includes(s.id) ? "currentColor" : "none"}
              />
            </button>
          </div>
          <div
            className="studio-art"
            data-view={view}
            style={{ "--zoom": previewSize / s.size } as React.CSSProperties}
          >
            {view === "Icon" ? (
              paint
            ) : (
              <div className="mock">
                {view === "Toolbar" && <Search />}
                {paint}
                {view === "Button" ? icon.name : <ArrowRight />}
              </div>
            )}
          </div>
          {hasStyles ? (
            <div className="family-choices" role="group" aria-label="Style">
              {styles.map((style) => (
                <button
                  key={style}
                  type="button"
                  aria-pressed={s.style === style}
                  onClick={() => edit({ style })}
                >
                  <span
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{
                      __html: render(drawings[s.id], {
                        ...s,
                        style,
                        animated: false,
                        size: 28,
                      }),
                    }}
                  />
                  {style}
                </button>
              ))}
            </div>
          ) : (
            <div className="family-note">
              Outline only
              <button
                type="button"
                onClick={() => {
                  search("");
                  filterBy("Styles");
                  searchField.current?.focus();
                }}
              >
                Browse {fillable.length} icon families
              </button>
            </div>
          )}
          <div className="stage-foot">
            <div>
              {["Sky", "Paper", "Ink"].map((v) => (
                <button
                  key={v}
                  aria-label={v + " background"}
                  aria-pressed={v === bg}
                  onClick={() => background(v)}
                  data-bg={v}
                />
              ))}
            </div>
            <small>
              {view === "Icon" ? previewSize + "px preview" : "Actual size"}
            </small>
            {moving && (
              <button
                className="plain"
                onClick={() => {
                  previewOnce(svg);
                  replay(cycle + 1);
                }}
              >
                <Refresh size={15} />
                Replay
              </button>
            )}
          </div>
          <Tabs
            label="Preview"
            values={["Icon", "Button", "Toolbar"]}
            value={view}
            change={show}
          />
        </section>
        <section className="adjust">
          <h3>
            <Sliders size={17} />
            Appearance
          </h3>
          {range("size", "Size", 16, 64, 2, "px")}
          {range("stroke", "Stroke", 1, 3, 0.25, "")}
          <div className="paints">
            {(["color", "accent"] as const).map((k) =>
              k === "color" || (s.style === "Duotone" && hasStyles) ? (
                <label key={k}>
                  <input
                    aria-label={k === "color" ? "Stroke color" : "Fill color"}
                    type="color"
                    value={s[k]}
                    onChange={(e) => edit({ [k]: e.target.value })}
                  />
                  {s[k]}
                </label>
              ) : null,
            )}
          </div>
          <div className="palette">
            {(night
              ? [
                  "#f8fafc",
                  "#b3caff",
                  "#c5a4ff",
                  "#ff91ac",
                  "#ffbb88",
                  "#80dfba",
                  "#16223b",
                ]
              : [
                  "#16223b",
                  "#243c89",
                  "#7748bd",
                  "#c32f63",
                  "#c4511c",
                  "#157462",
                  "#ffffff",
                ]
            ).map((c) => (
              <button
                key={c}
                aria-label={"Use " + c}
                aria-pressed={s.color === c}
                style={{ background: c }}
                onClick={() => edit({ color: c })}
              />
            ))}
          </div>
          <div className="palette">
            <button
              aria-label="Save current color"
              title="Save current color"
              onClick={() => {
                const a = [
                  s.color,
                  ...custom.filter((v) => v !== s.color),
                ].slice(0, 6);
                saveColors(a);
                try {
                  localStorage.setItem("pip-paints", JSON.stringify(a));
                } catch {
                  tell("Color saved for this session only.");
                }
              }}
              style={{
                background: "var(--soft)",
                display: "grid",
                placeItems: "center",
                padding: 0,
              }}
            >
              <Plus size={14} />
            </button>
            {custom.length ? (
              custom.map((c) => (
                <button
                  key={c}
                  aria-label={"Apply saved " + c}
                  title={c}
                  style={{ background: c }}
                  onClick={() => edit({ color: c })}
                />
              ))
            ) : (
              <small>Save this color</small>
            )}
          </div>
          {icon.motion && (
            <>
              <label className="animate-toggle">
                Motion
                <input
                  type="checkbox"
                  checked={s.animated}
                  onChange={(e) => edit({ animated: e.target.checked })}
                />
              </label>
              {moving && (
                <>
                  <Tabs
                    label="Trigger"
                    values={["Once", "Hover", "Loop"] as const}
                    value={s.trigger}
                    change={(trigger) => edit({ trigger })}
                  />
                  {range("speed", "Speed", 0.25, 2, 0.25, "×")}
                  {range("delay", "Delay", 0, 2, 0.1, "s")}
                  <label className="curve">
                    Easing
                    <select
                      value={s.easing}
                      onChange={(e) =>
                        edit({ easing: e.target.value as Settings["easing"] })
                      }
                    >
                      {["Original", "Linear", "Smooth", "Snappy"].map((e) => (
                        <option key={e}>{e}</option>
                      ))}
                    </select>
                  </label>
                </>
              )}
            </>
          )}
          <a className="btn-primary" download={s.id + ".svg"} href={uri(svg)}>
            <Download size={16} />
            Save SVG
          </a>
          <button className="btn-outline" onClick={png}>
            PNG · 4× static
          </button>
        </section>
      </div>
      <div className="studio-lower">
        <section>
          <h3>Use in your project</h3>
          <div className="code-box">
            <div className="code-head">
              <Tabs
                label="Export format"
                values={Object.keys(files)}
                value={tab}
                change={select}
              />
              <CopyButton
                value={files[tab as keyof typeof files]}
                label="Copy"
              />
            </div>
            <pre tabIndex={0} role="region" aria-label={tab + " snippet"}>
              {files[tab as keyof typeof files]}
            </pre>
          </div>
          {tab === "shadcn" && (
            <small>
              Installs the original drawing. Use React for custom settings.
            </small>
          )}
        </section>
        <section className="collections" id="collections">
          <h3>
            Collections{" "}
            <small>
              {items.length} {items.length === 1 ? "icon" : "icons"}
            </small>
          </h3>
          <div>
            <select
              aria-label="Collection"
              value={project}
              onChange={(e) => {
                choose(e.target.value);
                tell("");
                setPrevious(undefined);
              }}
            >
              {Object.keys(projects).map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
            <button
              className="btn-primary"
              onClick={() => {
                saveBatch(
                  items.some((i) => i.id === s.id)
                    ? items.map((i) => (i.id === s.id ? s : i))
                    : [...items, s],
                  icon.name + " saved to " + project + ".",
                );
              }}
            >
              <Plus size={15} />
              {items.some((i) => i.id === s.id) ? "Update" : "Add icon"}
            </button>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const n = title.trim();
              if (!n || Object.hasOwn(projects, n))
                return tell("Choose a new collection name.");
              tell("");
              persist({ ...projects, [n]: [] });
              setPrevious(undefined);
              choose(n);
              rename("");
            }}
          >
            <input
              placeholder="New collection name"
              aria-label="New collection name"
              required
              maxLength={32}
              value={title}
              onChange={(e) => rename(e.target.value)}
            />
            <button className="btn-outline">Create</button>
          </form>
          {missing.length > 0 && (
            <button
              className="plain import-saved"
              onClick={() =>
                saveBatch(
                  [
                    ...items,
                    ...missing.map((entry) => ({ ...s, id: entry.id })),
                  ],
                  "Added saved icons with the current appearance.",
                )
              }
            >
              <Bookmark size={15} /> Add {missing.length} saved{" "}
              {missing.length === 1 ? "icon" : "icons"}
            </button>
          )}
          {previous?.name === project && (
            <button
              type="button"
              className="plain batch-undo"
              onClick={() => {
                tell("Collection restored.");
                persist({ ...projects, [project]: previous.values });
                setPrevious(undefined);
              }}
            >
              ↶ Undo collection change
            </button>
          )}
          {items.length ? (
            <>
              <div className="saved-items">
                {items.map((i, j) => (
                  <span key={i.id}>
                    <button
                      aria-label={"Edit " + i.id}
                      data-bg={needsDarkCanvas(i.color) ? "Ink" : "Paper"}
                      title={"Edit " + i.id}
                      onClick={() => {
                        set(i);
                        setAutoInk(false);
                        background(undefined);
                        document
                          .querySelector<HTMLElement>(".design-stage")
                          ?.focus();
                      }}
                      dangerouslySetInnerHTML={{
                        __html: render(drawings[i.id], {
                          ...i,
                          size: 24,
                          animated: false,
                        }),
                      }}
                    />
                    <button
                      aria-label={"Remove " + i.id}
                      onClick={() =>
                        saveBatch(
                          items.filter((_, k) => j !== k),
                          "Removed " + i.id + ".",
                        )
                      }
                    >
                      <Close size={14} />
                    </button>
                  </span>
                ))}
              </div>
              <details className="batch">
                <summary>Apply current settings to collection</summary>
                <p>
                  Copy settings from {icon.name}. Style and motion apply only
                  where supported.
                </p>
                <div className="batch-options">
                  {eligible.map((group) => (
                    <label key={group}>
                      <input
                        type="checkbox"
                        checked={fields.includes(group)}
                        onChange={(e) =>
                          setFields(
                            e.target.checked
                              ? [...fields, group]
                              : fields.filter((f) => f !== group),
                          )
                        }
                      />
                      {group}
                    </label>
                  ))}
                </div>
                <button
                  className="btn-outline"
                  disabled={!changed}
                  onClick={() =>
                    saveBatch(
                      proposed,
                      "Updated " +
                        changed +
                        " " +
                        (changed === 1 ? "icon." : "icons."),
                    )
                  }
                >
                  {changed
                    ? "Apply to " +
                      changed +
                      " " +
                      (changed === 1 ? "icon" : "icons")
                    : "No changes"}
                </button>
              </details>
              <div className="set-link">
                <div>
                  <strong>Share collection</strong>
                  <small>
                    Anyone with the link can copy this version, including its
                    name.
                  </small>
                </div>
                <CopyButton
                  label="Copy link"
                  value={
                    typeof window === "undefined"
                      ? ""
                      : location.origin +
                        location.pathname +
                        collectionHash(project, items)
                  }
                />
              </div>
              <div className="batch-downloads">
                <button
                  className="btn-primary"
                  disabled={packing}
                  onClick={downloadZip}
                >
                  <Download size={15} />
                  {packing ? "Preparing…" : "Download ZIP"}
                </button>
                <CopyButton value={bundle} label="Copy React" />
                <a
                  className="btn-outline"
                  href={
                    "data:text/plain;charset=utf-8," +
                    encodeURIComponent(bundle)
                  }
                  download="pip-icons.jsx"
                >
                  Save JSX
                </a>
              </div>
              <small>
                ZIP includes individual SVGs, icons.jsx and icons.css.
              </small>
            </>
          ) : (
            <small>
              Add an icon or{" "}
              <a
                href="#starters"
                aria-haspopup="dialog"
                className="starter-link"
              >
                browse starter sets
              </a>{" "}
              to get started.
            </small>
          )}
        </section>
      </div>
      <div role="status">{notice}</div>
    </main>
  );
}
