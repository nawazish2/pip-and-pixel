"use client";

import { useState } from "react";
import {
  Bookmark,
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  Heart,
  Link as LinkIcon,
  Moon,
  Notification,
  Refresh,
  Star,
  Sun,
} from "pip-and-pixel";
import { CopyButton } from "@/components/CopyButton";
import { ChapterBanner } from "@/components/ChapterBanner";

const SITE = "https://pip-and-pixel.vercel.app";

export default function InteractionsPage() {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [dark, setDark] = useState(false);
  const [unread, setUnread] = useState(true);
  const [bellRing, setBellRing] = useState(0);
  const [shared, setShared] = useState(false);
  const [dlState, setDlState] = useState<"idle" | "loading" | "done">("idle");
  const [pwVisible, setPwVisible] = useState(false);
  const [rating, setRating] = useState(4);
  const [hoverStar, setHoverStar] = useState(0);
  const [codeCopied, setCodeCopied] = useState(false);
  const [openCode, setOpenCode] = useState<string | null>(null);

  const items = [
    {
      id: "like-button",
      title: "Like button",
      desc: "Animated heart confirmation toggle with filled active state.",
      tint: "#ffe3e1",
      snippet: `<Heart size={18} animated={liked} fill={liked ? "currentColor" : "none"} />`,
      render: (
        <button
          type="button"
          className="btn-outline"
          onClick={() => setLiked((v) => !v)}
          style={
            liked
              ? { color: "#be123c", borderColor: "#fecdd3", background: "#fff1f2" }
              : undefined
          }
        >
          <Heart size={18} animated={liked} fill={liked ? "currentColor" : "none"} />
          {liked ? "Liked" : "Like"}
        </button>
      ),
    },
    {
      id: "save-button",
      title: "Save button",
      desc: "Bookmark toggle with springy vertical motion on save.",
      tint: "#ffedb8",
      snippet: `<Bookmark size={18} animated={saved} fill={saved ? "currentColor" : "none"} />`,
      render: (
        <button
          type="button"
          className="btn-outline"
          onClick={() => setSaved((v) => !v)}
          style={
            saved
              ? { color: "#2553d4", borderColor: "#bfdbfe", background: "#eff6ff" }
              : undefined
          }
        >
          <Bookmark size={18} animated={saved} fill={saved ? "currentColor" : "none"} />
          {saved ? "Saved" : "Save"}
        </button>
      ),
    },
    {
      id: "copy-svg-button",
      title: "Copy SVG button",
      desc: "Clipboard confirmation that swaps cleanly from Copy to Check.",
      tint: "#ddf2dd",
      snippet: `{copied ? <Check size={18} animated /> : <Copy size={18} animated trigger="hover" />}`,
      render: (
        <button
          type="button"
          className="btn-outline"
          onClick={() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1400);
          }}
          style={
            copied
              ? { color: "#15803d", borderColor: "#bbf7d0", background: "#f0fdf4" }
              : undefined
          }
        >
          {copied ? <Check size={18} animated /> : <Copy size={18} animated trigger="hover" />}
          {copied ? "Copied" : "Copy SVG"}
        </button>
      ),
    },
    {
      id: "theme-toggle",
      title: "Theme toggle",
      desc: "Animated Sun and Moon pill for switching light and dark modes.",
      tint: "#ffedb8",
      snippet: `{dark ? <Moon size={18} animated /> : <Sun size={18} animated />}`,
      render: (
        <button
          type="button"
          className="btn-outline"
          onClick={() => setDark((v) => !v)}
          style={
            dark
              ? { background: "#0f172a", color: "#fde68a", borderColor: "#334155" }
              : { background: "#fffbeb", color: "#92400e", borderColor: "#fde68a" }
          }
        >
          {dark ? <Moon key="m" size={18} animated /> : <Sun key="s" size={18} animated />}
          {dark ? "Dark" : "Light"}
        </button>
      ),
    },
    {
      id: "notification-bell",
      title: "Notification bell",
      desc: "Swinging bell with unread dot that clears on click.",
      tint: "#e7e1ff",
      snippet: `<Notification key={ring} size={18} animated />`,
      render: (
        <button
          type="button"
          className="btn-outline"
          onClick={() => {
            setUnread(false);
            setBellRing((r) => r + 1);
          }}
        >
          <Notification key={bellRing} size={18} animated />
          <span>{unread ? "3 unread" : "All caught up"}</span>
          {unread && (
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#e11d48",
                display: "inline-block",
              }}
            />
          )}
        </button>
      ),
    },
    {
      id: "share-pill",
      title: "Share pill",
      desc: "Link-snap hover icon that confirms copy with an animated check.",
      tint: "#dcecff",
      snippet: `{shared ? <Check size={18} animated /> : <Link size={18} animated trigger="hover" />}`,
      render: (
        <button
          type="button"
          className="btn-outline"
          onClick={() => {
            setShared(true);
            setTimeout(() => setShared(false), 1500);
          }}
          style={
            shared
              ? { color: "#15803d", borderColor: "#bbf7d0", background: "#f0fdf4" }
              : undefined
          }
        >
          {shared ? (
            <Check size={18} animated />
          ) : (
            <LinkIcon size={18} animated trigger="hover" />
          )}
          {shared ? "Link copied" : "Share link"}
        </button>
      ),
    },
    {
      id: "download-button",
      title: "Download button",
      desc: "Three-state flow from Download to spinning Refresh to Check.",
      tint: "#ddf2dd",
      snippet: `{state === "loading" ? <Refresh size={18} animated /> : <Download size={18} />}`,
      render: (
        <button
          type="button"
          className="btn-outline"
          onClick={() => {
            if (dlState !== "idle") return;
            setDlState("loading");
            setTimeout(() => setDlState("done"), 900);
            setTimeout(() => setDlState("idle"), 2400);
          }}
          style={
            dlState === "done"
              ? { color: "#15803d", borderColor: "#bbf7d0", background: "#f0fdf4" }
              : undefined
          }
        >
          {dlState === "idle" && <Download size={18} animated trigger="hover" />}
          {dlState === "loading" && <Refresh size={18} animated />}
          {dlState === "done" && <Check size={18} animated />}
          {dlState === "idle" ? "Download" : dlState === "loading" ? "Preparing..." : "Saved"}
        </button>
      ),
    },
    {
      id: "password-toggle",
      title: "Password toggle",
      desc: "Input adornment with animated Eye blink on reveal.",
      tint: "#dcecff",
      snippet: `{visible ? <EyeOff size={18} /> : <Eye size={18} animated />}`,
      render: (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 12px",
            borderRadius: 10,
            background: "var(--surface)",
            border: "1px solid var(--line-strong)",
          }}
        >
          <input
            type={pwVisible ? "text" : "password"}
            defaultValue="pip-and-pixel"
            aria-label="Demo password"
            style={{
              width: 112,
              border: 0,
              outline: 0,
              fontFamily: "var(--mono)",
              fontSize: "0.8rem",
            }}
          />
          <button
            type="button"
            aria-label={pwVisible ? "Hide password" : "Show password"}
            onClick={() => setPwVisible((v) => !v)}
            style={{
              background: "none",
              border: 0,
              cursor: "pointer",
              color: "var(--muted)",
              display: "grid",
              placeItems: "center",
            }}
          >
            {pwVisible ? <EyeOff size={18} /> : <Eye size={18} animated />}
          </button>
        </div>
      ),
    },
    {
      id: "star-rating",
      title: "Star rating",
      desc: "Interactive 5-star hover and click bar with animated pop.",
      tint: "#ffedb8",
      snippet: `<Star size={20} animated={n === rating} fill={n <= active ? "currentColor" : "none"} />`,
      render: (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            padding: "6px 12px",
            borderRadius: 999,
            background: "var(--surface)",
            border: "1px solid var(--line-strong)",
          }}
        >
          {[1, 2, 3, 4, 5].map((n) => {
            const active = hoverStar || rating;
            return (
              <button
                key={n}
                type="button"
                aria-label={`Rate ${n} out of 5`}
                onMouseEnter={() => setHoverStar(n)}
                onMouseLeave={() => setHoverStar(0)}
                onClick={() => setRating(n)}
                style={{
                  background: "none",
                  border: 0,
                  cursor: "pointer",
                  padding: 2,
                  color: n <= active ? "#f59e0b" : "#cbd5e1",
                }}
              >
                <Star
                  key={n === rating ? `pop-${rating}` : "idle"}
                  size={20}
                  animated={n === rating}
                  fill={n <= active ? "currentColor" : "none"}
                />
              </button>
            );
          })}
        </div>
      ),
    },
    {
      id: "copy-code-button",
      title: "Copy code button",
      desc: "Compact square icon button for toolbars and code headers.",
      tint: "#f2f1ec",
      snippet: `{copied ? <Check size={16} animated /> : <Copy size={16} animated trigger="hover" />}`,
      render: (
        <button
          type="button"
          aria-label={codeCopied ? "Copied" : "Copy code"}
          className="btn-outline"
          style={{
            width: 38,
            padding: 0,
            ...(codeCopied
              ? { color: "#15803d", borderColor: "#bbf7d0", background: "#f0fdf4" }
              : {}),
          }}
          onClick={() => {
            setCodeCopied(true);
            setTimeout(() => setCodeCopied(false), 1400);
          }}
        >
          {codeCopied ? (
            <Check size={16} animated />
          ) : (
            <Copy size={16} animated trigger="hover" />
          )}
        </button>
      ),
    },
  ];

  return (
    <main>
      <ChapterBanner page="interactions" />
      <section className="page-section" data-reveal>
        <div className="shell two-col interactions-grid">
          {items.map((item) => (
            <div key={item.id} className="bezel-tray">
            <div
              className="bezel-core"
              style={{ display: "flex", flexDirection: "column", padding: 20 }}
            >
              <div
                className="stage-dots"
                style={{ minHeight: 152, marginBottom: 16, backgroundColor: `color-mix(in oklab, ${item.tint} var(--chip-tint, 100%), var(--surface))` }}
              >
                {item.render}
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <h3>{item.title}</h3>
                <button
                  type="button"
                  style={{
                    background: "none",
                    border: 0,
                    color: "var(--blue)",
                    fontSize: "0.8rem",
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                  onClick={() =>
                    setOpenCode(openCode === item.id ? null : item.id)
                  }
                >
                  {openCode === item.id ? "Hide JSX" : "View JSX"}
                </button>
              </div>
              <p style={{ margin: "6px 0 14px", flex: 1 }}>{item.desc}</p>
              {openCode === item.id && (
                <div className="code-box" style={{ marginBottom: 14 }}>
                  <pre>
                    <code>{item.snippet}</code>
                  </pre>
                </div>
              )}
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <CopyButton
                  value={`npx shadcn@latest add ${SITE}/r/${item.id}.json`}
                  label="Copy shadcn CLI"
                />
                <a
                  href={`/r/${item.id}.json`}
                  className="btn-outline"
                  style={{ minHeight: 28, padding: "0 10px", fontSize: "0.75rem" }}
                  target="_blank"
                  rel="noopener"
                >
                  JSON
                </a>
              </div>
            </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
