"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const TimerIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function TimerIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Timer0{76%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}.pipPixel_Timer0{transform-origin:12px 13.5px;animation:pipPixel_Timer0 1.25s ease-in-out}}"}</style><path d="M4 13.5a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"/><path d="M10 2h4"/><path d="M12 2v3"/><path className="pipPixel_Timer0" d="M18 7l2-2"/><path d="M12 13.5l3-3"/>
          </g>
        ) : (
          <>
            <path d="M4 13.5a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M10 2h4M12 2v3M18 7l2-2M12 13.5l3-3"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Timer = TimerIcon;
export default TimerIcon;
