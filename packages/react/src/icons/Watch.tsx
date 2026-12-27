"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const WatchIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function WatchIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Watch0{82%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}.pipPixel_Watch0{transform-origin:12px 12px;animation:pipPixel_Watch0 1.25s ease-in-out}}"}</style><path d="M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M7 7l1-5h8l1 5"/><path d="M7 17l1 5h8l1-5"/><path className="pipPixel_Watch0" d="M12 9v3l2 1"/>
          </g>
        ) : (
          <>
            <path d="M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M7 7l1-5h8l1 5M7 17l1 5h8l1-5M12 9v3l2 1"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Watch = WatchIcon;
export default WatchIcon;
