"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const PieChartIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PieChartIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_PieChart0{36%{transform:translate(1px,-1px) scale(.91)}59%{transform:translate(.6px,-.6px)}}.pipPixel_PieChart0{transform-origin:14px 10px;animation:pipPixel_PieChart0 1.25s ease-in-out}}"}</style><path d="M10 4A9 9 0 1 0 20 14H10Z"/><path className="pipPixel_PieChart0" d="M14 2A8 8 0 0 1 22 10H14Z"/>
          </g>
        ) : (
          <>
            <path d="M10 4A9 9 0 1 0 20 14H10ZM14 2A8 8 0 0 1 22 10H14Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const PieChart = PieChartIcon;
export default PieChartIcon;
