"use client";

import { useState } from "react";
import {
  BellStateIcon,
  BookmarkStateIcon,
  ChevronStateIcon,
  CopyStateIcon,
  DownloadStateIcon,
  ExpandStateIcon,
  EyeStateIcon,
  LikeStateIcon,
  LockStateIcon,
  MenuStateIcon,
  PlayStateIcon,
  SortStateIcon,
  StarStateIcon,
  SyncStateIcon,
  ThemeStateIcon,
  VolumeStateIcon,
} from "pip-and-pixel";
import { CopyButton } from "./CopyButton";

type DemoKey =
  | "download"
  | "copy"
  | "lock"
  | "eye"
  | "theme"
  | "play"
  | "like"
  | "bookmark"
  | "volume"
  | "menu"
  | "chevron"
  | "bell"
  | "expand"
  | "star"
  | "sort"
  | "sync";

export function StatefulShowcase() {
  const [copy, setCopy] = useState<"idle" | "done">("idle");
  const [dl, setDl] = useState<"idle" | "loading" | "done">("idle");
  const [lock, setLock] = useState<"locked" | "open">("locked");
  const [eye, setEye] = useState<"show" | "hide">("show");
  const [play, setPlay] = useState<"play" | "pause">("play");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [like, setLike] = useState<"idle" | "liked">("idle");
  const [save, setSave] = useState<"idle" | "saved">("idle");
  const [vol, setVol] = useState<"on" | "muted">("on");
  const [menu, setMenu] = useState<"closed" | "open">("closed");
  const [chev, setChev] = useState<"collapsed" | "expanded">("collapsed");
  const [bell, setBell] = useState<"active" | "muted">("active");
  const [exp, setExp] = useState<"normal" | "expanded">("normal");
  const [star, setStar] = useState<"idle" | "starred">("idle");
  const [sort, setSort] = useState<"asc" | "desc">("asc");
  const [sync, setSync] = useState<"idle" | "syncing" | "done">("idle");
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
        setDl((s) =>
          s === "idle" ? "loading" : s === "loading" ? "done" : "idle",
        ),
      icon: <DownloadStateIcon size={26} state={dl} />,
    },
    {
      key: "copy",
      name: "CopyStateIcon",
      state: copy,
      tint: "#dcecff",
      snippet: `<CopyStateIcon state="${copy}" />`,
      onClick: () => setCopy((s) => (s === "idle" ? "done" : "idle")),
      icon: <CopyStateIcon size={26} state={copy} />,
    },
    {
      key: "lock",
      name: "LockStateIcon",
      state: lock,
      tint: "#e7e1ff",
      snippet: `<LockStateIcon state="${lock}" />`,
      onClick: () => setLock((s) => (s === "locked" ? "open" : "locked")),
      icon: <LockStateIcon size={26} state={lock} />,
    },
    {
      key: "eye",
      name: "EyeStateIcon",
      state: eye,
      tint: "#dcecff",
      snippet: `<EyeStateIcon state="${eye}" />`,
      onClick: () => setEye((s) => (s === "show" ? "hide" : "show")),
      icon: <EyeStateIcon size={26} state={eye} />,
    },
    {
      key: "theme",
      name: "ThemeStateIcon",
      state: theme,
      tint: "#ffedb8",
      snippet: `<ThemeStateIcon state="${theme}" />`,
      onClick: () => setTheme((s) => (s === "light" ? "dark" : "light")),
      icon: <ThemeStateIcon size={26} state={theme} />,
    },
    {
      key: "play",
      name: "PlayStateIcon",
      state: play,
      tint: "#ddf2dd",
      snippet: `<PlayStateIcon state="${play}" />`,
      onClick: () => setPlay((s) => (s === "play" ? "pause" : "play")),
      icon: <PlayStateIcon size={26} state={play} />,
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
          size={26}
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
          size={26}
          state={save}
          color={save === "saved" ? "#2553d4" : "currentColor"}
        />
      ),
    },
    {
      key: "volume",
      name: "VolumeStateIcon",
      state: vol,
      tint: "#e7e1ff",
      snippet: `<VolumeStateIcon state="${vol}" />`,
      onClick: () => setVol((s) => (s === "on" ? "muted" : "on")),
      icon: <VolumeStateIcon size={26} state={vol} />,
    },
    {
      key: "menu",
      name: "MenuStateIcon",
      state: menu,
      tint: "#dcecff",
      snippet: `<MenuStateIcon state="${menu}" />`,
      onClick: () => setMenu((s) => (s === "closed" ? "open" : "closed")),
      icon: <MenuStateIcon size={26} state={menu} />,
    },
    {
      key: "chevron",
      name: "ChevronStateIcon",
      state: chev,
      tint: "#f2f1ec",
      snippet: `<ChevronStateIcon state="${chev}" />`,
      onClick: () =>
        setChev((s) => (s === "collapsed" ? "expanded" : "collapsed")),
      icon: <ChevronStateIcon size={26} state={chev} />,
    },
    {
      key: "bell",
      name: "BellStateIcon",
      state: bell,
      tint: "#e7e1ff",
      snippet: `<BellStateIcon state="${bell}" />`,
      onClick: () => setBell((s) => (s === "active" ? "muted" : "active")),
      icon: <BellStateIcon size={26} state={bell} />,
    },
    {
      key: "expand",
      name: "ExpandStateIcon",
      state: exp,
      tint: "#ddf2dd",
      snippet: `<ExpandStateIcon state="${exp}" />`,
      onClick: () => setExp((s) => (s === "normal" ? "expanded" : "normal")),
      icon: <ExpandStateIcon size={26} state={exp} />,
    },
    {
      key: "star",
      name: "StarStateIcon",
      state: star,
      tint: "#ffedb8",
      snippet: `<StarStateIcon state="${star}" />`,
      onClick: () => setStar((s) => (s === "idle" ? "starred" : "idle")),
      icon: (
        <StarStateIcon
          size={26}
          state={star}
          color={star === "starred" ? "#d97706" : "currentColor"}
        />
      ),
    },
    {
      key: "sort",
      name: "SortStateIcon",
      state: sort,
      tint: "#dcecff",
      snippet: `<SortStateIcon state="${sort}" />`,
      onClick: () => setSort((s) => (s === "asc" ? "desc" : "asc")),
      icon: <SortStateIcon size={26} state={sort} />,
    },
    {
      key: "sync",
      name: "SyncStateIcon",
      state: sync,
      tint: "#ddf2dd",
      snippet: `<SyncStateIcon state="${sync}" />`,
      onClick: () =>
        setSync((s) =>
          s === "idle" ? "syncing" : s === "syncing" ? "done" : "idle",
        ),
      icon: <SyncStateIcon size={26} state={sync} />,
    },
  ];

  const [expanded, expand] = useState(false);
  const current = items.find((i) => i.key === active) ?? items[0];
  const fullCode = `import { ${current.name} } from "pip-and-pixel";\n\n${current.snippet}`;

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 10,
        }}
      >
        {items.slice(0, expanded ? items.length : 4).map((item) => (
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
              gap: 12,
              padding: "10px 12px",
              borderRadius: 12,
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
                width: 44,
                height: 44,
                borderRadius: 10,
                backgroundColor: `color-mix(in oklab, ${item.tint} var(--chip-tint, 100%), var(--surface))`,
                color: "var(--ink)",
                display: "grid",
                placeItems: "center",
                flex: "none",
              }}
            >
              {item.icon}
            </span>
            <span
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 3,
                minWidth: 0,
              }}
            >
              <strong style={{ fontSize: "0.82rem", color: "var(--ink)" }}>
                {item.name}
              </strong>
              <code
                style={{
                  fontSize: "0.7rem",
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

      <button
        className="show-states"
        aria-expanded={expanded}
        onClick={() => {
          if (expanded) setActive("download");
          expand(!expanded);
        }}
      >
        {expanded ? "Show fewer" : "Explore all 16 components ↓"}
      </button>
      <div className="code-box">
        <div className="code-head">
          <span>Choose an icon to change its state</span>
          <CopyButton value={fullCode} label="Copy JSX" />
        </div>
        <pre>
          <code>{fullCode}</code>
        </pre>
      </div>
    </div>
  );
}
