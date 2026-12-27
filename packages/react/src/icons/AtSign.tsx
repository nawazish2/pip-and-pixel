"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const AtSignIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function AtSignIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_AtSign0{0%{stroke-dasharray:64;stroke-dashoffset:0}14%{stroke-dasharray:64;stroke-dashoffset:64;opacity:0}15%{stroke-dasharray:64;stroke-dashoffset:64;opacity:1}59%{stroke-dasharray:64;stroke-dashoffset:0}}.pipPixel_AtSign0{transform-origin:12px 12px;animation:pipPixel_AtSign0 1.25s ease-in-out}}"}</style><path d="M7.5 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path className="pipPixel_AtSign0" d="M15.5 8V14Q16 18 20 15C25 8 15-1 7 4S3 25 16 21"/>
          </g>
        ) : (
          <>
            <path d="M7.5 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M15.5 8V14Q16 18 20 15C25 8 15-1 7 4S3 25 16 21"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const AtSign = AtSignIcon;
export default AtSignIcon;
