"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const EyeIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function EyeIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Eye0{25%{transform:scaleY(1)}42%{transform:scaleY(.1)}62%{transform:scaleY(1.06)}80%{transform:scaleY(1)}}.pipPixel_Eye0{transform-origin:12px 12px;animation:pipPixel_Eye0 1.2s ease-in-out}}"}</style><g className="pipPixel_Eye0"><path d="M2.5 12C4.8 7.5 8.2 5.5 12 5.5C15.8 5.5 19.2 7.5 21.5 12C19.2 16.5 15.8 18.5 12 18.5C8.2 18.5 4.8 16.5 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/></g>
          </g>
        ) : (
          <>
            <path d="M2.5 12C4.8 7.5 8.2 5.5 12 5.5C15.8 5.5 19.2 7.5 21.5 12C19.2 16.5 15.8 18.5 12 18.5C8.2 18.5 4.8 16.5 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Eye = EyeIcon;
export default EyeIcon;
