import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  type Item,
  type Options,
  list,
  lookup,
  moving,
  categories,
  examples,
  format,
  jsx,
  defaults,
  bundle,
  download,
} from "./library";
import { Chapter } from "./Chapter";
import logo from "./mark.svg?inline";
import "./style.css";
import "./experience.css";
import { Docs } from "./Docs";
import { Footer } from "./Footer";

import "./organize.css";
import { Landing } from "./landing/Landing";
import "./chapters.css";
const git = "https://github.com/nawazish2/pip-and-pixel";
const pages = {
  library: "Icons",
  motion: "Motion",
  interactions: "Interactions",
  journal: "Design notes",
  docs: "Docs",
};
type Page = keyof typeof pages | "home";
const current = (): Page => {
  const p = location.hash.slice(1);
  if (p === "agents" || p === "mcp") return "docs";
  if (!p || p === "home" || p === "campfire" || p === "playground")
    return "home";
  return Object.hasOwn(pages, p)
    ? (p as Page)
    : ["guide", "note", "tilt", "signature"].includes(p)
      ? "journal"
      : "library";
};
const symbols: Record<string, string> = {
  arrow: "M6 9l6 6 6-6",
  back: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  replay: "M4 10a8 8 0 1 1 2 8M4 4v6h6",
  tune: "M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  rays: "M4 12h5M6 5l5 4M14 2l1 5",
  code: "M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18",
  play: "M6 4l13 8-13 8Z",
  save: "M6 21V5q0-2 2-2h8q2 0 2 2v16l-6-4Z",
  glass: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
  compact:
    "M3 3h4v4H3zM10 3h4v4h-4zM17 3h4v4h-4zM3 10h4v4H3zM10 10h4v4h-4zM17 10h4v4h-4zM3 17h4v4H3zM10 17h4v4h-4zM17 17h4v4h-4z",
  roomy: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  dots: "M4 12h.1M12 12h.1M20 12h.1",
};
function Glyph({ n, size = 18 }: { n: string; size?: number }) {
  return symbols[n] ? (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={symbols[n]} />
    </svg>
  ) : (
    <Art svg={lookup(n).raw} size={size} />
  );
}
function Art({ svg, size }: { svg: string; size: number }) {
  return (
    <span
      aria-hidden
      className="art"
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
function Modal({
  title,
  children,
  close,
}: {
  title: string;
  children: React.ReactNode;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="inside">
        <div className="bar">
          <h2>{title}</h2>
          <button aria-label="Close dialog" className="square" onClick={close}>
            <Glyph n="Close" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
function Copy({
  value,
  label,
  quick = false,
}: {
  value: string;
  label: string;
  quick?: boolean;
}) {
  const [ok, set] = useState(false);
  useEffect(() => {
    if (ok) {
      const id = setTimeout(() => set(false), 1550);
      return () => clearTimeout(id);
    }
  }, [ok]);
  return (
    <button
      className={quick ? "quick" : "primary"}
      title={label}
      aria-label={ok ? "Copied" : label}
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          set(true);
        } catch {
          window.prompt("Select and copy the code", value);
        }
      }}
    >
      <Glyph n={ok ? "Check" : "Copy"} />
      {quick ? ok ? <span>Copied</span> : null : ok ? "Copied" : label}
    </button>
  );
}
function Controls({
  opt,
  update,
}: {
  opt: Options;
  update: (o: Options) => void;
}) {
  return (
    <div className="controls">
      <div className="bar">
        <strong>Appearance</strong>
        <button className="link" onClick={() => update(defaults)}>
          Reset
        </button>
      </div>
      <label>
        Size
        <input
          type="range"
          min={12}
          max={64}
          step={2}
          value={opt.size}
          onChange={(e) => update({ ...opt, size: +e.target.value })}
        />
        <span>{opt.size}px</span>
      </label>
      <label>
        Stroke
        <input
          type="range"
          min="1"
          max="2.5"
          step=".25"
          value={opt.stroke}
          onChange={(e) => update({ ...opt, stroke: +e.target.value })}
        />
        <span>{opt.stroke}</span>
      </label>
      <div className="swatches">
        Color
        {["currentColor", "#315de1", "#be4d40", "#18755c", "#8253c7"].map(
          (clr) => (
            <button
              key={clr}
              title={clr}
              aria-label={clr}
              aria-pressed={opt.color === clr}
              style={{ background: clr }}
              onClick={() => update({ ...opt, color: clr })}
            />
          ),
        )}
        <input
          title="Custom color"
          aria-label="Custom color"
          type="color"
          value={opt.color === "currentColor" ? "#17263e" : opt.color}
          onChange={(e) => update({ ...opt, color: e.target.value })}
        />
      </div>
    </div>
  );
}
function Pin({
  item,
  pinned,
  toggle,
}: {
  item: Item;
  pinned: boolean;
  toggle: () => void;
}) {
  return (
    <button
      className="pin"
      aria-label={"Save " + item.name}
      title={pinned ? "Remove from saved" : "Save icon"}
      aria-pressed={pinned}
      onClick={toggle}
    >
      <Glyph n="save" size={17} />
    </button>
  );
}
function Inspector({
  item,
  opt,
  update,
  close,
  pinned,
  toggle,
  initial,
  step,
  canStep,
}: {
  item: Item;
  opt: Options;
  update: (o: Options) => void;
  close: () => void;
  pinned: boolean;
  toggle: () => void;
  initial: boolean;
  step: (offset: number) => void;
  canStep: boolean;
}) {
  const [animated, animate] = useState(initial),
    [frame, replay] = useState(0),
    [react, useReactCode] = useState(false);
  useEffect(() => {
    function move(event: KeyboardEvent) {
      if (
        !canStep ||
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      )
        return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        step(event.key === "ArrowRight" ? 1 : -1);
      }
    }
    window.addEventListener("keydown", move);
    return () => window.removeEventListener("keydown", move);
  }, [step, canStep]);
  const svg = format(item, opt, animated),
    code = react ? jsx(svg) : svg;
  const pale = isLight(opt.color);
  return (
    <Modal title={item.name} close={close}>
      <div className="inspect-layout">
        <div className="specimen">
          <div
            className={"preview " + (pale ? "dark" : "")}
            style={{
              backgroundColor: pale ? "#1b253c" : item.tint || "#edf2fe",
            }}
          >
            <Pin {...{ item, pinned, toggle }} />
            <Art key={item.name + frame} svg={svg} size={92} />
            {canStep && (
              <>
                <button
                  aria-label="Previous icon"
                  title="Previous icon (left key)"
                  className="browse previous"
                  onClick={() => step(-1)}
                >
                  <Glyph n="back" />
                </button>
                <button
                  aria-label="Next icon"
                  title="Next icon (right key)"
                  className="browse next"
                  onClick={() => step(1)}
                >
                  <Glyph n="next" />
                </button>
              </>
            )}
            {animated && item.motion && (
              <button
                className="square"
                aria-label="Replay"
                onClick={() => replay(frame + 1)}
              >
                <Glyph n="replay" />
              </button>
            )}
          </div>
          <div className="bar variant">
            <span className={pale ? "actual dark" : "actual"}>
              <Art svg={format(item, opt)} size={opt.size} />
              {opt.size}px
            </span>
            {item.motion && (
              <div className="switch">
                {["Static", "Animated"].map((s, i) => (
                  <button
                    key={s}
                    aria-pressed={animated === !!i}
                    onClick={() => animate(!!i)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
          {item.note && <p className="caption">{item.note}</p>}
        </div>
        <div className="inspector-controls">
          <Controls opt={opt} update={update} />
          <div className="bar">
            <div className="switch">
              {["SVG", "JSX"].map((s, i) => (
                <button
                  key={s}
                  aria-pressed={react === !!i}
                  onClick={() => useReactCode(!!i)}
                >
                  {s}
                </button>
              ))}
            </div>
            <small>Preview · Reuse terms pending</small>
          </div>
          <textarea
            aria-label="Icon source"
            readOnly
            value={code}
            onFocus={(e) => e.target.select()}
          />
          <div className="buttons">
            <Copy
              key={code}
              value={code}
              label={react ? "Copy JSX" : "Copy SVG"}
            />
            <button
              className="outline"
              onClick={() =>
                download(
                  item.name.toLowerCase().replaceAll(" ", "-") +
                    (animated && item.motion ? "-motion" : "") +
                    ".svg",
                  svg,
                )
              }
            >
              <Glyph n="Download" />
              Save SVG
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
function isLight(color: string) {
  return (
    color !== "currentColor" &&
    [1, 3, 5].reduce(
      (sum, i, j) =>
        sum + parseInt(color.slice(i, i + 2), 16) * [0.21, 0.72, 0.07][j],
      0,
    ) > 170
  );
}
function Card({
  item,
  open,
  pinned,
  toggle,
  opt,
  motion,
  run,
}: {
  item: Item;
  open: () => void;
  pinned: boolean;
  toggle: () => void;
  opt: Options;
  motion: boolean;
  run: number;
}) {
  const [count, bump] = useState(0);
  const play = () => {
    if (item.motion) bump((v) => v + 1);
  };
  return (
    <div
      className={"tile " + (isLight(opt.color) ? "night" : "")}
      style={{
        backgroundColor: isLight(opt.color)
          ? "#1a2940"
          : motion
            ? item.tint
            : undefined,
      }}
    >
      <button
        className="inspect"
        onPointerEnter={play}
        onFocus={play}
        onClick={open}
      >
        {item.motion && !motion && (
          <span title="Animated version available" className="rays">
            <Glyph n="rays" size={16} />
          </span>
        )}
        <Art
          key={count + "-" + run}
          svg={format(item, opt, !!(count || run))}
          size={motion ? 58 : Math.min(48, opt.size + 10)}
        />
        <span>{item.name}</span>
      </button>
      {motion && (
        <button
          className="tile-replay"
          title={"Replay " + item.name}
          aria-label={"Replay " + item.name}
          onClick={play}
        >
          <Glyph n="replay" size={16} />
        </button>
      )}
      <Pin {...{ item, pinned, toggle }} />
      <Copy
        quick
        label={"Copy " + item.name + " SVG"}
        value={format(item, opt, motion)}
      />
    </div>
  );
}
function Interactions() {
  const [source, select] = useState("");
  const selectedDemo = examples["../Interactions/" + source + ".html"];
  const demos = [
    [
      "like",
      "Like",
      "A quick double beat confirms your choice. Tap again to undo it.",
      "#ffe3df",
    ],
    [
      "save",
      "Save",
      "The bookmark stays filled after a reload when local storage is available.",
      "#fff0be",
    ],
    [
      "copy",
      "Copy SVG",
      "The Camera SVG goes to your clipboard. The check appears only after a successful copy.",
      "#d9eee5",
    ],
  ];
  return (
    <>
      <div className="demos">
        {demos.map(([key, title, note, color]) => {
          const html = examples["../Interactions/" + key + ".html"];
          return (
            <article key={key}>
              <div className="trydemo" style={{ backgroundColor: color }}>
                <iframe
                  title={title + " example"}
                  allow="clipboard-write"
                  srcDoc={
                    html +
                    "<style>body{margin:0;height:100dvh;display:grid;place-items:center}</style>"
                  }
                />
              </div>
              <div className="bar">
                <h3>{title}</h3>
                <button className="link" onClick={() => select(key)}>
                  <Glyph n="code" />
                  View code
                </button>
              </div>
              <p>{note}</p>
              <div className="demo-tools">
                <Copy label="Copy code" value={html} />
                <button
                  className="outline"
                  onClick={() => download(key + ".html", html, "text/html")}
                >
                  <Glyph n="Download" />
                  HTML
                </button>
              </div>
            </article>
          );
        })}
      </div>
      {source && (
        <Modal
          title={demos.find((d) => d[0] === source)?.[1] + " source"}
          close={() => select("")}
        >
          <p>Standalone HTML with inline CSS and JavaScript.</p>
          <textarea
            className="snippet"
            aria-label="Interaction HTML"
            value={selectedDemo}
            readOnly
            onFocus={(e) => e.target.select()}
          />
          <div className="buttons">
            <Copy value={selectedDemo} label="Copy code" />
            <button
              className="outline"
              onClick={() =>
                download(source + ".html", selectedDemo, "text/html")
              }
            >
              Download HTML
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
function Journal() {
  useEffect(() => {
    if (location.hash === "#guide")
      document.getElementById("instructions")?.scrollIntoView();
  }, []);
  const mail = lookup("Mail").raw;
  return (
    <div className="journal">
      <details open={location.hash === "#journal"}>
        <summary>Why does the day end at a campfire?</summary>
        <p>
          The header and footer share two characters and one landscape. At the
          top, Pip and Pixel greet you in daylight. At the bottom, they’re
          sharing a quiet moment by the fire. Visit the{" "}
          <a href="#campfire">campfire</a> and try “Make a wish” to send
          shooting stars over the hills.
        </p>
        <div className="palette">
          {[
            "#dbeaff",
            "#d5e993",
            "#ffca47",
            "#739aff",
            "#223364",
            "#121f37",
          ].map((color) => (
            <span key={color} style={{ background: color }} title={color} />
          ))}
        </div>
      </details>
      <details>
        <summary>How small can a detail go?</summary>
        <p>
          Look at the gap beneath the coffee cup and the space inside the camera
          lens. We start at 24 pixels with a 1.75 stroke, then check that the
          small shapes stay open in a toolbar.
        </p>
        <div className="study">
          {moving.slice(0, 10).map((item) => (
            <div key={item.name}>
              {item.name}
              {[16, 20, 24].map((size) => (
                <span key={size}>
                  <Art svg={item.raw} size={size} />
                  {size}px
                </span>
              ))}
            </div>
          ))}
        </div>
      </details>
      <details>
        <summary>Does an envelope need every fold?</summary>
        <div className="pair">
          <Art
            svg={mail.replace("L20 6", "L20 6M4 18l6.5-6M20 18l-6.5-6")}
            size={68}
          />
          <Art svg={mail} size={68} />
        </div>
        <p>
          Two lower seams make dark spots where they meet the flap. Keeping just
          the flap leaves more room inside the envelope. Which do you recognize
          first?
        </p>
      </details>
      <details>
        <summary>What makes three different shapes feel related?</summary>
        <div className="pair">
          {["Coffee", "Folder", "Plant"].map((n) => (
            <Glyph key={n} n={n} size={54} />
          ))}
        </div>
        <p>
          Trace the rim of the cup, the folder pocket and the flowerpot. Each
          edge rises slightly toward the right. A small tilt gives the three
          objects a shared rhythm.
        </p>
      </details>
      <details>
        <summary>When should a button say “Done”?</summary>
        <p>
          Like changes immediately. Save remembers your choice in this browser.
          Copy waits until the clipboard accepts the SVG, then displays a check
          for 1.8 seconds. <a href="#interactions">Try all three</a>.
        </p>
      </details>
      <details id="instructions" open={location.hash === "#guide"}>
        <summary>How to use the preview</summary>
        <p>
          Choose an icon and adjust size, stroke and color. Copy SVG for HTML,
          JSX for React, or drag a static SVG into a design editor. The animated
          files play once and respect reduced motion. Name icon-only buttons
          with aria-label and hide decorative SVGs from screen readers.
        </p>
        <p>
          Reuse terms are still pending.{" "}
          <a href={git + "/issues"}>Send feedback on GitHub</a>.
        </p>
      </details>
    </div>
  );
}
const categoryMarks: Record<string, string> = {
  Navigation: "Compass",
  Workspace: "Folder",
  Social: "Message",
  Commerce: "Bag",
  Studio: "Camera",
  Nature: "Leaf",
  Actions: "Check",
  Objects: "Coffee",
};
const categoryOrder = Object.keys(categoryMarks);
function App() {
  const [page, go] = useState<Page>(current),
    [query, search] = useState(""),
    [group, category] = useState(categories[0]),
    [saved, filter] = useState(false),
    [active, inspect] = useState<Item | null>(null);
  const [opt, update] = useState(defaults),
    [tuning, tune] = useState(false),
    [compact, setCompact] = useState(() => {
      try {
        return localStorage.getItem("pip-pixel:density") === "compact";
      } catch {
        return false;
      }
    }),
    [run, play] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const [pins, setPins] = useState<string[]>(() => {
    try {
      const data = JSON.parse(localStorage.getItem("pip-pixel:icons") || "[]");
      return list.filter((i) => data.includes(i.name)).map((i) => i.name);
    } catch {
      return [];
    }
  });
  const toggle = (n: string) => {
    const next = pins.includes(n) ? pins.filter((p) => p !== n) : [...pins, n];
    setPins(next);
    try {
      localStorage.setItem("pip-pixel:icons", JSON.stringify(next));
    } catch {}
  };
  const clear = () => {
    search("");
    category(categories[0]);
    filter(false);
  };
  useEffect(() => {
    function route() {
      go(current());
      clear();
      inspect(null);
      tune(false);
      play(0);
      if (location.hash === "#campfire")
        requestAnimationFrame(() =>
          document.getElementById("campfire")?.scrollIntoView({ block: "end" }),
        );
      else if (location.hash === "#playground")
        requestAnimationFrame(() =>
          document.getElementById("playground")?.scrollIntoView(),
        );
      else if (location.hash === "#guide")
        requestAnimationFrame(() => {
          const guide =
            document.querySelector<HTMLDetailsElement>("#instructions");
          if (guide) {
            guide.open = true;
            guide.scrollIntoView();
          }
        });
      else window.scrollTo(0, 0);
    }
    const keys = (e: KeyboardEvent) => {
      if (
        document.querySelector("dialog[open]") ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      )
        return;
      if (e.key === "/" && e.target !== input.current) {
        e.preventDefault();
        if (!input.current) {
          location.hash = "library";
          window.setTimeout(() => input.current?.focus(), 80);
        } else input.current.focus();
      }
      if (e.key === "Escape") {
        tune(false);
        if (e.target === input.current) search("");
      }
    };
    window.addEventListener("hashchange", route);
    window.addEventListener("keydown", keys);
    return () => {
      window.removeEventListener("hashchange", route);
      window.removeEventListener("keydown", keys);
    };
  }, []);
  const isMotion = page === "motion",
    isLibrary = page === "library",
    browse = isLibrary || isMotion;
  const shelf = useRef<HTMLDivElement>(null);
  const source = isMotion ? moving : list;
  const selected = source.filter((i) => pins.includes(i.name));
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = source.filter((i) => terms.every((t) => i.terms.includes(t)));
  const all = categories[0];
  const choices = [
    all,
    "Saved",
    ...categoryOrder.filter((cat) => source.some((i) => i.category === cat)),
  ];
  const visible = saved ? "Saved" : group;
  const countFor = (key: string) =>
    matches.filter(
      (i) =>
        key === all ||
        (key === "Saved" ? pins.includes(i.name) : i.category === key),
    ).length;
  const filtered = matches.filter((i) =>
    saved ? pins.includes(i.name) : group === all || i.category === group,
  );
  const sections = (
    isMotion
      ? [{ name: group === all ? "Animated icons" : group, entries: filtered }]
      : categoryOrder.map((name) => ({
          name,
          entries: filtered
            .filter((i) => i.category === name)
            .sort((a, b) => a.name.localeCompare(b.name)),
        }))
  ).filter((s) => s.entries.length);
  const items = sections.flatMap((s) => s.entries);
  const backToList = () => {
    const y = shelf.current?.getBoundingClientRect().top;
    if (y !== undefined && y < 0) window.scrollBy(0, y);
  };
  const choose = (name: string) => {
    filter(name === "Saved");
    category(name === "Saved" ? all : name);
    backToList();
  };
  const resetList = () => {
    clear();
    backToList();
  };
  return (
    <>
      <header className={page === "home" ? "welcome" : undefined}>
        <div className="shell top">
          <a
            className="brand"
            href="#home"
            onClick={() => {
              clear();
              if (page === "home") window.scrollTo(0, 0);
            }}
          >
            <img src={logo} alt="" />
            Pip &amp; Pixel
          </a>
          <nav>
            {Object.entries(pages).map(([key, n]) => (
              <a
                onClick={() => {
                  if (page === key) {
                    clear();
                    window.scrollTo(0, 0);
                  }
                }}
                key={key}
                aria-current={page === key ? "page" : undefined}
                href={"#" + key}
              >
                {key === "journal" ? (
                  <>
                    <span>
                      <span className="long-note">Design </span>Notes
                    </span>
                  </>
                ) : (
                  n
                )}
              </a>
            ))}
          </nav>
          <div className="actions">
            <a
              href={git}
              target="_blank"
              rel="noopener"
              aria-label="GitHub repository"
              title="GitHub repository"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 1a11 11 0 0 0-3.48 21.43c.55.1.75-.24.75-.53v-2.05c-3.06.66-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.69.08-.68.08-.68 1.1.08 1.68 1.14 1.68 1.14.98 1.68 2.57 1.2 3.2.92.1-.71.39-1.2.7-1.47-2.44-.28-5.01-1.22-5.01-5.44 0-1.2.43-2.19 1.14-2.96-.12-.28-.5-1.4.11-2.92 0 0 .93-.3 3.03 1.13a10.7 10.7 0 0 1 5.52 0c2.1-1.43 3.02-1.13 3.02-1.13.61 1.52.23 2.64.12 2.92.71.77 1.14 1.76 1.14 2.96 0 4.23-2.58 5.16-5.03 5.43.4.34.75 1.01.75 2.04v3.02c0 .29.2.64.76.53A11 11 0 0 0 12 1Z" />
              </svg>
            </a>
            <button className="primary" onClick={() => bundle()}>
              <Glyph n="Download" size={19} />
              Download ZIP
            </button>
          </div>
        </div>
      </header>
      {page !== "home" && <Chapter page={page} />}
      {page === "home" ? (
        <Landing opt={opt} update={update} Copy={Copy} Controls={Controls} />
      ) : (
        <main className={"shell " + (browse ? "catalogue" : "")}>
          {browse ? (
            <>
              <div ref={shelf} className={isMotion ? "shelf cinema" : "shelf"}>
                <div className="shelfbar">
                  <h2>Browse</h2>
                  <div className="search">
                    <Glyph n="glass" size={23} />
                    <input
                      aria-label={
                        isMotion ? "Search animations" : "Search icons"
                      }
                      ref={input}
                      placeholder={isMotion ? "Search…" : "Search icons…"}
                      value={query}
                      onChange={(e) => {
                        search(e.target.value);
                        backToList();
                      }}
                    />
                    {query ? (
                      <button
                        onClick={() => {
                          search("");
                          input.current?.focus();
                        }}
                        aria-label="Clear search"
                      >
                        <Glyph n="Close" />
                      </button>
                    ) : (
                      <kbd>/</kbd>
                    )}
                  </div>
                  <div className="mobile-select">
                    <select
                      aria-label="Filter icons"
                      value={visible}
                      onChange={(e) => choose(e.target.value)}
                    >
                      {choices.map((n) => (
                        <option key={n} value={n}>
                          {n} ({countFor(n)})
                        </option>
                      ))}
                    </select>
                    <Glyph n="arrow" size={15} />
                  </div>
                  <div className="tools">
                    <div className="layout-switch">
                      {["Comfortable", "Compact"].map((name, i) => (
                        <button
                          key={name}
                          aria-label={name + " grid"}
                          title={name + " grid"}
                          aria-pressed={compact === !!i}
                          onClick={() => {
                            setCompact(!!i);
                            try {
                              localStorage.setItem(
                                "pip-pixel:density",
                                i ? "compact" : "comfortable",
                              );
                            } catch {}
                          }}
                        >
                          <Glyph n={i ? "compact" : "roomy"} size={17} />
                        </button>
                      ))}
                    </div>

                    {isMotion && (
                      <button
                        className="playall"
                        aria-label="Play all"
                        onClick={() => play(run + 1)}
                      >
                        <Glyph n="replay" />
                        <span>Play all</span>
                      </button>
                    )}
                    <button
                      aria-label="Customize icons"
                      title="Customize icons"
                      aria-expanded={tuning}
                      className="settingsButton"
                      onClick={() => {
                        tune(!tuning);
                        backToList();
                      }}
                    >
                      <Glyph n="tune" size={19} />
                      <span>Customize</span>
                    </button>
                  </div>
                </div>
                <div className="shelfbody">
                  <aside aria-label="Icon filters" className="directory">
                    {choices.map((n) => (
                      <React.Fragment key={n}>
                        {n === choices[2] && <h3>Categories</h3>}
                        <button
                          aria-label={n === "Saved" ? "Saved icons" : n}
                          aria-pressed={visible === n}
                          onClick={() => choose(n)}
                        >
                          <Glyph
                            n={
                              n === all
                                ? "roomy"
                                : n === "Saved"
                                  ? "save"
                                  : categoryMarks[n]
                            }
                          />
                          {n}
                          <span>{countFor(n)}</span>
                        </button>
                      </React.Fragment>
                    ))}
                  </aside>
                  <div className="listing">
                    {tuning && (
                      <div className="tune">
                        <Controls opt={opt} update={update} />
                      </div>
                    )}
                    {(query || saved || group !== categories[0]) && (
                      <div className="bar results">
                        <span aria-live="polite">
                          {items.length} {saved ? "saved " : ""}
                          {items.length === 1 ? "icon" : "icons"}
                        </span>
                        {saved && selected.length > 0 && (
                          <button
                            className="link"
                            onClick={() => bundle(selected, opt, isMotion)}
                          >
                            Download saved ({selected.length})
                          </button>
                        )}
                        <button className="link" onClick={resetList}>
                          Clear filters
                        </button>
                      </div>
                    )}
                    {sections.map(({ name, entries }) => (
                      <section
                        key={name}
                        className="icon-section"
                        aria-label={name + " collection"}
                      >
                        <div className="section-cap">
                          <h3>{name}</h3>
                          <span>{entries.length}</span>
                        </div>
                        <div
                          className={
                            "grid " +
                            (isMotion ? "motion" : "") +
                            (compact ? " compact" : "")
                          }
                        >
                          {entries.map((i) => (
                            <Card
                              key={i.name}
                              item={i}
                              open={() => inspect(i)}
                              pinned={pins.includes(i.name)}
                              toggle={() => toggle(i.name)}
                              opt={opt}
                              motion={isMotion}
                              run={run}
                            />
                          ))}
                        </div>
                      </section>
                    ))}
                    {!items.length && (
                      <div className="empty">
                        <Glyph n="Bookmark" size={40} />
                        <h2>
                          {saved && !pins.length
                            ? "No saved icons yet"
                            : "No matches"}
                        </h2>
                        <p>
                          {saved && !pins.length
                            ? "Select the bookmark on an icon to keep it in this browser."
                            : "Try another search or clear your filters."}
                        </p>
                        <button className="outline" onClick={clear}>
                          Show all
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          ) : page === "docs" ? (
            <Docs Copy={Copy} />
          ) : page === "journal" ? (
            <Journal key={location.hash} />
          ) : (
            <Interactions />
          )}
        </main>
      )}
      <Footer />
      {active && (
        <Inspector
          canStep={items.length > 1}
          step={(dir) =>
            inspect(
              items[
                (Math.max(items.indexOf(active), 0) + dir + items.length) %
                  items.length
              ],
            )
          }
          item={active}
          initial={isMotion}
          opt={opt}
          update={update}
          close={() => inspect(null)}
          pinned={pins.includes(active.name)}
          toggle={() => toggle(active.name)}
        />
      )}
    </>
  );
}
const favicon = document.createElement("link");
favicon.rel = "icon";
favicon.href = logo;
document.head.append(favicon);
createRoot(document.getElementById("root")!).render(<App />);
