"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const VinylIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function VinylIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Vinyl1{100%{transform:rotate(180deg)}}.pipPixel_Vinyl1{transform-origin:12px 12px;animation:pipPixel_Vinyl1 1.2s ease-in-out}}"}</style><path d="M2.5 12A9.5 9.5 0 1 0 21.5 12A9.5 9.5 0 1 0 2.5 12M9 12A3 3 0 1 0 15 12A3 3 0 1 0 9 12"/><path className="pipPixel_Vinyl1" d="M6 11Q6.5 7.5 10 6M18 13Q17.5 16.5 14 18"/>
          </g>
        ) : (
          <>
            <path d="M2.5 12A9.5 9.5 0 1 0 21.5 12A9.5 9.5 0 1 0 2.5 12M9 12A3 3 0 1 0 15 12A3 3 0 1 0 9 12"/><path d="M6 11Q6.5 7.5 10 6M18 13Q17.5 16.5 14 18"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Vinyl = VinylIcon;
export default VinylIcon;
