"use client";

import { useState } from "react";
import { Heart, Sparkle } from "pip-and-pixel";

function CharacterCard({ name }: { name: "Pip" | "Pixel" }) {
  const [flipped, flip] = useState(false);
  const pip = name === "Pip";
  const Icon = pip ? Heart : Sparkle;
  const iconName = pip ? "Heart" : "Sparkle";
  return (
    <button
      type="button"
      className={`print-card print-${name.toLowerCase()}`}
      onPointerMove={(event) => {
        if (
          event.pointerType !== "mouse" ||
          !window.matchMedia("(prefers-reduced-motion: no-preference)").matches
        )
          return;
        const card = event.currentTarget;
        const bounds = card.getBoundingClientRect();
        card.style.setProperty(
          "--tilt-x",
          (0.5 - (event.clientY - bounds.top) / bounds.height) * 9 + "deg",
        );
        card.style.setProperty(
          "--tilt-y",
          ((event.clientX - bounds.left) / bounds.width - 0.5) * 12 + "deg",
        );
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty("--tilt-x");
        event.currentTarget.style.removeProperty("--tilt-y");
      }}
      onClick={() => flip(!flipped)}
      data-flipped={flipped}
    >
      <span className="print-turn">
        <span className="print-face" aria-hidden={flipped}>
          <span className="print-mark">
            <Icon size={20} fill="currentColor" />
          </span>
          <span className="print-number" aria-hidden="true">
            {pip ? "01" : "02"}
          </span>
          <img
            className="print-character"
            src={pip ? "/art/pip.svg" : "/art/pixel.svg"}
            alt=""
            width="380"
            height="400"
          />
          <span className="print-name">{name}</span>
        </span>
        <span className="print-face print-back" aria-hidden={!flipped}>
          <span className="print-number" aria-hidden="true">
            24 × 24
          </span>
          <Icon key={Number(flipped)} size={80} animated={flipped} />
          <span className="print-name">{iconName}</span>
        </span>
      </span>
      <span className="sr-only">
        {flipped ? `Flip to show ${name}` : `Flip to reveal ${iconName}`}
      </span>
    </button>
  );
}

export function HeroArt() {
  return (
    <div
      className="print-pair"
      role="group"
      aria-label="Flip the cards to preview motion"
    >
      <svg
        className="print-flourish"
        viewBox="0 0 560 416"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
        aria-hidden="true"
      >
        <path d="M30 130 7 117m33-2L28 91m4 56-17 1M519 302l20 8m-28 5 11 17" />
        <path
          fill="#ffca55"
          d="M373 10q2 22 21 24-18 2-20 23-4-21-21-22 17-4 20-25Z"
        />
        <path d="M413 32v13m-6-6 13-1M177 384v13m-6-6h12" />
        <path
          fill="#ff9382"
          d="M55 327q1 15 15 18-14 1-15 17-3-15-16-17 13-3 16-18Z"
        />
        <path
          d="M284 383c34 14 70-22 42-23-23 0 4 65 95 7"
          strokeWidth="2"
          strokeDasharray="4 7"
        />
        <path d="m404 366 17 2-7 14" strokeWidth="2.5" />
      </svg>
      <span className="print-hint" aria-hidden="true">
        Flip us
      </span>
      <CharacterCard name="Pip" />
      <CharacterCard name="Pixel" />
    </div>
  );
}
