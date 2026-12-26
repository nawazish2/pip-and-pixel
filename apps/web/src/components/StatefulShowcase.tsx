"use client";

import { useState } from "react";
import {
  BookmarkStateIcon,
  CopyStateIcon,
  DownloadStateIcon,
  EyeStateIcon,
  LikeStateIcon,
  LockStateIcon,
  PlayStateIcon,
  ThemeStateIcon,
} from "pip-and-pixel";
import { CopyButton } from "./CopyButton";

type DemoKey =
  | "copy"
  | "download"
  | "lock"
  | "eye"
  | "play"
  | "theme"
  | "like"
  | "bookmark";

export function StatefulShowcase() {
  const [copy, setCopy] = useState<"idle" | "done">("idle");
  const [dl, setDl] = useState<"idle" | "loading" | "done">("idle");
  const [lock, setLock] = useState<"locked" | "open">("locked");
  const [eye, setEye] = useState<"show" | "hide">("show");
  const [play, setPlay] = useState<"play" | "pause">("play");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [like, setLike] = useState<"idle" | "liked">("idle");
  const [save, setSave] = useState<"idle" | "saved">("idle");
  const [active, setActive] = useState<DemoKey>("download");

  const items: {
    key: DemoKey;
    name: string;
    state: string;
    tint: string;
    snippet: string;
    onClick: () => void;
    icon: React.ReactNode;
  }[] = [
    {
      key: "download",
      name: "DownloadStateIcon",
      state: dl,
      tint: "#ddf2dd",
      snippet: `<DownloadStateIcon state="${dl}" />`,
      onClick: () =>
        setDl((s) => (s === "idle" ? "loading" : s === "loading" ? "done" : "idle")),
      icon: <DownloadStateIcon size={28} state={dl} />,
    },
    {
      key: "copy",
      name: "CopyStateIcon",
      state: copy,
      tint: "#dcecff",
      snippet: `<CopyStateIcon state="${copy}" />`,
      onClick: () => setCopy((s) => (s === "idle" ? "done" : "idle")),
      icon: <CopyStateIcon size={28} state={copy} />,
    },
    {
      key: "lock",
      name: "LockStateIcon",
      state: lock,
      tint: "#e7e1ff",
      snippet: `<LockStateIcon state="${lock}" />`,
      onClick: () => setLock((s) => (s === "locked" ? "open" : "locked")),
      icon: <LockStateIcon size={28} state={lock} />,
    },
    {
      key: "eye",
      name: "EyeStateIcon",
      state: eye,
      tint: "#dcecff",
      snippet: `<EyeStateIcon state="${eye}" />`,
      onClick: () => setEye((s) => (s === "show" ? "hide" : "show")),
      icon: <EyeStateIcon size={28} state={eye} />,
    },
    {
      key: "theme",
      name: "ThemeStateIcon",
      state: theme,
      tint: "#ffedb8",
      snippet: `<ThemeStateIcon state="${theme}" />`,
      onClick: () => setTheme((s) => (s === "light" ? "dark" : "light")),
      icon: <ThemeStateIcon size={28} state={theme} />,
    },
    {
      key: "play",
      name: "PlayStateIcon",
      state: play,
      tint: "#ddf2dd",
      snippet: `<PlayStateIcon state="${play}" />`,
      onClick: () => setPlay((s) => (s === "play" ? "pause" : "play")),
      icon: <PlayStateIcon size={28} state={play} />,
    },
    {
      key: "like",
      name: "LikeStateIcon",
      state: like,
      tint: "#ffe3e1",
      snippet: `<LikeStateIcon state="${like}" />`,
      onClick: () => setLike((s) => (s === "idle" ? "liked" : "idle")),
      icon: (
        <LikeStateIcon
          size={28}
          state={like}
          color={like === "liked" ? "#be123c" : "currentColor"}
        />
      ),
    },
    {
      key: "bookmark",
      name: "BookmarkStateIcon",
      state: save,
      tint: "#ffedb8",
      snippet: `<BookmarkStateIcon state="${save}" />`,
      onClick: () => setSave((s) => (s === "idle" ? "saved" : "idle")),
      icon: (
        <BookmarkStateIcon
          size={28}
          state={save}
          color={save === "saved" ? "#2553d4" : "currentColor"}
        />
      ),
    },
  ];

  const current = items.find((i) => i.key === active) ?? items[0];
  const fullCode = `import { ${current.name} } from "pip-and-pixel";\n\n${current.snippet}`;

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 12,
        }}
      >
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => {
              setActive(item.key);
              item.onClick();
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "12px 14px",
              borderRadius: 14,
              background: "var(--surface)",
              border:
                active === item.key
                  ? "1px solid var(--blue)"
                  : "1px solid var(--line-strong)",
              boxShadow:
                active === item.key
                  ? "0 0 0 3px var(--wash)"
                  : "0 1px 2px rgba(15, 23, 42, 0.03)",
              cursor: "pointer",
              textAlign: "left",
            }}
          >
            <span
              style={{
                width: 48,
                height: 48,
                borderRadius: 10,
                backgroundColor: item.tint,
                display: "grid",
                placeItems: "center",
                flex: "none",
              }}
            >
              {item.icon}
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
              <strong style={{ fontSize: "0.84rem", color: "var(--ink)" }}>
                {item.name}
              </strong>
              <code
                style={{
                  fontSize: "0.72rem",
                  color: "var(--blue)",
                  background: "var(--wash)",
                  padding: "1px 6px",
                  borderRadius: 5,
                  width: "fit-content",
                }}
              >
                state=&quot;{item.state}&quot;
              </code>
            </span>
          </button>
        ))}
      </div>

      <div className="code-box">
        <div className="code-head">
          <span>Click any card above to cycle its UI state</span>
          <CopyButton value={fullCode} label="Copy JSX" />
        </div>
        <pre>
          <code>{fullCode}</code>
        </pre>
      </div>
    </div>
  );
}
