"use client";
import { useState } from "react";
import {
  PlayStateIcon,
  LikeStateIcon,
  EyeStateIcon,
  BookmarkStateIcon,
  Wallet,
  TrendUp,
  Bot,
  Check,
  ArrowRight,
  Sparkle,
  VolumeStateIcon,
} from "pip-and-pixel";

const balances = [
  {
    label: "Week",
    total: "2,480.00",
    change: "4.8%",
    line: "M0 74 Q24 70 34 54 T72 50 T112 46 T150 36 T192 28 T236 23 T280 9",
  },
  {
    label: "Month",
    total: "2,480.00",
    change: "12.4%",
    line: "M0 72 Q24 82 42 61 T82 56 T124 37 T162 33 T198 46 T238 26 T280 8",
  },
];
const ideas = [
  [
    "Organize my inbox",
    "Grouped 18 threads",
    "Flagged 3 replies",
    "Drafted a summary",
  ],
  [
    "Plan my morning",
    "Read 4 calendar events",
    "Found a focus block",
    "Prepared a checklist",
  ],
];

export function ProductExamples() {
  const [playing, play] = useState(false);
  const [liked, like] = useState(false);
  const [muted, mute] = useState(false);
  const [hidden, hide] = useState(false);
  const [period, choose] = useState(0);
  const [task, next] = useState(0);
  const [saved, save] = useState([false, false]);
  const balance = balances[period];
  return (
    <div className="examples">
      <article className="player-example" aria-label="Music player demo">
        <div className="example-head">
          <span>Now playing</span>
          <button
            aria-label="Like track"
            aria-pressed={liked}
            onClick={() => like(!liked)}
          >
            <LikeStateIcon state={liked ? "liked" : "idle"} size={21} />
          </button>
        </div>
        <div className="album" data-playing={playing}>
          <div className="record" />
          <div className="sleeve">
            <img alt="" width="86" height="90" src="/art/pip.svg" />
          </div>
        </div>
        <div className="example-head">
          <div>
            <strong>Daylight</strong>
            <small>Pip &amp; the Pixels</small>
          </div>
          <button
            aria-label="Mute preview"
            aria-pressed={muted}
            onClick={() => mute(!muted)}
          >
            <VolumeStateIcon state={muted ? "muted" : "on"} size={20} />
          </button>
          <button
            className="play-disc"
            aria-label={
              playing
                ? "Pause music preview animation"
                : "Play music preview animation"
            }
            onClick={() => play(!playing)}
          >
            <PlayStateIcon size={22} state={playing ? "pause" : "play"} />
          </button>
        </div>
      </article>
      <article className="finance-example" aria-label="Finance dashboard demo">
        <div className="example-head">
          <Wallet size={19} />
          <span>Balance</span>
          <button
            aria-label={hidden ? "Show balance" : "Hide balance"}
            onClick={() => hide(!hidden)}
          >
            <EyeStateIcon size={21} state={hidden ? "hide" : "show"} />
          </button>
        </div>
        <div className="balance">{hidden ? "••••••" : "$" + balance.total}</div>
        <div className="returns">
          <TrendUp size={16} />
          {balance.change} this {period ? "month" : "week"}
        </div>
        <svg
          viewBox="0 0 280 90"
          className="chart"
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="growth" x2="0" y2="1">
              <stop stopColor="#1d986e" stopOpacity=".32" />
              <stop offset="1" stopColor="#1d986e" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={balance.line + " V90 H0 Z"} fill="url(#growth)" />
          <path
            key={period}
            d={balance.line}
            pathLength="1"
            stroke="#127252"
            fill="none"
            strokeWidth="2.5"
          />
        </svg>
        <div className="period">
          {balances.map(({ label }, i) => (
            <button
              key={label}
              onClick={() => choose(i)}
              aria-pressed={period === i}
            >
              {label}
            </button>
          ))}
        </div>
      </article>
      <article className="agent-example" aria-label="AI workspace demo">
        <div className="example-head">
          <Bot animated trigger="hover" size={22} />
          <span>Assistant</span>
          <button
            aria-label="Bookmark response"
            aria-pressed={saved[task]}
            onClick={() => save(saved.map((v, i) => (i === task ? !v : v)))}
          >
            <BookmarkStateIcon
              state={saved[task] ? "saved" : "idle"}
              size={20}
            />
          </button>
        </div>
        <div aria-live="polite" key={task} className="agent-steps">
          <strong>{ideas[task][0]}</strong>
          {ideas[task].slice(1).map((step) => (
            <span key={step}>
              <Check size={16} />
              {step}
            </span>
          ))}
        </div>
        <button className="next-task" onClick={() => next(1 - task)}>
          <Sparkle size={16} />
          Try another task <ArrowRight size={16} />
        </button>
      </article>
    </div>
  );
}
