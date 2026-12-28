"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const LittleWhaleIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function LittleWhaleIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_LittleWhale1{0%,65%{transform:scale(.25);opacity:0}25%,88%{transform:scale(1.1);opacity:1}}.pipPixel_LittleWhale1{transform-origin:11px 6px;animation:pipPixel_LittleWhale1 1.2s ease-in-out}}"}</style><path d="M2 15Q2 9 9 9Q14 9 16 15Q19 15 19 12Q16 11 16 8L19 9L22 7Q23 11 20 12Q21 21 11 21Q2 21 2 15ZM7 13V14M2.5 16Q5 18 7 17"/><path className="pipPixel_LittleWhale1" d="M10 6Q9 3 6 4M12 6Q13 2 16 3"/>
          </g>
        ) : (
          <>
            <path d="M2 15Q2 9 9 9Q14 9 16 15Q19 15 19 12Q16 11 16 8L19 9L22 7Q23 11 20 12Q21 21 11 21Q2 21 2 15ZM7 13V14M2.5 16Q5 18 7 17"/><path d="M10 6Q9 3 6 4M12 6Q13 2 16 3"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const LittleWhale = LittleWhaleIcon;
export default LittleWhaleIcon;
