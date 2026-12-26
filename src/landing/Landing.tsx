import { useEffect, useRef, useState, type ComponentType } from "react";
import { lookup, format, jsx, download, type Options } from "../library";
import pip from "./pip.svg?raw";
import pixel from "./pixel.svg?raw";
import park from "./park.svg?raw";
import flight from "./flight.svg?inline";
import flutter from "./flutter.svg?inline";
import "./landing.css";

const samples = [
  "Heart",
  "Home",
  "Coffee",
  "Camera",
  "Bookmark",
  "Plant",
  "Notification",
  "Moon",
  "Folder",
  "Search",
].map(lookup);

const motionShowcase = [
  { name: "Heart", note: "Double beat" },
  { name: "Notification", note: "Bell swing" },
  { name: "Coffee", note: "Rising steam" },
  { name: "Search", note: "Lens scan" },
  { name: "Camera", note: "Shutter blink" },
  { name: "Moon", note: "Twinkle orbit" },
].map((entry) => ({ ...entry, item: lookup(entry.name) }));

const mcpCmd = "npm run --silent mcp:config";

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={down ? { transform: "rotate(90deg)" } : undefined}
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

function Character({ name, src }: { name: string; src: string }) {
  const [jump, setJump] = useState(0);
  return (
    <button
      type="button"
      className={"runner " + name}
      aria-label={"Make " + name + " jump"}
      onClick={() => setJump(jump + 1)}
    >
      <span
        key={jump}
        className={jump ? "leap" : ""}
        dangerouslySetInnerHTML={{ __html: src }}
      />
    </button>
  );
}

export function Landing({
  opt,
  update,
  Controls,
  Copy,
}: {
  opt: Options;
  update: (o: Options) => void;
  Controls: ComponentType<{ opt: Options; update: (o: Options) => void }>;
  Copy: ComponentType<{ value: string; label: string }>;
}) {
  const play = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (location.hash === "#playground") play.current?.scrollIntoView();
  }, []);
  const [item, pick] = useState(samples[0]);
  const [motion, animate] = useState(true);
  const [run, replay] = useState(0);
  const [hover, show] = useState("");
  const [mode, setMode] = useState("SVG");
  const [motionRuns, setMotionRuns] = useState<Record<string, number>>({});
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copiedDemo, setCopiedDemo] = useState(false);

  const svg = format(item, opt, motion);
  const staticSvg = format(item, opt, false);

  const replayMotion = (name: string) =>
    setMotionRuns((prev) => ({ ...prev, [name]: (prev[name] || 0) + 1 }));

  return (
    <main className="landing">
      {/* 1. Hero */}
      <section className="frontispiece">
        <div
          className="scenery"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: park }}
        />
        <img className="plane" src={flight} alt="" />
        <img className="butterfly" src={flutter} alt="" />
        <Character name="Pip" src={pip} />
        <Character name="Pixel" src={pixel} />
        <div className="pitch">
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>50 SVGs · 13 animations · MCP ready</span>
          </div>
          <h1>
            Little icons.
            <br />
            Big <em>personality</em>
          </h1>
          <p>
            Handcrafted SVG icons with smooth motion. Tune size, stroke, and
            color, then copy clean SVG or JSX.
          </p>
          <div className="launch">
            <a href="#library">
              Browse icons <Arrow />
            </a>
            <a
              href="#playground"
              onClick={(e) => {
                e.preventDefault();
                if (location.hash !== "#playground")
                  history.pushState(null, "", "#playground");
                play.current?.focus({ preventScroll: true });
                play.current?.scrollIntoView({
                  behavior: matchMedia("(prefers-reduced-motion: reduce)")
                    .matches
                    ? "instant"
                    : "smooth",
                });
              }}
            >
              Try playground <Arrow down />
            </a>
          </div>
        </div>
      </section>

      {/* Spec strip */}
      <div className="spec-strip">
        <div className="shell spec-items">
          <span>
            <strong>50</strong> static SVGs
          </span>
          <span>
            <strong>13</strong> CSS animations
          </span>
          <span>
            <strong>24×24</strong> optical grid
          </span>
          <span>
            <strong>0</strong> runtime deps
          </span>
          <span>
            <strong>MCP</strong> stdio + llms.txt
          </span>
        </div>
      </div>

      {/* 2. Interactive SVG Playground */}
      <section className="workbench shell" aria-labelledby="playground">
        <div className="section-head">
          <div>
            <span className="section-kicker">Interactive SVG</span>
            <h2 ref={play} tabIndex={-1} id="playground">
              Icon playground
            </h2>
          </div>
          <a className="section-link" href="#library">
            Browse all 50 icons <Arrow />
          </a>
        </div>
        <div className="samples" role="group" aria-label="Choose a drawing">
          {samples.map((i) => (
            <button
              key={i.name}
              title={i.name}
              aria-label={i.name}
              aria-pressed={item === i}
              style={item === i ? { background: i.tint } : undefined}
              onPointerEnter={() => show(i.name)}
              onPointerLeave={() => show("")}
              onFocus={() => show(i.name)}
              onBlur={() => show("")}
              onClick={() => {
                pick(i);
                replay(run + 1);
              }}
            >
              <span
                aria-hidden="true"
                dangerouslySetInnerHTML={{
                  __html: hover === i.name ? i.motion! : i.raw,
                }}
              />
            </button>
          ))}
        </div>
        <div className="desk">
          <div className="drawing-board" style={{ backgroundColor: item.tint }}>
            <div className="board-top">
              <h3>{item.name}</h3>
              <div role="group" aria-label="Icon style">
                {["Static", "Animated"].map((m) => (
                  <button
                    key={m}
                    aria-pressed={motion === (m === "Animated")}
                    onClick={() => {
                      animate(m === "Animated");
                      replay(run + 1);
                    }}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <div
              className="mounted"
              key={item.name + run}
              aria-hidden="true"
              style={{ width: opt.size * 3, height: opt.size * 3 }}
              dangerouslySetInnerHTML={{ __html: svg }}
            />
            <div className="board-bottom">
              <span className="scale-readout">
                <span
                  className="actual-icon"
                  aria-hidden="true"
                  style={{
                    width: Math.min(opt.size, 24),
                    height: Math.min(opt.size, 24),
                  }}
                  dangerouslySetInnerHTML={{ __html: staticSvg }}
                />
                <span>{opt.size}px · 3× stage</span>
              </span>
              {motion && (
                <button onClick={() => replay(run + 1)}>
                  <svg
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <path d="M4 10a8 8 0 1 1 2 8M4 4v6h6" />
                  </svg>
                  Replay
                </button>
              )}
            </div>
          </div>
          <div className="exporter">
            <Controls opt={opt} update={update} />
            <div className="exports">
              <select
                aria-label="Code format"
                value={mode}
                onChange={(e) => setMode(e.target.value)}
              >
                <option>SVG</option>
                <option>JSX</option>
              </select>
              <Copy
                key={svg + mode}
                label={"Copy " + mode}
                value={mode === "SVG" ? svg : jsx(svg)}
              />
              <button
                className="filedown"
                aria-label="Download SVG"
                title="Download SVG"
                onClick={() =>
                  download(
                    item.name.toLowerCase() +
                      (motion ? "-animated" : "") +
                      ".svg",
                    svg,
                  )
                }
                dangerouslySetInnerHTML={{ __html: lookup("Download").raw }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. SVG Motion Section */}
      <section className="land-section motion-band" aria-labelledby="motion-sec">
        <div className="shell">
          <div className="section-head">
            <div>
              <span className="section-kicker">SVG motion</span>
              <h2 id="motion-sec">Pure CSS motion, zero JS overhead</h2>
              <p className="section-sub">
                Self-contained animated SVGs that play cleanly and respect{" "}
                <code>prefers-reduced-motion</code>. Click any tile to replay.
              </p>
            </div>
            <a className="section-link" href="#motion">
              Explore all 13 <Arrow />
            </a>
          </div>
          <div className="motion-showcase">
            {motionShowcase.map(({ name, note, item: mItem }) => (
              <button
                key={name}
                type="button"
                className="motion-card"
                onClick={() => replayMotion(name)}
                aria-label={`Replay ${name} animation`}
              >
                <div
                  className="motion-stage"
                  style={{ backgroundColor: mItem.tint || "#e9efff" }}
                >
                  <span
                    className="motion-glyph"
                    key={name + (motionRuns[name] || 0)}
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: mItem.motion! }}
                  />
                  <span className="replay-pill" aria-hidden="true">
                    ↻
                  </span>
                </div>
                <div className="motion-meta">
                  <strong>{name}</strong>
                  <span>{note}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Design System & Interactions Section */}
      <section className="land-section" aria-labelledby="design-sec">
        <div className="shell">
          <div className="section-head">
            <div>
              <span className="section-kicker">Design &amp; interactions</span>
              <h2 id="design-sec">Drawn on a strict optical grid</h2>
              <p className="section-sub">
                Consistent geometry across every icon, paired with ready-to-use
                interactive button patterns.
              </p>
            </div>
          </div>
          <div className="bento-two">
            <div className="bento-card">
              <div className="bento-visual grid-anatomy" aria-hidden="true">
                <div className="keyline-frame">
                  <svg className="keyline-guides" viewBox="0 0 96 96" fill="none">
                    <rect x="8" y="8" width="80" height="80" rx="8" stroke="rgba(37,83,212,0.22)" strokeDasharray="3 3" />
                    <circle cx="48" cy="48" r="36" stroke="rgba(37,83,212,0.18)" strokeDasharray="3 3" />
                    <path d="M48 0V96M0 48H96" stroke="rgba(37,83,212,0.12)" />
                  </svg>
                  <span
                    className="anatomy-icon"
                    dangerouslySetInnerHTML={{ __html: lookup("Compass").raw }}
                  />
                </div>
                <div className="anatomy-tags">
                  <code>24×24</code>
                  <code>1.75px</code>
                  <code>round</code>
                </div>
              </div>
              <div className="bento-body">
                <h3>Design notes</h3>
                <p>
                  Read how stroke weights, optical padding, and rounded
                  terminals keep all 50 drawings balanced next to UI text.
                </p>
                <a className="section-link" href="#journal">
                  Read design notes <Arrow />
                </a>
              </div>
            </div>

            <div className="bento-card">
              <div className="bento-visual micro-stage">
                <button
                  type="button"
                  className={"micro-pill" + (liked ? " is-liked" : "")}
                  onClick={() => setLiked((v) => !v)}
                >
                  <span
                    className="micro-ic"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: lookup("Heart").raw }}
                  />
                  {liked ? "Liked" : "Like"}
                </button>
                <button
                  type="button"
                  className={"micro-pill" + (saved ? " is-saved" : "")}
                  onClick={() => setSaved((v) => !v)}
                >
                  <span
                    className="micro-ic"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: lookup("Bookmark").raw }}
                  />
                  {saved ? "Saved" : "Save"}
                </button>
                <button
                  type="button"
                  className={"micro-pill" + (copiedDemo ? " is-copied" : "")}
                  onClick={() => {
                    setCopiedDemo(true);
                    setTimeout(() => setCopiedDemo(false), 1400);
                  }}
                >
                  <span
                    className="micro-ic"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{
                      __html: lookup(copiedDemo ? "Check" : "Copy").raw,
                    }}
                  />
                  {copiedDemo ? "Copied" : "Copy SVG"}
                </button>
              </div>
              <div className="bento-body">
                <h3>Button interactions</h3>
                <p>
                  Try working Like, Save, and Copy buttons with springy icon
                  feedback, then inspect or download their standalone HTML.
                </p>
                <a className="section-link" href="#interactions">
                  Open interactions <Arrow />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MCP, Agentic & Docs Section */}
      <section className="land-section" aria-labelledby="mcp-sec">
        <div className="shell">
          <div className="agentic-band">
            <div className="agentic-copy">
              <span className="agentic-badge">MCP &amp; Agentic</span>
              <h2 id="mcp-sec">Built for coding agents and local MCP</h2>
              <p>
                Connect your AI coding assistant directly to the library over
                local stdio without an API key, or point any web-enabled agent
                at <code>llms.txt</code> and <code>registry.json</code>.
              </p>
              <div className="agentic-actions">
                <a className="primary" href="#mcp">
                  Setup MCP server <Arrow />
                </a>
                <a className="agentic-ghost" href="#agents">
                  Agent prompts
                </a>
                <a className="agentic-ghost" href="#docs">
                  Developer docs
                </a>
              </div>
            </div>
            <div className="agentic-panel">
              <div className="agentic-terminal">
                <div className="term-bar">
                  <span>mcp-stdio</span>
                  <Copy value={mcpCmd} label="Copy command" />
                </div>
                <pre>
                  <code>
                    <span className="term-dim">$</span> {mcpCmd}
                    {"\n"}
                    <span className="term-ok">✓</span> search_icons{" "}
                    <span className="term-dim">
                      — query by keyword, category, motion
                    </span>
                    {"\n"}
                    <span className="term-ok">✓</span> inspect_icon{" "}
                    <span className="term-dim">
                      — read viewBox, paths &amp; metadata
                    </span>
                    {"\n"}
                    <span className="term-ok">✓</span> get_icon{" "}
                    <span className="term-dim">
                      — return tuned static or animated SVG
                    </span>
                  </code>
                </pre>
              </div>
              <div className="agentic-links">
                <a href="#docs">
                  <strong>HTML &amp; React</strong>
                  <span>Copy-paste components</span>
                </a>
                <a href="#mcp">
                  <strong>MCP stdio</strong>
                  <span>Zero-key local tools</span>
                </a>
                <a href="#agents">
                  <strong>llms.txt</strong>
                  <span>Public JSON registry</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
