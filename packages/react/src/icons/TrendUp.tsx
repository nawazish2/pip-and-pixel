"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const TrendUpIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function TrendUpIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_TrendUp1{0%{transform:scale(.1);opacity:0}55%{transform:scale(1.06)}}.pipPixel_TrendUp1{transform-origin:6px 15px;animation:pipPixel_TrendUp1 1.2s ease-in-out}}"}</style><path d="M3 4V20H21"/><path className="pipPixel_TrendUp1" d="M6 15L11 10L14 13L21 6M15 6H21V12"/>
          </g>
        ) : (
          <>
            <path d="M3 4V20H21"/><path d="M6 15L11 10L14 13L21 6M15 6H21V12"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const TrendUp = TrendUpIcon;
export default TrendUpIcon;
