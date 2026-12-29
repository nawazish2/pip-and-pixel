"use client";
import { useCallback, useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, Sun, Moon, ArrowRight, Sliders, Copy } from "pip-and-pixel";
import {
  registry,
  matchesIcon,
  getIconComponent,
  toPascal,
  type RegistryIcon,
} from "@/lib/catalog";
import { useCollection } from "./Collection";

import { CopyButton } from "./CopyButton";

function QuickPreview({ icon }: { icon: RegistryIcon }) {
  const Icon = getIconComponent(icon.name);
  const component = toPascal(icon.name);
  const [svg, setSvg] = useState("");
  const capture = useCallback((node: HTMLSpanElement | null) => {
    if (node) setSvg(node.querySelector("svg")?.outerHTML ?? "");
  }, []);
  const [play, setPlay] = useState(0);
  return (
    <>
      <div className="proof">
        <span hidden ref={capture}>
          <Icon animated={!!icon.motion} />
        </span>
        <Icon key={play} size={76} animated={!!icon.motion} />
        {icon.motion && (
          <button
            type="button"
            aria-label="Replay animation"
            onClick={() => setPlay((p) => p + 1)}
          >
            ↻
          </button>
        )}
      </div>
      <div className="proof-name">
        <strong>{icon.name}</strong>
        <small>
          {icon.category}
          {icon.motion && " · Animated"}
        </small>
      </div>
      <div className="proof-actions">
        <CopyButton value={svg} label="Copy SVG" />
        <CopyButton
          value={
            "import { " +
            component +
            ' } from "pip-and-pixel";\n\n<' +
            component +
            (icon.motion ? " animated" : "") +
            " />"
          }
          label="Copy JSX"
        />
      </div>
    </>
  );
}

export function Commands() {
  const dialog = useRef<HTMLDialogElement>(null),
    field = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState(""),
    [index, setIndex] = useState(0),
    [night, setNight] = useState(false),
    [feedback, notify] = useState("");
  const router = useRouter();
  const { shelf } = useCollection();
  function toggle() {
    const next = !document.documentElement.hasAttribute("data-dark");
    document.documentElement.toggleAttribute("data-dark", next);
    setNight(next);
    window.dispatchEvent(new Event("pip-mode-change"));
    try {
      localStorage.setItem("pip-mode", next ? "dark" : "light");
    } catch {}
  }
  const [picker, setPicker] = useState(false);
  function open(pick = false) {
    setPicker(pick);
    if (dialog.current?.open) {
      dialog.current.close();
      return;
    }
    setQuery("");
    setIndex(0);
    notify("");
    dialog.current?.showModal();
    document.getElementById("options")?.scrollTo(0, 0);
    field.current?.focus();
  }
  useEffect(() => {
    setNight(document.documentElement.hasAttribute("data-dark"));
    function shortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!e.repeat) open();
      }
    }
    window.addEventListener("keydown", shortcut);
    const pick = () => open(true);
    window.addEventListener("pip-pick", pick);
    return () => {
      window.removeEventListener("keydown", shortcut);
      window.removeEventListener("pip-pick", pick);
    };
  }, []);
  const commandsOnly = !picker && query.trimStart().startsWith(">");
  const term = query.trim().toLowerCase().replace(/^>\s*/, "");
  const picks = [
    ...new Set([
      ...shelf.recent.slice(0, 3),
      ...shelf.saved.slice(0, 2),
      "happy-folder",
      "tiny-rocket",
      "coffee",
      "heart",
      "bot",
      "camera",
      "bookmark",
      "moon",
    ]),
  ].slice(0, 8);
  const actions = [
    ["Icon Studio", "/studio"],
    ["Browse icons", "/icons"],
    ["Motion gallery", "/motion"],
    ["Interactions", "/interactions"],
    ["Design notes", "/design"],
    ["Documentation and installation", "/docs"],
    ["MCP and agents", "/mcp"],
    ["Copy install command", "copy"],
    [night ? "Switch to light mode" : "Switch to dark mode", "theme"],
  ]
    .filter(
      ([title, target]) =>
        title.toLowerCase().includes(term) ||
        target === "/" + term ||
        target === term,
    )
    .map(([title, target]) => ({
      title,
      target,
      group: "Action",
      icon: undefined,
      Icon:
        target === "copy" ? Copy : target === "/studio" ? Sliders : ArrowRight,
    }));
  const icons = commandsOnly
    ? []
    : registry.icons
        .filter((i) => (term ? matchesIcon(i, term) : picks.includes(i.id)))
        .sort((a, b) =>
          term
            ? Number(b.name.toLowerCase().startsWith(term)) -
              Number(a.name.toLowerCase().startsWith(term))
            : picks.indexOf(a.id) - picks.indexOf(b.id),
        )

        .map((i) => ({
          title: i.name,
          icon: i,
          group: term
            ? ""
            : shelf.recent.includes(i.id)
              ? "Recent"
              : shelf.saved.includes(i.id)
                ? "Saved"
                : "",
          target: "/studio?icon=" + i.id,
          Icon: getIconComponent(i.name),
        }));
  const rows = picker ? icons : [...icons, ...actions];
  if (term) {
    const rank = (r: (typeof rows)[number]) =>
      r.title.toLowerCase() === term || r.icon?.id === term
        ? 0
        : r.target === "/" + term
          ? 1
          : r.title.toLowerCase().startsWith(term)
            ? 2
            : r.group === "Action"
              ? 3
              : 4;
    rows.sort((a, b) => rank(a) - rank(b));
  }
  const active = rows[index];
  async function run(target: string) {
    if (picker && active?.icon) {
      dialog.current?.close();
      window.dispatchEvent(
        new CustomEvent("pip-picked", { detail: active.icon }),
      );
      return;
    }
    if (target === "copy") {
      try {
        await navigator.clipboard.writeText("npm install pip-and-pixel");
        notify("Copied install command");
      } catch {
        notify("Copy manually: npm install pip-and-pixel");
      }
      return;
    }
    dialog.current?.close();
    if (target === "theme") toggle();
    else router.push(target);
  }
  return (
    <>
      <button
        className="nav-tool"
        aria-keyshortcuts="Meta+K Control+K"
        onClick={() => open()}
      >
        <Search size={18} />
        <span className="sr-only">Search commands and icons</span>
        <kbd>⌘ K</kbd>
      </button>
      <button
        className="nav-tool"
        onClick={toggle}
        aria-label={night ? "Switch to light mode" : "Switch to dark mode"}
        title="Toggle theme"
      >
        {night ? <Sun size={19} /> : <Moon size={19} />}
      </button>
      <dialog
        ref={dialog}
        className="commands"
        aria-label="Command palette"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <div className="query">
            <Search size={20} />
            <input
              ref={field}
              role="combobox"
              aria-label="Find a command or icon"
              aria-expanded="true"
              aria-controls="options"
              aria-activedescendant={
                rows.length ? "option-" + index : undefined
              }
              placeholder={
                picker
                  ? "Find an icon…"
                  : "Search icons or type > for commands…"
              }
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIndex(0);
                notify("");
                document.getElementById("options")?.scrollTo(0, 0);
              }}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing) return;
                if (e.key === "Enter" && rows[index]) {
                  e.preventDefault();
                  run(rows[index].target);
                }
                if (
                  rows.length &&
                  (e.key === "ArrowDown" || e.key === "ArrowUp")
                ) {
                  e.preventDefault();
                  const n =
                    (index + (e.key === "ArrowDown" ? 1 : -1) + rows.length) %
                    rows.length;
                  notify("");
                  setIndex(n);
                  document
                    .getElementById("option-" + n)
                    ?.scrollIntoView({ block: "nearest" });
                }
              }}
            />
            <button onClick={() => dialog.current?.close()}>Esc</button>
          </div>
          <div className="finder">
            <div id="options" role="listbox" aria-label="Results">
              {rows.map(({ title, group, target, Icon }, i) => (
                <button
                  type="button"
                  tabIndex={-1}
                  role="option"
                  aria-selected={index === i}
                  key={target}
                  id={"option-" + i}
                  onClick={() => {
                    if (!rows[i].icon || index === i) {
                      run(target);
                      return;
                    }
                    setIndex(i);
                    notify("");
                    field.current?.focus({ preventScroll: true });
                  }}
                >
                  <Icon size={20} />
                  {title}
                  <small>{group === "Action" ? "↗" : group}</small>
                </button>
              ))}
              {!rows.length && (
                <p>
                  No matches. Try{" "}
                  {commandsOnly ? "“docs”" : "“bell” or “heart”"}.
                </p>
              )}
            </div>
            {active && (
              <div className="result-preview">
                {active.icon ? (
                  <QuickPreview icon={active.icon} key={active.icon.id} />
                ) : (
                  <div className="command-summary">
                    <active.Icon size={36} />
                    <strong>{active.title}</strong>
                  </div>
                )}
                <button
                  className="btn-primary"
                  onClick={() => run(active.target)}
                >
                  {active.icon
                    ? picker
                      ? "Use in playground"
                      : "Open Studio"
                    : "Run command"}{" "}
                  <ArrowRight size={15} />
                </button>
              </div>
            )}
          </div>
          <div
            className="command-hint"
            data-feedback={feedback || undefined}
            role="status"
          >
            {feedback ||
              (!rows.length
                ? "No results"
                : "↑ ↓  Navigate　 ↵  Open　 Esc  Close")}
          </div>
        </div>
      </dialog>
    </>
  );
}
