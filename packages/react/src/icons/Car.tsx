"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const CarIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CarIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Car0{15%{opacity:.05}32%{opacity:1}52%{opacity:.05}70%{opacity:1}}.pipPixel_Car0{transform-origin:12px 14px;animation:pipPixel_Car0 1.25s ease-in-out}}"}</style><path d="M3 18V12L6 5H18L21 12V18Z"/><path d="M3 11h18"/><path d="M6 18v2"/><path d="M18 18v2"/><path className="pipPixel_Car0" d="M7 14.5h1"/><path className="pipPixel_Car0" d="M16 14.5h1"/>
          </g>
        ) : (
          <>
            <path d="M3 18V12L6 5H18L21 12V18ZM3 11h18M6 18v2M18 18v2M7 14.5h1M16 14.5h1"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Car = CarIcon;
export default CarIcon;
