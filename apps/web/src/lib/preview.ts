"use client";

import { useEffect, useState } from "react";

// Keep local preview overrides until the next site-wide theme change.
export function usePreviewTheme() {
  const [dark, setDark] = useState<boolean>();
  useEffect(() => {
    const sync = () => setDark(document.documentElement.hasAttribute("data-dark"));
    sync();
    window.addEventListener("pip-mode-change", sync);
    return () => window.removeEventListener("pip-mode-change", sync);
  }, []);
  return [dark ?? false, setDark, dark === undefined] as const;
}

// Choose a contrasting canvas without changing a user's exported ink.
export function needsDarkCanvas(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.19;
}
