"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const RainIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function RainIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Rain1{0%{transform:none}22%{transform:translate(-.6px,1.8px);opacity:0}23%{transform:translate(.6px,-1.8px);opacity:0}49%{transform:none;opacity:1}}.pipPixel_Rain1{transform-origin:12px 18px;animation:pipPixel_Rain1 1.2s ease-in-out}@keyframes pipPixel_Rain2{21%{transform:none}43%{transform:translate(-.6px,1.8px);opacity:0}44%{transform:translate(.6px,-1.8px);opacity:0}70%{transform:none;opacity:1}}.pipPixel_Rain2{transform-origin:12px 18px;animation:pipPixel_Rain2 1.2s ease-in-out}}"}</style><path d="M6 14A4 4 0 0 1 6 6A6 6 0 0 1 17.5 7A3.5 3.5 0 1 1 18 14Z"/><path className="pipPixel_Rain1" d="M8 17L7 20M17 17L16 20"/><path className="pipPixel_Rain2" d="M12.5 18L11.5 21"/>
          </g>
        ) : (
          <>
            <path d="M6 14A4 4 0 0 1 6 6A6 6 0 0 1 17.5 7A3.5 3.5 0 1 1 18 14Z"/><path d="M8 17L7 20M17 17L16 20"/><path d="M12.5 18L11.5 21"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Rain = RainIcon;
export default RainIcon;
