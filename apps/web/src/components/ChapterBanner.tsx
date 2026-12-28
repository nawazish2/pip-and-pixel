"use client";

import { iconCount, motionCount } from "@/lib/catalog";
import { useState } from "react";

const pages = {
  library: [
    "Icon",
    "library",
    `${iconCount} icons. Pick one to customize, copy or download.`,
    "#d4eaff",
    "#2553d4",
  ],
  motion: [
    "Motion",
    "gallery",
    `${motionCount} animated icons. Replay a drawing or try the whole set.`,
    "#e5dfff",
    "#6245b1",
  ],
  interactions: [
    "Button",
    "interactions",
    "10 icon-first micro-interactions powered by pip-and-pixel and installable via shadcn.",
    "#ffdfd6",
    "#af4035",
  ],
  design: [
    "Design",
    "notes",
    "Small decisions about optical weight, 24×24 geometry, pure-CSS motion, and color.",
    "#ffedb5",
    "#8c4c11",
  ],
  mcp: [
    "MCP &",
    "agents",
    "Connect coding assistants over local stdio via npx, or query /registry.json and /llms.txt.",
    "#dbe4ff",
    "#3730a3",
  ],
  docs: [
    "Developer",
    "guide",
    "Install pip-and-pixel via npm or shadcn CLI, configure PipProvider, and ship zero-bloat icons.",
    "#d1eddd",
    "#16644e",
  ],
} as const;

type Section = keyof typeof pages;

function Prop({ page }: { page: Section }) {
  switch (page) {
    case "library":
      return (
        <g>
          <path
            fill="#ffae42"
            d="M92 229V102q0-11 10-11h51l16 15h110q10 0 10 10v113Z"
          />
          <g transform="rotate(-14 156 133)">
            <rect
              x="100"
              y="67"
              width="91"
              height="108"
              rx="10"
              fill="#fffdf6"
            />
            <path
              fill="#ff8a7c"
              d="M145 129C96 99 128 83 145 100C165 79 192 103 145 129Z"
            />
          </g>
          <g transform="rotate(13 228 133)">
            <rect
              x="189"
              y="57"
              width="88"
              height="113"
              rx="9"
              fill="#fffcf6"
            />
            <path
              fill="#9adbb1"
              d="m232 80 9 17 20 4-15 14 3 20-17-9-17 9 3-20-14-14 19-4Z"
            />
          </g>
          <path
            fill="#ffcf4b"
            d="m94 230 11-80q1-9 12-9h65l15-11h102q10 0 8 12l-12 88Z"
          />
          <rect x="129" y="164" width="58" height="17" rx="5" fill="#fff9e4" />
        </g>
      );
    case "motion":
      return (
        <g transform="rotate(-8 190 145)">
          <rect
            x="101"
            y="91"
            width="193"
            height="145"
            rx="13"
            fill="#faf9ff"
          />
          <path
            fill="#273451"
            d="M101 92H294V118H101ZM102 84 112 54 301 26 296 56Z"
          />
          <path
            stroke="white"
            strokeWidth="12"
            strokeLinecap="butt"
            d="M128 116l18-22m34 22 18-22m34 22 18-22M132 76l19-25m34 18 19-25m34 18 19-26"
          />
          <path
            fill="#ad99fb"
            d="M177 139Q177 132 184 136L233 164Q242 169 233 174L184 203Q177 208 177 200Z"
          />
        </g>
      );
    case "interactions":
      return (
        <g transform="rotate(-7 200 143)">
          <rect x="76" y="80" width="223" height="94" rx="47" fill="#172944" />
          <rect x="76" y="70" width="223" height="94" rx="47" fill="#fffdf5" />
          <path
            fill="#ff7e77"
            d="M148 145C68 98 128 73 148 104C176 70 221 104 148 145Z"
          />
          <path
            fill="#86a7ff"
            d="m207 119 83 49-36 6 19 36-23 10-17-37-25 25Z"
          />
          <path d="M187 92l-14-18m31 15 3-23m14 26 16-17" />
        </g>
      );
    case "design":
      return (
        <g transform="rotate(-10 193 160)">
          <rect
            x="117"
            y="57"
            width="158"
            height="188"
            rx="12"
            fill="#ff9278"
          />
          <rect
            x="111"
            y="49"
            width="156"
            height="187"
            rx="12"
            fill="#fffef6"
          />
          <path d="M101 77h20m-20 26h20m-20 26h20m-20 26h20m-20 26h20M150 95h79m-79 18h68m-68 19h73m-73 19h40" />
          <path fill="#ffcf45" d="m178 212 13-36 94-91 20 20-94 94Z" />
          <path d="m191 176 20 23m-11-11 94-92" />
        </g>
      );
    case "mcp":
    case "docs":
      return (
        <g transform="rotate(-6 192 138)">
          <rect x="85" y="62" width="218" height="167" rx="14" fill="#213659" />
          <path fill="#fffefa" d="M85 101V76q0-14 14-14h190q14 0 14 14v25Z" />
          <path d="M108 82h1m16 0h1m16 0h1" strokeWidth="8" />
          <path
            stroke="#afefba"
            strokeWidth="9"
            d="m179 131-27 27 27 24m64-51 27 27-27 24m-24-60-21 70"
          />
        </g>
      );
  }
}

export function ChapterBanner({ page }: { page: Section }) {
  const [first, last, description, tint, accent] = pages[page];
  const [pulse, bump] = useState(0);
  return (
    <section
      className="chapter-banner"
      style={{ background: `color-mix(in oklab, ${tint} var(--chapter-tint, 52%), var(--paper))` }}
    >
      <div className="shell chapter-inner">
        <div>
          <h1>
            {first}{" "}
            <em style={{ color: `color-mix(in srgb, ${accent} var(--chapter-accent, 100%), ${tint})`, fontStyle: "normal" }}>{last}</em>
          </h1>
          <p>{description}</p>
        </div>
        <button
          type="button"
          className="chapter-art"
          aria-label="Make Pip and Pixel bounce"
          onClick={() => bump((p) => p + 1)}
        >
          <svg
            viewBox={page === "library" ? "0 -12 460 300" : "0 0 460 222"}
            fill="none"
            stroke="#172944"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path
              d="M84 43q-1 18-18 21 16 2 18 22 4-20 20-22-18-3-20-21ZM393 72q2 20-20 26 19 2 20 25 3-22 20-25-18-5-20-26Z"
              fill="#ffd44b"
              strokeWidth="3"
            />
            <path
              d="M31 118l-13-9m25-2-8-18m102-54-9-14m26 10 1-17m267 139 19-13m-13 30 18-2"
              strokeWidth="3"
            />
            <g key={pulse} className={pulse ? "spring" : ""}>
              <g transform="rotate(12 330 147)">
                <path
                  fill="#80a3ff"
                  d="M286 89h81v15h17v15h15v67h-16v16h-17v13h-80v-13h-16v-16h-15v-67h15v-15h16Z"
                />
                <path
                  stroke="#c7dcff"
                  strokeWidth="7"
                  d="M343 100h14m13 15h4"
                />
                <path d="M306 133v11m31-11v11" strokeWidth="8" />
                <path d="M311 158v5h7v5h11v-5h7v-5" />
                <path stroke="#ffc1af" strokeWidth="7" d="M291 156h7m48 0h8" />
              </g>
              <path
                d="M367 183Q383 222 333 228M355 191Q318 191 298 167"
                strokeWidth="7"
              />
              <Prop page={page} />
              <g transform="translate(-7 6) rotate(-12 97 188)">
                <path
                  fill="#ffce41"
                  d="M61 141C42 88 120 81 108 141C150 94 194 161 141 170C201 173 166 242 128 211C156 263 83 271 87 229C61 268 8 223 47 196C-8 207 0 133 61 141Z"
                />
                <path stroke="#fff0a1" strokeWidth="6" d="M69 123q3-9 14-10" />
                <path strokeWidth="8" d="M84 163v11m32-11v11" />
                <path d="M87 188q14 16 28-1" />
                <path stroke="#ff9268" strokeWidth="7" d="M63 185h9m56 0h8" />
              </g>
            </g>
          </svg>
        </button>
      </div>
    </section>
  );
}
