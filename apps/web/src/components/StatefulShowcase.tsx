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
  Refresh,
  SortStateIcon,
  StarStateIcon,
  SyncStateIcon,
  ThemeStateIcon,
  VolumeStateIcon,
} from "pip-and-pixel";
import { CopyButton } from "./CopyButton";

const SITE = "https://pip-and-pixel.vercel.app";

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
  const [codeTab, setCodeTab] = useState<"react" | "shadcn">("react");

  function cycleAll() {
    setDl((s) => (s === "idle" ? "loading" : s === "loading" ? "done" : "idle"));
    setCopy((s) => (s === "idle" ? "done" : "idle"));
    setLock((s) => (s === "locked" ? "open" : "locked"));
    setEye((s) => (s === "show" ? "hide" : "show"));
    setTheme((s) => (s === "light" ? "dark" : "light"));
    setPlay((s) => (s === "play" ? "pause" : "play"));
    setLike((s) => (s === "idle" ? "liked" : "idle"));
    setSave((s) => (s === "idle" ? "saved" : "idle"));
    setVol((s) => (s === "on" ? "muted" : "on"));
    setMenu((s) => (s === "closed" ? "open" : "closed"));
    setChev((s) => (s === "collapsed" ? "expanded" : "collapsed"));
    setBell((s) => (s === "active" ? "muted" : "active"));
    setExp((s) => (s === "normal" ? "expanded" : "normal"));
    setStar((s) => (s === "idle" ? "starred" : "idle"));
    setSort((s) => (s === "asc" ? "desc" : "asc"));
    setSync((s) => (s === "idle" ? "syncing" : s === "syncing" ? "done" : "idle"));
  }

  const items: {
    key: DemoKey;
    slug: string;
    name: string;
    state: string;
    tint: string;
    snippet: string;
    onClick: () => void;
    icon: React.ReactNode;
  }[] = [
    {
      key: "download",
      slug: "download-state-icon",
      name: "DownloadStateIcon",
      state: dl,
      tint: "#ddf2dd",
      snippet: `<DownloadStateIcon state="${dl}" />`,
      onClick: () =>
        setDl((s) =>
          s === "idle" ? "loading" : s === "loading" ? "done" : "idle",
        ),
      icon: <DownloadStateIcon size={24} state={dl} />,
    },
    {
      key: "copy",
      slug: "copy-state-icon",
      name: "CopyStateIcon",
      state: copy,
      tint: "#dcecff",
      snippet: `<CopyStateIcon state="${copy}" />`,
      onClick: () => setCopy((s) => (s === "idle" ? "done" : "idle")),
      icon: <CopyStateIcon size={24} state={copy} />,
    },
    {
      key: "lock",
      slug: "lock-state-icon",
      name: "LockStateIcon",
      state: lock,
      tint: "#e7e1ff",
      snippet: `<LockStateIcon state="${lock}" />`,
      onClick: () => setLock((s) => (s === "locked" ? "open" : "locked")),
      icon: <LockStateIcon size={24} state={lock} />,
    },
    {
      key: "eye",
      slug: "eye-state-icon",
      name: "EyeStateIcon",
      state: eye,
      tint: "#dcecff",
      snippet: `<EyeStateIcon state="${eye}" />`,
      onClick: () => setEye((s) => (s === "show" ? "hide" : "show")),
      icon: <EyeStateIcon size={24} state={eye} />,
    },
    {
      key: "theme",
      slug: "theme-state-icon",
      name: "ThemeStateIcon",
      state: theme,
      tint: "#ffedb8",
      snippet: `<ThemeStateIcon state="${theme}" />`,
      onClick: () => setTheme((s) => (s === "light" ? "dark" : "light")),
      icon: <ThemeStateIcon size={24} state={theme} />,
    },
    {
      key: "play",
      slug: "play-state-icon",
      name: "PlayStateIcon",
      state: play,
      tint: "#ddf2dd",
      snippet: `<PlayStateIcon state="${play}" />`,
      onClick: () => setPlay((s) => (s === "play" ? "pause" : "play")),
      icon: <PlayStateIcon size={24} state={play} />,
    },
    {
      key: "like",
      slug: "like-state-icon",
      name: "LikeStateIcon",
      state: like,
      tint: "#ffe3e1",
      snippet: `<LikeStateIcon state="${like}" />`,
      onClick: () => setLike((s) => (s === "idle" ? "liked" : "idle")),
      icon: (
        <LikeStateIcon
          size={24}
          state={like}
          color={like === "liked" ? "#be123c" : "currentColor"}
        />
      ),
    },
    {
      key: "bookmark",
      slug: "bookmark-state-icon",
      name: "BookmarkStateIcon",
      state: save,
      tint: "#ffedb8",
      snippet: `<BookmarkStateIcon state="${save}" />`,
      onClick: () => setSave((s) => (s === "idle" ? "saved" : "idle")),
      icon: (
        <BookmarkStateIcon
          size={24}
          state={save}
          color={save === "saved" ? "#2553d4" : "currentColor"}
        />
      ),
    },
    {
      key: "volume",
      slug: "volume-state-icon",
      name: "VolumeStateIcon",
      state: vol,
      tint: "#e7e1ff",
      snippet: `<VolumeStateIcon state="${vol}" />`,
      onClick: () => setVol((s) => (s === "on" ? "muted" : "on")),
      icon: <VolumeStateIcon size={24} state={vol} />,
    },
    {
      key: "menu",
      slug: "menu-state-icon",
      name: "MenuStateIcon",
      state: menu,
      tint: "#dcecff",
      snippet: `<MenuStateIcon state="${menu}" />`,
      onClick: () => setMenu((s) => (s === "closed" ? "open" : "closed")),
      icon: <MenuStateIcon size={24} state={menu} />,
    },
    {
      key: "chevron",
      slug: "chevron-state-icon",
      name: "ChevronStateIcon",
      state: chev,
      tint: "#f2f1ec",
      snippet: `<ChevronStateIcon state="${chev}" />`,
      onClick: () =>
        setChev((s) => (s === "collapsed" ? "expanded" : "collapsed")),
      icon: <ChevronStateIcon size={24} state={chev} />,
    },
    {
      key: "bell",
      slug: "bell-state-icon",
      name: "BellStateIcon",
      state: bell,
      tint: "#e7e1ff",
      snippet: `<BellStateIcon state="${bell}" />`,
      onClick: () => setBell((s) => (s === "active" ? "muted" : "active")),
      icon: <BellStateIcon size={24} state={bell} />,
    },
    {
      key: "expand",
      slug: "expand-state-icon",
      name: "ExpandStateIcon",
      state: exp,
      tint: "#ddf2dd",
      snippet: `<ExpandStateIcon state="${exp}" />`,
      onClick: () => setExp((s) => (s === "normal" ? "expanded" : "normal")),
      icon: <ExpandStateIcon size={24} state={exp} />,
    },
    {
      key: "star",
      slug: "star-state-icon",
      name: "StarStateIcon",
      state: star,
      tint: "#ffedb8",
      snippet: `<StarStateIcon state="${star}" />`,
      onClick: () => setStar((s) => (s === "idle" ? "starred" : "idle")),
      icon: (
        <StarStateIcon
          size={24}
          state={star}
          color={star === "starred" ? "#d97706" : "currentColor"}
        />
      ),
    },
    {
      key: "sort",
      slug: "sort-state-icon",
      name: "SortStateIcon",
      state: sort,
      tint: "#dcecff",
      snippet: `<SortStateIcon state="${sort}" />`,
      onClick: () => setSort((s) => (s === "asc" ? "desc" : "asc")),
      icon: <SortStateIcon size={24} state={sort} />,
    },
    {
      key: "sync",
      slug: "sync-state-icon",
      name: "SyncStateIcon",
      state: sync,
      tint: "#ddf2dd",
      snippet: `<SyncStateIcon state="${sync}" />`,
      onClick: () =>
        setSync((s) =>
          s === "idle" ? "syncing" : s === "syncing" ? "done" : "idle",
        ),
      icon: <SyncStateIcon size={24} state={sync} />,
    },
  ];

  const current = items.find((i) => i.key === active) ?? items[0];
  const fullCode = `import { ${current.name} } from "pip-and-pixel";\n\n${current.snippet}`;
  const shadcnCode = `npx shadcn@latest add ${SITE}/r/${current.slug}.json`;
  const displayedCode = codeTab === "react" ? fullCode : shadcnCode;

  return (
    <div className="bezel-tray">
      <div className="bezel-core">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            padding: "14px 16px 0",
            flexWrap: "wrap",
          }}
        >
          <small style={{ color: "var(--muted)", fontSize: "0.8rem" }}>
            Select an icon to try its next state.
          </small>
          <button
            type="button"
            className="btn-outline"
            style={{ minHeight: 32, padding: "0 12px", fontSize: "0.78rem", borderRadius: 999 }}
            onClick={cycleAll}
          >
            <Refresh size={14} />
            Change all
          </button>
        </div>

        <div className="stateful-pad-grid">
          {items.map((item) => (
            <button
              key={item.key}
              type="button"
              className="stateful-key"
              data-selected={active === item.key || undefined}
              onClick={() => {
                setActive(item.key);
                item.onClick();
              }}
            >
              <span
                className="stateful-key-swatch"
                style={{
                  backgroundColor: `color-mix(in oklab, ${item.tint} var(--chip-tint, 100%), var(--surface))`,
                }}
              >
                {item.icon}
              </span>
              <span className="stateful-key-meta">
                <strong>{item.name}</strong>
                <code>state=&quot;{item.state}&quot;</code>
              </span>
            </button>
          ))}
        </div>

        <div className="stateful-footer-bar">
          <div className="code-box">
            <div className="code-head">
              <div className="segmented" role="group" aria-label="Stateful snippet format">
                <button
                  type="button"
                  aria-pressed={codeTab === "react"}
                  onClick={() => setCodeTab("react")}
                >
                  React JSX
                </button>
                <button
                  type="button"
                  aria-pressed={codeTab === "shadcn"}
                  onClick={() => setCodeTab("shadcn")}
                >
                  shadcn CLI
                </button>
              </div>
              <CopyButton
                value={displayedCode}
                label={codeTab === "react" ? "Copy JSX" : "Copy CLI"}
              />
            </div>
            <pre>
              <code>{displayedCode}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
