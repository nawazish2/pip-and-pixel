"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const PaintRollerIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PaintRollerIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_PaintRoller0{42%{transform:translateY(4px)}72%{transform:translateY(-1px)}}.pipPixel_PaintRoller0{transform-origin:12px 7px;animation:pipPixel_PaintRoller0 1.2s ease-in-out}@keyframes pipPixel_PaintRoller1{42%{transform:scaleY(.715)}72%{transform:scaleY(1.07)}}.pipPixel_PaintRoller1{transform-origin:12px 21px;animation:pipPixel_PaintRoller1 1.2s ease-in-out}}"}</style><path className="pipPixel_PaintRoller0" d="M5 4H16Q18 4 18 6V8Q18 10 16 10H5Q3 10 3 8V6Q3 4 5 4Z"/><path className="pipPixel_PaintRoller1" d="M18 7H19Q21 7 21 9V12L12 14V16M10.5 16H13.5V20Q12 23 10.5 20Z"/>
          </g>
        ) : (
          <>
            <path d="M5 4H16Q18 4 18 6V8Q18 10 16 10H5Q3 10 3 8V6Q3 4 5 4Z"/><path d="M18 7H19Q21 7 21 9V12L12 14V16M10.5 16H13.5V20Q12 23 10.5 20Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const PaintRoller = PaintRollerIcon;
export default PaintRollerIcon;
