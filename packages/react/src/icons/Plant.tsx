"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const PlantIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PlantIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Plant1{28%{transform:rotate(12deg)}65%{transform:rotate(-7deg)}}.pipPixel_Plant1{transform-origin:12px 11px;animation:pipPixel_Plant1 1.25s ease-in-out}@keyframes pipPixel_Plant2{20%{transform:rotate(-35deg) scale(.15)}59%{transform:rotate(6deg) scale(1.06)}}.pipPixel_Plant2{transform-origin:12px 10px;animation:pipPixel_Plant2 1.25s ease-in-out}}"}</style><path d="M6 15L18 14L17 19Q16.5 21 14 21H10Q8 21 7.5 19ZM12 14V10"/><path className="pipPixel_Plant1" d="M12 11Q3 12 3 5Q11 4 12 11Z"/><path className="pipPixel_Plant2" d="M12 10Q12 3 21 2Q21 11 12 10Z"/>
          </g>
        ) : (
          <>
            <path d="M6 15L18 14L17 19Q16.5 21 14 21H10Q8 21 7.5 19ZM12 14V10"/><path d="M12 11Q3 12 3 5Q11 4 12 11Z"/><path d="M12 10Q12 3 21 2Q21 11 12 10Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Plant = PlantIcon;
export default PlantIcon;
