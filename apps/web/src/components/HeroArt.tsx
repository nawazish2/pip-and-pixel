"use client";

import { useState } from "react";
import { Heart, Sparkle, Coffee, Star, Moon, Camera } from "pip-and-pixel";

function Runner({ name }: { name: "Pip" | "Pixel" }) {
  const [jump, setJump] = useState(0);
  const pip = name === "Pip";
  const reactions = pip ? [Heart, Coffee, Star] : [Sparkle, Camera, Moon];
  const Reaction = reactions[(jump + reactions.length - 1) % reactions.length];
  return (
    <button
      type="button"
      className={"hero-runner hero-" + name.toLowerCase()}
      aria-label={"Make " + name + " jump"}
      onClick={() => setJump(jump + 1)}
    >
      <img
        key={jump}
        className={jump ? (pip ? "leap-left" : "leap-right") : ""}
        src={"/art/" + name.toLowerCase() + ".svg"}
        alt=""
        width="380"
        height="400"
      />
      {jump > 0 && (
        <span aria-hidden="true" key={"reaction" + jump} className="reaction">
          <Reaction size={21} />
        </span>
      )}
    </button>
  );
}

export function HeroArt() {
  return (
    <>
      {["park", "flight", "flutter"].map((art) => (
        <img
          key={art}
          className={"hero-" + (art === "park" ? "scenery" : art)}
          src={"/art/" + art + ".svg"}
          alt=""
          aria-hidden="true"
        />
      ))}
      <Runner name="Pip" />
      <Runner name="Pixel" />
    </>
  );
}
