"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const RainbowIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function RainbowIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Rainbow0{0%{stroke-dasharray:64;stroke-dashoffset:0}14%{stroke-dasharray:64;stroke-dashoffset:64;opacity:0}15%{stroke-dasharray:64;stroke-dashoffset:64;opacity:1}59%{stroke-dasharray:64;stroke-dashoffset:0}}.pipPixel_Rainbow0{transform-origin:12px 12px;animation:pipPixel_Rainbow0 1.25s ease-in-out}@keyframes pipPixel_Rainbow1{12%{stroke-dasharray:64;stroke-dashoffset:0}26%{stroke-dasharray:64;stroke-dashoffset:64;opacity:0}27%{stroke-dasharray:64;stroke-dashoffset:64;opacity:1}71%{stroke-dasharray:64;stroke-dashoffset:0}}.pipPixel_Rainbow1{transform-origin:12px 12px;animation:pipPixel_Rainbow1 1.25s ease-in-out}@keyframes pipPixel_Rainbow2{24%{stroke-dasharray:64;stroke-dashoffset:0}38%{stroke-dasharray:64;stroke-dashoffset:64;opacity:0}39%{stroke-dasharray:64;stroke-dashoffset:64;opacity:1}83%{stroke-dasharray:64;stroke-dashoffset:0}}.pipPixel_Rainbow2{transform-origin:12px 12px;animation:pipPixel_Rainbow2 1.25s ease-in-out}}"}</style><path className="pipPixel_Rainbow0" d="M2 17a10 10 0 0 1 20 0"/><path className="pipPixel_Rainbow1" d="M6 17a6 6 0 0 1 12 0"/><path className="pipPixel_Rainbow2" d="M10 17a2 2 0 0 1 4 0"/>
          </g>
        ) : (
          <>
            <path d="M2 17a10 10 0 0 1 20 0M6 17a6 6 0 0 1 12 0M10 17a2 2 0 0 1 4 0"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Rainbow = RainbowIcon;
export default RainbowIcon;
