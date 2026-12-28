"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const TuningForkIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function TuningForkIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_TuningFork1{8%{transform:rotate(7deg)}20%{transform:rotate(-5deg)}32%{transform:rotate(3deg)}44%{transform:rotate(-2deg)}}.pipPixel_TuningFork1{transform-origin:12px 14px;animation:pipPixel_TuningFork1 1.2s ease-in-out}@keyframes pipPixel_TuningFork2{8%{transform:rotate(-7deg)}20%{transform:rotate(5deg)}32%{transform:rotate(-3deg)}44%{transform:rotate(2deg)}}.pipPixel_TuningFork2{transform-origin:12px 14px;animation:pipPixel_TuningFork2 1.2s ease-in-out}}"}</style><path d="M12 14V21M10 21H14"/><path className="pipPixel_TuningFork1" d="M12 14Q6 14 6 8V3"/><path className="pipPixel_TuningFork2" d="M12 14Q18 14 18 8V3"/>
          </g>
        ) : (
          <>
            <path d="M12 14V21M10 21H14"/><path d="M12 14Q6 14 6 8V3"/><path d="M12 14Q18 14 18 8V3"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const TuningFork = TuningForkIcon;
export default TuningForkIcon;
