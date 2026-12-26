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
function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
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
  const svg = format(item, opt, motion);
  return (
    <main className="landing">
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
          <h1>
            Little icons.
            <br />
            Big{" "}
            <em>
              personality.
              <svg viewBox="0 0 500 26" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M4 20C111-2 399-8 496 16Q501 21 489 20C356 7 169 10 6 25Q-4 25 4 20Z"
                />
              </svg>
            </em>
          </h1>
          <p>
            50 SVG icons and 13 animations. Adjust the details,
            <br className="wide-break" /> then copy the SVG or JSX.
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
              Try it out <Arrow down />
            </a>
          </div>
        </div>
      </section>
      <section className="workbench shell" aria-labelledby="playground">
        <div className="bench-heading">
          <h2 ref={play} tabIndex={-1} id="playground">
            Icon playground
          </h2>
          <a href="#library">
            View all 50 <Arrow />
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
              <span>3× preview</span>
              {motion && (
                <button onClick={() => replay(run + 1)}>
                  <svg
                    width="16"
                    height="16"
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
      <section className="handbook">
        <div className="shell chapters">
          <div>
            <h2>
              Inside the <em>workshop.</em>
            </h2>
            <p>
              See how the icons move, what happens on a click, and how to put
              them in your own interface.
            </p>
            <svg
              className="sketch"
              aria-hidden="true"
              viewBox="0 0 350 78"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                strokeDasharray="4 8"
                d="M4 53Q57-7 109 43T173 33T145 38Q156 76 246 43"
              />
              <g transform="translate(250 32) rotate(-15)">
                <path fill="#ffcd46" d="M0 13L22 3H93V25H22Z" />
                <path fill="#ffcfac" d="M0 13L22 3L19 10L22 14L19 19L22 25Z" />
                <path fill="#ff927e" d="M78 3H93Q106 14 93 25H78Z" />
                <path d="M72 3V25M22 14H71M7 10V16" />
              </g>
            </svg>
          </div>
          <div>
            {[
              [
                "motion",
                "Heart",
                "Motion studies",
                "13 animated SVGs with reduced-motion support.",
              ],
              [
                "interactions",
                "Bookmark",
                "Interactions",
                "Try the Like, Save, and Copy buttons.",
              ],
              [
                "docs",
                "Folder",
                "Developer guide",
                "Copy HTML and React examples or query the JSON registry.",
              ],
              [
                "mcp",
                "Layers",
                "Local MCP server",
                "Search and retrieve icons from a coding assistant.",
              ],
              [
                "journal",
                "Pen tool",
                "Design notes",
                "Explore stroke weight, optical size, and small details.",
              ],
            ].map(([key, icon, title, desc]) => (
              <a key={key} href={"#" + key}>
                <span
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: lookup(icon).raw }}
                />
                <div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
                <Arrow />
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
