"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const PlayIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PlayIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Play0{28%{transform:translateX(1.8px) scale(1.08)}65%{transform:translateX(-.4px) scale(.97)}100%{transform:none}}.pipPixel_Play0{transform-origin:12px 12px;animation:pipPixel_Play0 1.05s ease-in-out}}"}</style><path className="pipPixel_Play0" d="M6.5 4.8L19.2 12L6.5 19.2Z"/>
          </g>
        ) : (
          <>
            <path d="M6.5 4.8L19.2 12L6.5 19.2Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Play = PlayIcon;
export default PlayIcon;
