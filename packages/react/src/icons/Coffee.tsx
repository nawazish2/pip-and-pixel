"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const CoffeeIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CoffeeIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Coffee1{43%{transform:translate(1px,-1.3px) rotate(18deg);opacity:.1}70%{transform:translateY(.4px)}}.pipPixel_Coffee1{transform-origin:8px 5px;animation:pipPixel_Coffee1 1.25s ease-in-out}@keyframes pipPixel_Coffee2{22%{transform:none}63%{transform:translate(1px,-1.5px) rotate(15deg);opacity:.15}}.pipPixel_Coffee2{transform-origin:12px 5px;animation:pipPixel_Coffee2 1.25s ease-in-out}}"}</style><path d="M3 9.5Q10 10.2 16.5 9L16 12Q15.5 17.5 10 17.5Q4 17.5 3 9.5ZM16.5 9.5Q21 8 21 11.5Q21 15 15.5 15M3.5 20.5Q10.5 22 18 20"/><path className="pipPixel_Coffee1" d="M7.5 6.5C5.5 4.5 9.5 4 8 2.5"/><path className="pipPixel_Coffee2" d="M12 6Q10.5 5 13 3"/>
          </g>
        ) : (
          <>
            <path d="M3 9.5Q10 10.2 16.5 9L16 12Q15.5 17.5 10 17.5Q4 17.5 3 9.5ZM16.5 9.5Q21 8 21 11.5Q21 15 15.5 15M3.5 20.5Q10.5 22 18 20"/><path d="M7.5 6.5C5.5 4.5 9.5 4 8 2.5"/><path d="M12 6Q10.5 5 13 3"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Coffee = CoffeeIcon;
export default CoffeeIcon;
