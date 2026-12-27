"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const PhoneIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PhoneIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Phone0{12%{transform:rotate(11deg)}23%{transform:rotate(-9deg)}34%{transform:rotate(6deg)}51%{transform:none}62%{transform:rotate(9deg)}73%{transform:rotate(-6deg)}}.pipPixel_Phone0{transform-origin:12px 12px;animation:pipPixel_Phone0 1.25s ease-in-out}}"}</style><path className="pipPixel_Phone0" d="M3 5L7 3Q8 2.5 9 5L10 8L7.5 11Q9 15 13 16.5L16 14L20 15.5Q22 16 21 18L19 21Q13 23 6 15Q1 9 3 5Z"/>
          </g>
        ) : (
          <>
            <path d="M3 5L7 3Q8 2.5 9 5L10 8L7.5 11Q9 15 13 16.5L16 14L20 15.5Q22 16 21 18L19 21Q13 23 6 15Q1 9 3 5Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Phone = PhoneIcon;
export default PhoneIcon;
