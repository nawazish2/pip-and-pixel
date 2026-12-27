"use client";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, Sun, Moon, ArrowRight, Sliders, Copy } from "pip-and-pixel";
import { registry, getIconComponent } from "@/lib/catalog";
import { useCollection } from "./Collection";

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
  function open() {
    if (dialog.current?.open) {
      dialog.current.close();
      return;
    }
    setQuery("");
    setIndex(0);
    notify("");
    dialog.current?.showModal();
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
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  const term = query.trim().toLowerCase();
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
        title.toLowerCase().includes(term) || target === "/" + term || target === term,
    )
    .map(([title, target]) => ({
      title,
      target,
      group: "Action",
      Icon:
        target === "copy" ? Copy : target === "/studio" ? Sliders : ArrowRight,
    }));
  const icons = registry.icons
    .filter((i) =>
      term
        ? [i.name, i.id, i.category, ...i.keywords]
            .join(" ")
            .toLowerCase()
            .includes(term)
        : shelf.recent.includes(i.id),
    )
    .sort((a, b) =>
      term
        ? Number(b.name.toLowerCase().startsWith(term)) -
          Number(a.name.toLowerCase().startsWith(term))
        : shelf.recent.indexOf(a.id) - shelf.recent.indexOf(b.id),
    )
    .slice(0, term ? 100 : 4)
    .map((i) => ({
      title: i.name,
      group: term ? "Icon" : "Recent",
      target: "/studio?icon=" + i.id,
      Icon: getIconComponent(i.name),
    }));
  const rows = [...icons, ...actions];
  if (term) {
    const rank = (r: (typeof rows)[number]) =>
      r.title.toLowerCase() === term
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
  async function run(target: string) {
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
        aria-label="Search commands and icons"
        aria-keyshortcuts="Meta+K Control+K"
        onClick={open}
      >
        <Search size={18} />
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
              placeholder="Search icons and commands…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIndex(0);
                notify("");
                document.getElementById("options")?.scrollTo(0, 0);
              }}
              onKeyDown={(e) => {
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
                  setIndex(n);
                  document
                    .getElementById("option-" + n)
                    ?.scrollIntoView({ block: "nearest" });
                }
              }}
            />
            <button onClick={() => dialog.current?.close()}>Esc</button>
          </div>
          <div id="options" role="listbox" aria-label="Results">
            {rows.map(({ title, group, target, Icon }, i) => (
              <button
                type="button"
                tabIndex={-1}
                role="option"
                aria-selected={index === i}
                key={target}
                id={"option-" + i}
                onMouseMove={() => setIndex(i)}
                onClick={() => run(target)}
              >
                <Icon size={20} />
                {title}
                <small>{group}</small>
              </button>
            ))}
            {!rows.length && <p>No matches. Try “bell” or “studio”.</p>}
          </div>
          <div className="command-hint" role="status">
            {feedback || "↑ ↓  Navigate　 ↵  Select　 Esc  Close"}
          </div>
        </div>
      </dialog>
    </>
  );
}
