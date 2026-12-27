"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const CakeIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CakeIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Cake0{16%{transform:rotate(-7.5deg)}45%{transform:rotate(30deg)}68%{transform:rotate(-4.2deg)}86%{transform:none}}.pipPixel_Cake0{transform-origin:12px 4px;animation:pipPixel_Cake0 1.25s ease-in-out}@keyframes pipPixel_Cake1{12%{opacity:1}27%{opacity:.12}50%{opacity:1}}.pipPixel_Cake1{transform-origin:12px 12px;animation:pipPixel_Cake1 1.25s ease-in-out}}"}</style><path d="M3 21V12Q3 9 6 9H18Q21 9 21 12V21Z"/><path d="M3 13q3 5 6 0q3 5 6 0q3 5 6 0"/><path className="pipPixel_Cake1" d="M12 9V7"/><path className="pipPixel_Cake0" d="M12 4l.5-2"/>
          </g>
        ) : (
          <>
            <path d="M3 21V12Q3 9 6 9H18Q21 9 21 12V21ZM3 13q3 5 6 0q3 5 6 0q3 5 6 0M12 9V7M12 4l.5-2"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Cake = CakeIcon;
export default CakeIcon;
