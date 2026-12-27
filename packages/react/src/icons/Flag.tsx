"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const FlagIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function FlagIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Flag0{22%{transform:scaleX(.78)}43%{transform:scaleX(1.05)}68%{transform:scaleX(.91)}}.pipPixel_Flag0{transform-origin:5px 12px;animation:pipPixel_Flag0 1.25s ease-in-out}}"}</style><path className="pipPixel_Flag0" d="M5 21V4Q8 2 12 4T21 4L19 9L21 14Q16 16 12 14T5 14"/>
          </g>
        ) : (
          <>
            <path d="M5 21V4Q8 2 12 4T21 4L19 9L21 14Q16 16 12 14T5 14"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Flag = FlagIcon;
export default FlagIcon;
