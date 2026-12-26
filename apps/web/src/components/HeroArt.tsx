"use client";

import { useState } from "react";

export function HeroArt() {
  const [pipJump, setPipJump] = useState(0);
  const [pixelJump, setPixelJump] = useState(0);

  return (
    <>
      <img className="hero-scenery" src="/art/park.svg" alt="" aria-hidden="true" />
      <img className="hero-flight" src="/art/flight.svg" alt="" aria-hidden="true" />
      <img className="hero-flutter" src="/art/flutter.svg" alt="" aria-hidden="true" />
      <button
        type="button"
        className="hero-runner hero-pip"
        aria-label="Make Pip jump"
        onClick={() => setPipJump((n) => n + 1)}
      >
        <img
          key={pipJump}
          className={pipJump ? "leap-left" : ""}
          src="/art/pip.svg"
          alt=""
        />
      </button>
      <button
        type="button"
        className="hero-runner hero-pixel"
        aria-label="Make Pixel jump"
        onClick={() => setPixelJump((n) => n + 1)}
      >
        <img
          key={pixelJump}
          className={pixelJump ? "leap-right" : ""}
          src="/art/pixel.svg"
          alt=""
        />
      </button>
    </>
  );
}
