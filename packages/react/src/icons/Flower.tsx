"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const FlowerIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function FlowerIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Flower0{16%{transform:rotate(-7.5deg)}45%{transform:rotate(30deg)}68%{transform:rotate(-4.2deg)}86%{transform:none}}.pipPixel_Flower0{transform-origin:12px 11.5px;animation:pipPixel_Flower0 1.25s ease-in-out}}"}</style><path className="pipPixel_Flower0" d="M9 9C3 2 16-1 15 7C21 1 25 14 17 13C24 20 11 24 11 16C6 24-1 13 7 13C-1 12 3 4 9 9Z"/><path d="M10 11.5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/>
          </g>
        ) : (
          <>
            <path d="M9 9C3 2 16-1 15 7C21 1 25 14 17 13C24 20 11 24 11 16C6 24-1 13 7 13C-1 12 3 4 9 9ZM10 11.5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Flower = FlowerIcon;
export default FlowerIcon;
