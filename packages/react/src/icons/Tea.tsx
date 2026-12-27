"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const TeaIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function TeaIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Tea0{16%{transform:rotate(-3.5deg)}45%{transform:rotate(14deg)}68%{transform:rotate(-1.9600000000000002deg)}86%{transform:none}}.pipPixel_Tea0{transform-origin:9px 6px;animation:pipPixel_Tea0 1.25s ease-in-out}}"}</style><path d="M3 6H17V14Q17 21 10 21T3 14Z"/><path d="M17 9Q22 8 22 12Q22 16 17 16"/><path className="pipPixel_Tea0" d="M9 6v5"/><path className="pipPixel_Tea0" d="M7 11h4v4H7Z"/><path d="M6 2h8"/>
          </g>
        ) : (
          <>
            <path d="M3 6H17V14Q17 21 10 21T3 14ZM17 9Q22 8 22 12Q22 16 17 16M9 6v5M7 11h4v4H7ZM6 2h8"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Tea = TeaIcon;
export default TeaIcon;
