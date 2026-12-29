"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  Download,
  Grid,
  Refresh,
  ArrowRight,
  Check,
} from "pip-and-pixel";
import { getIconComponent, toPascal, type RegistryIcon } from "@/lib/catalog";
import { needsDarkCanvas, usePreviewTheme } from "@/lib/preview";
import { useCollection } from "@/components/Collection";
import { CopyButton } from "@/components/CopyButton";
import {
  css,
  defaults,
  fillable,
  fromParams,
  jsx,
  render,
  serialize,
  styles,
  type Drawing,
  type Settings,
} from "../../studio/render";

const site = "https://pip-and-pixel.vercel.app";
const tones = ["#ffdfd8", "#ffebac", "#dce9ff", "#e1dcff", "#d7efdf"];
const formats = ["React", "SVG", "CSS", "shadcn"] as const;
const views = ["Icon", "Button", "File"] as const;
type View = (typeof views)[number];

export function IconDetail({
  icon,
  drawing,
  related,
}: {
  icon: RegistryIcon;
  drawing: Drawing;
  related: RegistryIcon[];
}) {
  const { id, name, category, motion } = icon;
  const [night] = usePreviewTheme();
  const [prefs, setPrefs] = useState({ ...defaults, id });
  const [auto, setAuto] = useState(true);
  const [origin, setOrigin] = useState("");
  const [view, setView] = useState<View>("Icon");
  const [grid, setGrid] = useState(false);
  const [cycle, replay] = useState(0);
  const [format, select] = useState<(typeof formats)[number]>("React");
  const { shelf, record } = useCollection();
  const saved = shelf.saved.includes(id);
  const family = fillable.includes(id);
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    q.set("icon", id);
    const loaded = fromParams(q, { [id]: drawing });
    setPrefs(loaded);
    setAuto(!/^[a-f0-9]{6}$/i.test(q.get("ink") ?? ""));
    const context = views.find((v) => v === q.get("view"));
    setView(context ?? "Icon");
    setGrid(q.get("grid") === "1");
    setOrigin(location.origin);
  }, [id, drawing]);
  const s: Settings = {
    ...prefs,
    style: family ? prefs.style : "Outline",
    animated: !!motion && prefs.animated,
    color: auto ? (night ? "#f8fafc" : "#142442") : prefs.color,
  };
  function edit(patch: Partial<Settings>) {
    if (patch.color) setAuto(false);
    setPrefs((old) => ({ ...old, ...patch }));
  }
  const dark = needsDarkCanvas(s.color);
  const tint =
    tones[
      Array.from(id).reduce((sum, ch) => sum + ch.charCodeAt(0), 0) %
        tones.length
    ];
  const symbol = toPascal(name);
  const svg = render(drawing, s);
  const settings = serialize(s);
  const share = new URLSearchParams(settings);
  share.delete("icon");
  if (grid) share.set("grid", "1");
  if (view !== "Icon") share.set("view", view);
  const download =
    "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  const custom =
    s.style !== "Outline" ||
    (s.animated &&
      (s.speed !== 1 ||
        s.delay !== 0 ||
        s.trigger !== "Once" ||
        s.easing !== "Original"));
  const react = custom
    ? jsx(svg, symbol)
    : `import { ${symbol} } from "pip-and-pixel";\n\n<${symbol}\n  size={${s.size}} strokeWidth={${s.stroke}}\n  color="${s.color}"${s.animated ? " animated" : " animated={false}"}\n/>`;
  const code = {
    React: react,
    SVG: svg,
    CSS: css(drawing, s),
    shadcn: `npx shadcn@latest add ${site}/r/${id}.json`,
  };
  const notes = {
    React: custom
      ? "Standalone component with your custom settings."
      : "Requires the pip-and-pixel React package.",
    SVG: "Paste the SVG inline to preserve the drawing and its settings.",
    CSS: `Apply the class pip-${id} to an empty span.`,
    shadcn:
      "Installs the original icon. Choose React or SVG to keep your customizations.",
  };
  const mark = (size: number, animate = false, style = s.style) => (
    <span
      aria-hidden="true"
      className="spec-mark"
      dangerouslySetInnerHTML={{
        __html: render(drawing, {
          ...s,
          size,
          animated: animate && s.animated,
          style,
          trigger: animate && s.trigger === "Hover" ? "Once" : s.trigger,
        }),
      }}
    />
  );
  const toggle = () => record(id, "saved");
  return (
    <main className="specimen">
      <nav aria-label="Breadcrumb" className="spec-crumbs">
        <Link href="/icons">Icons</Link> /{" "}
        <Link href={"/icons?category=" + category}>{category}</Link> /{" "}
        <span>{name}</span>
      </nav>
      <header className="spec-title">
        <h1>{name}</h1>
        <div>
          <button className="btn-outline" onClick={toggle} aria-pressed={saved}>
            <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
            {saved ? "Saved" : "Save"}
          </button>
          <CopyButton
            label="Copy link"
            value={origin ? origin + "/icons/" + id + "?" + share : ""}
          />
        </div>
      </header>
      <div className="spec-work">
        <section
          className="spec-sheet"
          data-dim={dark}
          style={{ backgroundColor: dark ? "#202d46" : tint }}
          aria-label="Preview"
        >
          <div className="spec-line">
            <div
              className="spec-modes"
              role="group"
              aria-label="Preview context"
            >
              {views.map((v) => (
                <button
                  key={v}
                  aria-pressed={view === v}
                  onClick={() => setView(v)}
                >
                  {v}
                </button>
              ))}
            </div>
            {view === "Icon" && (
              <button
                className="spec-tool"
                onClick={() => setGrid(!grid)}
                aria-label="Show construction grid"
                aria-pressed={grid}
                title="24 × 24 grid"
              >
                <Grid size={17} />
              </button>
            )}
          </div>
          <div className="spec-preview" key={view + cycle + settings}>
            {view === "Icon" ? (
              <div
                className="spec-large"
                data-grid={grid}
                style={{ width: s.size * 4 }}
              >
                {mark(s.size, true)}
              </div>
            ) : view === "Button" ? (
              <button
                className="spec-demo"
                aria-pressed={saved}
                onClick={toggle}
              >
                {mark(s.size, true)}
                {saved ? "Saved" : "Save icon"}
                {saved && <Check size={16} />}
              </button>
            ) : (
              <a className="spec-demo" href={download} download={id + ".svg"}>
                {mark(s.size, true)}
                <span>
                  {id}.svg
                  <small>
                    {s.size} × {s.size} px
                  </small>
                </span>
                <Download size={18} />
              </a>
            )}
          </div>
          <div className="spec-line spec-caption">
            <span>
              {view === "Icon" ? `${s.size}px · 4× preview` : "Actual size"}
            </span>
            {s.animated && (
              <button onClick={() => replay((n) => n + 1)}>
                <Refresh size={14} />
                Replay
              </button>
            )}
          </div>
          <div className="spec-sizes" role="group" aria-label="Actual sizes">
            {[16, 20, 24, 32, 48].map((size) => (
              <button
                key={size}
                aria-label={size + " pixels"}
                aria-pressed={s.size === size}
                onClick={() => edit({ size })}
              >
                {mark(size)}
                <span>{size}px</span>
              </button>
            ))}
          </div>
        </section>
        <section className="spec-controls" aria-label="Customize icon">
          <div className="spec-line">
            <h2>Customize</h2>
            <button
              className="spec-reset"
              onClick={() => {
                setPrefs({ ...defaults, id });
                setAuto(true);
                setGrid(false);
                setView("Icon");
              }}
            >
              Reset
            </button>
          </div>
          {family && (
            <div
              className="spec-styles"
              role="group"
              aria-label="Style"
              data-dim={dark}
            >
              {styles.map((style) => (
                <button
                  key={style}
                  aria-pressed={style === s.style}
                  onClick={() => edit({ style })}
                >
                  {mark(22, false, style)}
                  {style}
                </button>
              ))}
            </div>
          )}
          {(["size", "stroke"] as const).map((k) => (
            <label className="spec-range" key={k}>
              <span>{k === "size" ? "Size" : "Stroke"}</span>
              <input
                className="pip-range"
                aria-label={k}
                type="range"
                min={k === "size" ? 16 : 1}
                max={k === "size" ? 64 : 3}
                step={k === "size" ? 2 : 0.25}
                value={s[k]}
                onChange={(e) => edit({ [k]: Number(e.target.value) })}
              />
              <output>
                {s[k]}
                {k === "size" ? "px" : ""}
              </output>
            </label>
          ))}
          {(["color", "accent"] as const).map((k) =>
            k === "accent" && s.style !== "Duotone" ? null : (
              <div key={k} className="spec-range spec-ink">
                <span>{k === "color" ? "Color" : "Accent"}</span>
                <div>
                  {["#142442", "#325cd5", "#ce414f", "#168564", "#8052cf"].map(
                    (c) => (
                      <button
                        key={c}
                        aria-label={k + " " + c}
                        title={c}
                        onClick={() => edit({ [k]: c })}
                        style={{ background: c }}
                        aria-pressed={c === s[k]}
                      />
                    ),
                  )}
                  <input
                    aria-label={"Custom " + k}
                    type="color"
                    value={s[k]}
                    onChange={(e) => edit({ [k]: e.target.value })}
                  />
                </div>
                <input
                  aria-label={k + " hex"}
                  key={s[k]}
                  className="hex-field"
                  defaultValue={s[k]}
                  maxLength={7}
                  onFocus={(e) => e.currentTarget.select()}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") e.currentTarget.blur();
                    if (e.key === "Escape") e.currentTarget.value = s[k];
                  }}
                  onBlur={(e) => {
                    const v = e.target.value.trim().replace(/^#/, "");
                    if (/^[a-f0-9]{6}$/i.test(v))
                      edit({ [k]: "#" + v.toLowerCase() });
                    e.target.value = s[k];
                  }}
                />
              </div>
            ),
          )}
          {motion && (
            <div className="spec-line spec-motion">
              <label>
                <input
                  type="checkbox"
                  checked={s.animated}
                  onChange={(e) => edit({ animated: e.target.checked })}
                />
                Animated
              </label>
              <select
                aria-label="Animation speed"
                value={s.speed}
                disabled={!s.animated}
                onChange={(e) => edit({ speed: Number(e.target.value) })}
              >
                {[0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map((n) => (
                  <option value={n} key={n}>
                    {n}× speed
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="spec-actions">
            <CopyButton value={svg} label="Copy SVG" />
            <a href={download} className="btn-outline" download={id + ".svg"}>
              <Download size={16} />
              Save SVG
            </a>
          </div>
          <Link className="spec-studio" href={"/studio?" + settings}>
            Open in Studio <ArrowRight size={15} />
          </Link>
        </section>
      </div>
      <div className="spec-bottom">
        <section>
          <div className="spec-line">
            <h2>Use in your project</h2>
          </div>
          <div className="spec-code">
            <div className="spec-line">
              <div className="spec-modes" role="group" aria-label="Code format">
                {formats.map((f) => (
                  <button
                    key={f}
                    aria-pressed={format === f}
                    onClick={() => select(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <CopyButton value={code[format]} />
            </div>
            <pre tabIndex={0}>
              <code>{code[format]}</code>
            </pre>
          </div>
          <p>{notes[format]}</p>
        </section>
        <section>
          <h2>Design notes</h2>
          {motion && (
            <p>
              {motion.description} Motion respects reduced motion preferences.
            </p>
          )}
          <p>
            Use <code>aria-hidden="true"</code> beside visible text. For an
            icon-only button, label the button with its action, such as{" "}
            <code>aria-label="Save icon"</code>.
          </p>
          <Link href="/docs">Read the docs →</Link>
        </section>
      </div>
      {!!related.length && (
        <section className="spec-related">
          <div className="spec-line">
            <h2>Related icons</h2>
            <Link href={"/icons?category=" + category}>
              All in {category} →
            </Link>
          </div>
          <div className="spec-links">
            {related.map((rel) => {
              const Icon = getIconComponent(rel.name);
              return (
                <Link key={rel.id} href={"/icons/" + rel.id}>
                  <Icon size={28} animated={!!rel.motion} trigger="hover" />
                  {rel.name}
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}
