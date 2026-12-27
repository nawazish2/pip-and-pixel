"use client";
import { useState } from "react";
import {
  EyeStateIcon,
  SortStateIcon,
  LockStateIcon,
  LikeStateIcon,
  PlayStateIcon,
  ChevronStateIcon,
  Mail,
  Folder,
  Bag,
  Message,
  Music,
  Agent,
  Palette,
  Terminal,
} from "pip-and-pixel";
import { CopyButton } from "./CopyButton";

const samples = {
  auth: [
    Mail,
    "Mail",
    "EyeStateIcon",
    "••••••••",
    "sunflower",
    "show",
    "hide",
    "Show password",
    "Hide password",
  ],
  toolbar: [
    Folder,
    "Folder",
    "SortStateIcon",
    "A → Z",
    "Z → A",
    "asc",
    "desc",
    "Sort descending",
    "Sort ascending",
  ],
  checkout: [
    Bag,
    "Bag",
    "LockStateIcon",
    "Order locked",
    "Order editable",
    "locked",
    "open",
    "Unlock",
    "Lock",
  ],
  social: [
    Message,
    "Message",
    "LikeStateIcon",
    "24 likes",
    "25 likes",
    "idle",
    "liked",
    "Like",
    "Unlike",
  ],
  media: [
    Music,
    "Music",
    "PlayStateIcon",
    "Paused",
    "Playing",
    "play",
    "pause",
    "Play",
    "Pause",
  ],
  agent: [Agent, "Agent", "ChevronStateIcon", "Tool call", "Searching icons", "collapsed", "expanded", "Show tool call", "Hide tool call"],
  design: [Palette, "Palette", "EyeStateIcon", "Guides hidden", "Guides visible", "show", "hide", "Show guides", "Hide guides"],
  developer: [
    Terminal,
    "Terminal",
    "ChevronStateIcon",
    "Build log",
    "Build complete",
    "collapsed",
    "expanded",
    "Expand",
    "Collapse",
  ],
} as const;
export function FlowExample({ flow }: { flow: keyof typeof samples }) {
  const [on, toggle] = useState(false);
  const [Lead, lead, name, first, last, a, b, start, end] = samples[flow];
  const snippet = `import { useState } from "react";
import { ${lead}, ${name} } from "pip-and-pixel";

export function Preview() {
  const [on, setOn] = useState(false);
  return (
    <div style={{display:"flex", alignItems:"center", gap:12}}>
      <${lead} size={18} />
      {on ? "${last}" : "${first}"}
      <button aria-label={on ? "${end}" : "${start}"} onClick={() => setOn(!on)}>
        <${name} state={on ? "${b}" : "${a}"} />
      </button>
    </div>
  );
}`;
  const state = on ? b : a;
  return (
    <div className="flow-example">
      <div className="flow-widget">
        <Lead size={18} />
        <span>{on ? last : first}</span>
        <button
          className="btn-outline"
          aria-label={on ? end : start}
          title={on ? end : start}
          onClick={() => toggle(!on)}
        >
          {flow === "auth" || flow === "design" ? (
            <EyeStateIcon state={on ? "hide" : "show"} />
          ) : flow === "toolbar" ? (
            <SortStateIcon state={on ? "desc" : "asc"} />
          ) : flow === "checkout" ? (
            <LockStateIcon state={on ? "open" : "locked"} />
          ) : flow === "social" ? (
            <LikeStateIcon state={on ? "liked" : "idle"} />
          ) : flow === "media" ? (
            <PlayStateIcon state={on ? "pause" : "play"} />
          ) : (
            <ChevronStateIcon state={on ? "expanded" : "collapsed"} />
          )}
        </button>
      </div>
      <code>
        {name} · {state}
      </code>
      <details>
        <summary>Example React code</summary>
        <div className="code-box">
          <div className="code-head">
            Preview.jsx
            <CopyButton value={snippet} label="Copy JSX" />
          </div>
          <pre>{snippet}</pre>
        </div>
      </details>
    </div>
  );
}
