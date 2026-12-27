"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const UmbrellaIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function UmbrellaIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Umbrella0{30%{transform:scale(.53,1.19)}52%{transform:scale(1.05,.94)}72%{transform:scale(.96,1.04)}}.pipPixel_Umbrella0{transform-origin:12px 4px;animation:pipPixel_Umbrella0 1.25s ease-in-out}}"}</style><path className="pipPixel_Umbrella0" d="M2 13C3 0 21 0 22 13Q19 10 15 13Q12 10 9 13Q5 10 2 13Z"/><path d="M12 4V2"/><path d="M12 12v7q0 5 4 2"/>
          </g>
        ) : (
          <>
            <path d="M2 13C3 0 21 0 22 13Q19 10 15 13Q12 10 9 13Q5 10 2 13ZM12 4V2M12 12v7q0 5 4 2"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Umbrella = UmbrellaIcon;
export default UmbrellaIcon;
