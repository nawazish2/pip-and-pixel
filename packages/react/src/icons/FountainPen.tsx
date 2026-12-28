"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const FountainPenIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function FountainPenIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_FountainPen0{28%{transform:rotate(-5deg)}58%{transform:rotate(4deg)}}.pipPixel_FountainPen0{transform-origin:3px 21px;animation:pipPixel_FountainPen0 1.2s ease-in-out}@keyframes pipPixel_FountainPen1{28%{transform:rotate(-5deg)}58%{transform:rotate(4deg)}}.pipPixel_FountainPen1{transform-origin:3px 21px;animation:pipPixel_FountainPen1 1.2s ease-in-out}}"}</style><path className="pipPixel_FountainPen0" d="M3 21L6 9L14 5L19 10L15 18ZM12 6L16 2L22 8L18 12"/><path className="pipPixel_FountainPen1" d="M3 21L9 15M9 13.5A1.5 1.5 0 1 0 12 13.5A1.5 1.5 0 1 0 9 13.5"/>
          </g>
        ) : (
          <>
            <path d="M3 21L6 9L14 5L19 10L15 18ZM12 6L16 2L22 8L18 12"/><path d="M3 21L9 15M9 13.5A1.5 1.5 0 1 0 12 13.5A1.5 1.5 0 1 0 9 13.5"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const FountainPen = FountainPenIcon;
export default FountainPenIcon;
