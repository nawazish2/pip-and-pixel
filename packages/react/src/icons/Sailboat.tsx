"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const SailboatIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SailboatIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Sailboat0{16%{transform:rotate(-1.75deg)}45%{transform:rotate(7deg)}68%{transform:rotate(-0.9800000000000001deg)}86%{transform:none}}.pipPixel_Sailboat0{transform-origin:12px 14px;animation:pipPixel_Sailboat0 1.25s ease-in-out}}"}</style><path className="pipPixel_Sailboat0" d="M2 16H22L18 21H6Z"/><path className="pipPixel_Sailboat0" d="M11 3V13H3Z"/><path className="pipPixel_Sailboat0" d="M15 6L21 13H15Z"/>
          </g>
        ) : (
          <>
            <path d="M2 16H22L18 21H6ZM11 3V13H3ZM15 6L21 13H15Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Sailboat = SailboatIcon;
export default SailboatIcon;
