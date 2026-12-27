"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const BarChartIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BarChartIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_BarChart0{7%{transform:none}20%{transform:scaleY(.2)}44%{transform:scaleY(1.07)}57%{transform:none}}.pipPixel_BarChart0{transform-origin:6px 17px;animation:pipPixel_BarChart0 1.25s ease-in-out}@keyframes pipPixel_BarChart1{14%{transform:none}27%{transform:scaleY(.2)}51%{transform:scaleY(1.07)}64%{transform:none}}.pipPixel_BarChart1{transform-origin:12px 17px;animation:pipPixel_BarChart1 1.25s ease-in-out}@keyframes pipPixel_BarChart2{21%{transform:none}34%{transform:scaleY(.2)}58%{transform:scaleY(1.07)}71%{transform:none}}.pipPixel_BarChart2{transform-origin:18px 17px;animation:pipPixel_BarChart2 1.25s ease-in-out}}"}</style><path d="M3 21H21"/><path className="pipPixel_BarChart0" d="M6 17V11"/><path className="pipPixel_BarChart1" d="M12 17V4"/><path className="pipPixel_BarChart2" d="M18 17V8"/>
          </g>
        ) : (
          <>
            <path d="M3 21H21M6 17V11M12 17V4M18 17V8"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const BarChart = BarChartIcon;
export default BarChartIcon;
