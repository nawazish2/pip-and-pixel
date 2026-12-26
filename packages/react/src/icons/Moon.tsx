"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const MoonIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function MoonIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
    const ctx = usePipConfig();
    const useMotion = animated ?? ctx.animated ?? false;
    const mode = trigger ?? ctx.trigger ?? "mount";
    const [cycle, setCycle] = useState(0);
    const active = useMotion && (mode !== "hover" || cycle > 0);
    return (
      <IconBase
        ref={ref}
        onPointerEnter={(e) => {
          if (useMotion && mode === "hover") setCycle((c) => c + 1);
          onPointerEnter?.(e);
        }}
        {...props}
      >
        {active ? (
          <g key={cycle}>
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Moon1{25%,65%{transform:scaleY(.08)}}.pipPixel_Moon1{transform-origin:8px 12.5px;animation:pipPixel_Moon1 1.25s ease-in-out}@keyframes pipPixel_Moon2{40%{transform:rotate(85deg) scale(.65)}68%{transform:rotate(180deg) scale(1.08)}100%{transform:rotate(180deg)}}.pipPixel_Moon2{transform-origin:17px 6.5px;animation:pipPixel_Moon2 1.25s ease-in-out}}"}</style><path d="M11 3C8 11 14 16 21 14C19 22 8 24 4 16Q0 7 11 3Z"/><path className="pipPixel_Moon1" d="M6.2 12Q7.6 14.5 9 12"/><path className="pipPixel_Moon2" d="M17 3Q17.5 6 20 6.5Q17.5 7 17 10Q16.5 7 14 6.5Q16.5 6 17 3Z"/>
          </g>
        ) : (
          <>
            <path d="M11 3C8 11 14 16 21 14C19 22 8 24 4 16Q0 7 11 3Z"/><path d="M6.2 12Q7.6 14.5 9 12"/><path d="M17 3Q17.5 6 20 6.5Q17.5 7 17 10Q16.5 7 14 6.5Q16.5 6 17 3Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Moon = MoonIcon;
export default MoonIcon;
