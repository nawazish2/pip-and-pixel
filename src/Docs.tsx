import { useEffect, useState, type ComponentType } from "react";
import { list, lookup, jsx } from "./library";
import registry from "../registry.json";
import "./docs.css";

export const site = "https://forma-little-icons.knawazish153.chatgpt.site/";
const setup = `git clone https://github.com/nawazish2/pip-and-pixel.git
cd pip-and-pixel
npm ci
npm run test:mcp
npm run --silent mcp:config`;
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
  Agents: [
    "Agent prompt",
    "Choose an icon, then paste the prompt into a coding agent with web access. It can look up the drawing directly in the public registry.",
  ],
  MCP: [
    "Local MCP server",
    "Connect a coding assistant to the icon library over stdio. The server reads files from your checkout without an API key.",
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
export function example(name: string, mode: Mode, animated = false) {
  const item = lookup(name);
  const entry = registry.icons.find((i) => i.name === name)!;
  const useMotion =
    mode === "Motion" ||
    ((mode === "MCP" || mode === "Agents") && animated && !!entry.motion);
  const raw = useMotion ? item.motion! : item.raw;
  if (mode === "MCP") {
    const code = `Use the Pip & Pixel MCP tools. Call search_icons with ${JSON.stringify({ query: entry.id, motion: useMotion })}. Select the exact ID "${entry.id}" and check its metadata with inspect_icon.

Call get_icon with ${JSON.stringify({ id: entry.id, variant: useMotion ? "animated" : "static", size: 32, color: "#315de1" })}.

Show the returned SVG beside the text "${name}" in an HTML preview. Preserve the viewBox${useMotion ? " and reduced-motion styles" : ""}. Report the source path and reuse status.`;
    return { item, entry, raw, code };
  }
  if (mode === "Agents") {
    const path = useMotion ? entry.motion!.svg : entry.svg;
    const code = `Read ${site}registry.json and find the exact icon ID "${entry.id}". Resolve its ${useMotion ? "motion.svg" : "svg"} field relative to the registry URL. Verify the path is ${path} and fetch that file.

Show a standalone HTML preview of the ${useMotion ? "animated" : "static"} icon next to the text "${name}". Use the original SVG at 24 × 24 with currentColor and aria-hidden="true".${useMotion ? " Keep the reduced-motion CSS." : ""}

Report the registry version, source URL and reuse status. If the file is unavailable, say so and stop.`;
    return { item, entry, raw, code };
  }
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
  section = "docs",
}: {
  Copy: ComponentType<{ value: string; label: string }>;
  section?: "docs" | "mcp";
}) {
  const tabs: Mode[] =
    section === "mcp" ? ["MCP", "Agents"] : ["HTML", "React", "Motion", "Registry"];
  const [mode, setMode] = useState<Mode>(() => {
    if (section === "mcp") return location.hash === "#agents" ? "Agents" : "MCP";
    return "HTML";
  });
  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    function sync() {
      if (section === "mcp") {
        setMode(location.hash === "#agents" ? "Agents" : "MCP");
      } else {
        setMode((prev) => (tabs.includes(prev) ? prev : "HTML"));
      }
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [section]);
  const [name, select] = useState("Heart");
  const [run, replay] = useState(0);
  const prompt = mode === "Agents" || mode === "MCP";
  const { item, entry, raw, code } = example(name, mode, animated);
  return (
    <article className="docs">
      <div className="modes" role="group" aria-label="Example format">
        {tabs.map((m) => (
          <button
            key={m}
            aria-pressed={mode === m}
            onClick={() => {
              if (m === "Motion" && !item.motion) select("Heart");
              const hash =
                m === "MCP" ? "#mcp" : m === "Agents" ? "#agents" : "#docs";
              if (location.hash !== hash) history.pushState(null, "", hash);
              setMode(m);
            }}
          >
            {m === "MCP" ? "Local MCP server" : m === "Agents" ? "Agentic registry" : m}
          </button>
        ))}
      </div>
      {section === "mcp" && (
        <div className="mcp-tools-grid">
          <div className="mcp-tool-card">
            <code>search_icons</code>
            <p>Filter all 50 icons by keyword, category, or animated capability.</p>
          </div>
          <div className="mcp-tool-card">
            <code>inspect_icon</code>
            <p>Read exact ID, viewBox, source paths, and motion metadata.</p>
          </div>
          <div className="mcp-tool-card">
            <code>get_icon</code>
            <p>Return static or animated SVG tuned to custom size, stroke, and color.</p>
          </div>
        </div>
      )}
      {mode === "MCP" && (
        <section className="recipe install">
          <div className="sample">
            <h2>Connect over stdio</h2>
            <p>
              Use Node.js 22.12+ or 24+. Run these commands in a terminal. If
              you already have the source, run the last three from the project
              root.
            </p>
            <p>
              Merge the generated entry into your client’s{" "}
              <code>mcpServers</code> settings, or enter the command and
              arguments separately. Reload your client and try the prompt below.
            </p>
            <a
              className="link"
              href="https://github.com/nawazish2/pip-and-pixel/blob/main/mcp/README.md"
            >
              Tool reference ↗
            </a>
          </div>
          <div className="snippet">
            <div>
              <strong>Terminal</strong>
              <Copy value={setup} label="Copy setup" />
            </div>
            <pre>
              <code>{setup}</code>
            </pre>
          </div>
        </section>
      )}
      <section className="recipe">
        <div className="sample">
          <h2>{guides[mode][0]}</h2>
          <p>{guides[mode][1]}</p>
          <label>
            Example icon
            <select
              value={name}
              onChange={(e) => {
                select(e.target.value);
                setAnimated(false);
              }}
            >
              {choices
                .filter((i) => mode !== "Motion" || i.motion)
                .map((i) => (
                  <option key={i.name}>{i.name}</option>
                ))}
            </select>
          </label>
          {prompt && (
            <div className="agent-tools">
              {entry.motion ? (
                <div
                  className="switch"
                  role="group"
                  aria-label="Requested variant"
                >
                  {["Static", "Animated"].map((label, i) => (
                    <button
                      key={label}
                      aria-pressed={animated === !!i}
                      onClick={() => setAnimated(!!i)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              ) : (
                <strong>Static only</strong>
              )}
              {mode === "MCP" ? (
                <a href="https://github.com/nawazish2/pip-and-pixel">
                  Source ↗
                </a>
              ) : (
                <a href={site + "llms.txt"}>llms.txt ↗</a>
              )}
            </div>
          )}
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
              {prompt
                ? "Prompt"
                : mode === "Registry"
                  ? "find.mjs"
                  : mode === "React"
                    ? componentName(name) + ".jsx"
                    : entry.id + ".html"}
            </strong>
            <Copy
              key={code}
              value={code}
              label={prompt ? "Copy prompt" : "Copy code"}
            />
          </div>
          {prompt ? (
            <div className="agent-copy">
              <p>{code}</p>
              <a href={site + "registry.json"}>registry.json ↗</a>
              <a
                href={
                  site +
                  (animated && entry.motion ? entry.motion.svg : entry.svg)
                }
              >
                Source SVG ↗
              </a>
            </div>
          ) : (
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
          )}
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
            <a href={site + "registry.json"}>JSON registry</a>. Paths are
            relative to that file. Reuse terms are still pending.
          </p>
        </section>
      </div>
    </article>
  );
}
