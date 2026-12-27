"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const HourglassIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function HourglassIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Hourglass0{13%{transform:rotate(-8deg)}66%{transform:rotate(182deg)}84%{transform:rotate(180deg);opacity:0}85%{transform:none;opacity:0}}.pipPixel_Hourglass0{transform-origin:12px 12px;animation:pipPixel_Hourglass0 1.25s ease-in-out}}"}</style><path className="pipPixel_Hourglass0" d="M5 3H19"/><path className="pipPixel_Hourglass0" d="M5 21H19"/><path className="pipPixel_Hourglass0" d="M6 3C6 10 10 9 10 12S6 14 6 21"/><path className="pipPixel_Hourglass0" d="M18 3C18 10 14 9 14 12S18 14 18 21"/><path className="pipPixel_Hourglass0" d="M9 7h6"/><path className="pipPixel_Hourglass0" d="M9 18l3-2 3 2"/>
          </g>
        ) : (
          <>
            <path d="M5 3H19M5 21H19M6 3C6 10 10 9 10 12S6 14 6 21M18 3C18 10 14 9 14 12S18 14 18 21M9 7h6M9 18l3-2 3 2"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Hourglass = HourglassIcon;
export default HourglassIcon;
