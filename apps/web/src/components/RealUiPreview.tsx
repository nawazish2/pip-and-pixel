"use client";
import { usePreviewTheme } from "@/lib/preview";

import { useState } from "react";
import {
  BellStateIcon,
  BookmarkStateIcon,
  CopyStateIcon,
  DownloadStateIcon,
  Folder,
  GitBranch,
  Home,
  Inbox,
  LikeStateIcon,
  PipProvider,
  Search,
  Settings,
  Terminal,
  ThemeStateIcon,
} from "pip-and-pixel";

export function RealUiPreview() {
  const [dark, setDark, pending] = usePreviewTheme();
  const [nav, setNav] = useState("Inbox");
  const [bell, setBell] = useState<"active" | "muted">("active");
  const [dl, setDl] = useState<"idle" | "loading" | "done">("idle");
  const [copied, setCopied] = useState<"idle" | "done">("idle");
  const [liked, setLiked] = useState<"idle" | "liked">("idle");
  const [saved, setSaved] = useState<"idle" | "saved">("idle");

  const bg = dark ? "#191e2a" : "#ffffff";
  const sidebarBg = dark ? "#131824" : "#f7f6f2";
  const surface = dark ? "#222938" : "#faf9f6";
  const border = dark ? "rgba(255,255,255,0.1)" : "rgba(15,23,42,0.09)";
  const ink = dark ? "#f8fafc" : "#0f172a";
  const muted = dark ? "#b5bfd2" : "#526075";

  const sidebarItems = [
    { label: "Home", Icon: Home },
    { label: "Inbox", Icon: Inbox },
    { label: "Projects", Icon: Folder },
    { label: "Deployments", Icon: GitBranch },
    { label: "Console", Icon: Terminal },
    { label: "Settings", Icon: Settings },
  ];

  return (
    <PipProvider size={16} strokeWidth={1.75} color={ink}>
      <div className="bezel-tray">
      <div
        data-preview-pending={pending || undefined} className="workspace"
        style={{
          borderRadius: 21,
          border: `1px solid ${border}`,
          background: bg,
          color: ink,
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: "200px minmax(0, 1fr)",
          minHeight: 292,
        }}
      >
        {/* Mini Sidebar */}
        <aside
          style={{
            background: sidebarBg,
            borderRight: `1px solid ${border}`,
            padding: 14,
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "4px 6px 12px",
              fontSize: "0.78rem",
              fontWeight: 600,
              color: muted,
            }}
          >
            <span>Workspace</span>
            <code style={{ fontSize: "0.68rem" }}>16px</code>
          </div>
          {sidebarItems.map(({ label, Icon }) => {
            const active = nav === label;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setNav(label)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "7px 9px",
                  borderRadius: 8,
                  border: 0,
                  cursor: "pointer",
                  fontSize: "0.82rem",
                  fontWeight: active ? 600 : 500,
                  background: active
                    ? dark
                      ? "rgba(59,130,246,0.18)"
                      : "rgba(37,83,212,0.09)"
                    : "transparent",
                  color: active ? (dark ? "#93c5fd" : "#2553d4") : muted,
                  textAlign: "left",
                }}
              >
                <Icon
                  color="currentColor"
                  animated={label === "Home"}
                  trigger="hover"
                />
                <span>{label}</span>
              </button>
            );
          })}
        </aside>

        {/* Mini Main Panel */}
        <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
          {/* Toolbar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
              padding: "12px 16px",
              borderBottom: `1px solid ${border}`,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "5px 10px",
                borderRadius: 8,
                background: surface,
                border: `1px solid ${border}`,
                fontSize: "0.78rem",
                color: muted,
              }}
            >
              <Search size={15} color={muted} />
              <span>Search {nav.toLowerCase()}...</span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <button
                type="button"
                aria-label="Toggle notifications"
                onClick={() =>
                  setBell((b) => (b === "active" ? "muted" : "active"))
                }
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  border: `1px solid ${border}`,
                  background: surface,
                  display: "grid",
                  placeItems: "center",
                  cursor: "pointer",
                }}
              >
                <BellStateIcon state={bell} />
              </button>
              <button
                type="button"
                aria-label="Toggle preview theme"
                onClick={() => setDark((d) => !d)}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  border: `1px solid ${border}`,
                  background: surface,
                  display: "grid",
                  placeItems: "center",
                  cursor: "pointer",
                }}
              >
                <ThemeStateIcon state={dark ? "dark" : "light"} />
              </button>
            </div>
          </div>

          {/* Sample Release Card */}
          <div
            style={{
              padding: 20,
              display: "grid",
              gap: 14,
              flex: 1,
              alignContent: "center",
            }}
          >
            <div
              style={{
                padding: 16,
                borderRadius: 12,
                background: surface,
                border: `1px solid ${border}`,
                display: "grid",
                gap: 12,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <div>
                  <strong style={{ fontSize: "0.9rem", color: ink }}>
                    Release v1.0 · {nav}
                  </strong>
                  <p
                    style={{ fontSize: "0.78rem", color: muted, marginTop: 2 }}
                  >
                    All buttons below use live stateful icons at 16px inside
                    PipProvider.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (dl !== "idle") return;
                    setDl("loading");
                    setTimeout(() => setDl("done"), 850);
                    setTimeout(() => setDl("idle"), 2200);
                  }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "6px 12px",
                    borderRadius: 8,
                    border: `1px solid ${border}`,
                    background: bg,
                    color: ink,
                    fontSize: "0.78rem",
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                >
                  <DownloadStateIcon state={dl} />
                  {dl === "idle"
                    ? "Export"
                    : dl === "loading"
                      ? "Building..."
                      : "Ready"}
                </button>
              </div>

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() =>
                    setLiked((v) => (v === "idle" ? "liked" : "idle"))
                  }
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "5px 10px",
                    borderRadius: 8,
                    border: `1px solid ${border}`,
                    background: bg,
                    color: liked === "liked" ? (dark ? "#ff91a6" : "#e11d48") : ink,
                    fontSize: "0.78rem",
                    cursor: "pointer",
                  }}
                >
                  <LikeStateIcon state={liked} color="currentColor" />
                  {liked === "liked" ? "129" : "128"}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSaved((v) => (v === "idle" ? "saved" : "idle"))
                  }
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "5px 10px",
                    borderRadius: 8,
                    border: `1px solid ${border}`,
                    background: bg,
                    color: saved === "saved" ? (dark ? "#9fbaff" : "#2553d4") : ink,
                    fontSize: "0.78rem",
                    cursor: "pointer",
                  }}
                >
                  <BookmarkStateIcon state={saved} color="currentColor" />
                  {saved === "saved" ? "Saved" : "Save"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCopied("done");
                    setTimeout(() => setCopied("idle"), 1400);
                  }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "5px 10px",
                    borderRadius: 8,
                    border: `1px solid ${border}`,
                    background: bg,
                    color: copied === "done" ? "#16a34a" : ink,
                    fontSize: "0.78rem",
                    cursor: "pointer",
                  }}
                >
                  <CopyStateIcon state={copied} color="currentColor" />
                  {copied === "done" ? "Copied" : "Copy link"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </PipProvider>
  );
}
