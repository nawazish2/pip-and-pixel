import { useState, type ComponentType } from "react";
import { list, lookup, jsx } from "./library";
import registry from "../registry.json";
import "./docs.css";

const guides = {
  HTML: [
    "Inline SVG",
    "Paste the markup into an HTML page. The drawing inherits the surrounding text color.",
  ],
  React: [
    "React component",
    "Save the snippet as a .jsx file and render the exported component in your app. It needs no icon package.",
  ],
  Motion: [
    "Animated SVG",
    "Paste into HTML to play once on load. The drawing stays still when the viewer prefers reduced motion.",
  ],
  Registry: [
    "Registry lookup",
    "Download and unzip the library. Save this as find.mjs beside registry.json and run node find.mjs with Node.js 22 or newer.",
  ],
};
type Mode = keyof typeof guides;
const componentName = (name: string) =>
  name
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("") + "Icon";
const choices = [...list].sort((a, b) => a.name.localeCompare(b.name));
export function example(name: string, mode: Mode) {
  const item = lookup(name);
  const entry = registry.icons.find((i) => i.name === name)!;
  const raw = mode === "Motion" ? item.motion! : item.raw;
  const markup = raw
    .replace("<svg ", '<svg aria-hidden="true" ')
    .replace(" viewBox=", "\n  viewBox=")
    .replace(" stroke-width=", "\n  stroke-width=")
    .replaceAll("><", ">\n  <")
    .replace("  </svg>", "</svg>");
  const code =
    mode === "React"
      ? `export default function ${componentName(name)}() {
  return (
    ${jsx(markup).replaceAll("\n", "\n    ")}
  );
}`
      : mode === "Registry"
        ? `import { readFileSync } from "node:fs";

const data = readFileSync("registry.json", "utf8");
const { icons } = JSON.parse(data);
const icon = icons.find(i => i.id === "${entry.id}");

if (!icon) throw new Error("Icon not found");
console.log(icon.svg);
console.log(icon.motion?.svg ?? "Static only");`
        : markup;
  return { item, entry, raw, code };
}
export function Docs({
  Copy,
}: {
  Copy: ComponentType<{ value: string; label: string }>;
}) {
  const [mode, setMode] = useState<Mode>("HTML");
  const [name, select] = useState("Heart");
  const [run, replay] = useState(0);
  const { item, entry, raw, code } = example(name, mode);
  return (
    <article className="docs">
      <div className="modes" role="group" aria-label="Example format">
        {(Object.keys(guides) as Mode[]).map((m) => (
          <button
            key={m}
            aria-pressed={mode === m}
            onClick={() => {
              if (m === "Motion" && !item.motion) select("Heart");
              setMode(m);
            }}
          >
            {m}
          </button>
        ))}
      </div>
      <section className="recipe">
        <div className="sample">
          <h2>{guides[mode][0]}</h2>
          <p>{guides[mode][1]}</p>
          <label>
            Example icon
            <select value={name} onChange={(e) => select(e.target.value)}>
              {choices
                .filter((i) => mode !== "Motion" || i.motion)
                .map((i) => (
                  <option key={i.name}>{i.name}</option>
                ))}
            </select>
          </label>
          {mode === "Registry" ? (
            <div className="paths">
              <b>Expected output</b>
              <code>
                {entry.svg}
                <br />
                {entry.motion?.svg ?? "Static only"}
              </code>
            </div>
          ) : (
            <div
              className="drawing"
              style={{ backgroundColor: item.tint || "#e8f2ff" }}
            >
              <span
                key={name + mode + run}
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: raw }}
              />
              {mode === "Motion" && (
                <button onClick={() => replay(run + 1)}>↻ Replay</button>
              )}
            </div>
          )}
        </div>
        <div className="snippet">
          <div>
            <strong>
              {mode === "Registry"
                ? "find.mjs"
                : mode === "React"
                  ? componentName(name) + ".jsx"
                  : entry.id + ".html"}
            </strong>
            <Copy key={name + mode} value={code} label="Copy code" />
          </div>
          <pre tabIndex={0} aria-label="Example code">
            <code>
              {code
                .split(
                  /("[^\n"]*"|<\/?[\w-]+|(?<![\w-])(?:const|function|return|export|default|import|from|if|throw|new)\b)/g,
                )
                .map((part, i) =>
                  i % 2 ? (
                    <span
                      key={i}
                      className={
                        part.startsWith('"')
                          ? "string"
                          : part.startsWith("<")
                            ? "tag"
                            : "keyword"
                      }
                    >
                      {part}
                    </span>
                  ) : (
                    part
                  ),
                )}
            </code>
          </pre>
        </div>
      </section>
      <div className="guidance">
        <section>
          <h2>Accessible labels</h2>
          <p>
            The snippets hide decorative drawings from screen readers. Pair them
            with visible text or give an icon-only button a name like{" "}
            <code>aria-label="Favorite"</code>.
          </p>
        </section>
        <section>
          <h2>Size and color</h2>
          <p>
            Adjust width and height together. Keep the 24 × 24 viewBox. Set the
            parent’s CSS color or <a href="#library">customize an icon</a>{" "}
            before copying.
          </p>
        </section>
        <section>
          <h2>Project files</h2>
          <p>
            Download ZIP includes the SVGs and{" "}
            <a href="https://github.com/nawazish2/pip-and-pixel/blob/main/registry.json">
              JSON registry
            </a>
            . Paths are relative to that file. Reuse terms are still pending.
          </p>
        </section>
      </div>
    </article>
  );
}
