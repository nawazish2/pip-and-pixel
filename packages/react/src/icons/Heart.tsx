"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const HeartIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function HeartIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Heart0{17%{transform:scale(1.105) rotate(-4deg)}32%{transform:scale(.96)}50%{transform:scale(1.07)}72%{transform:scale(1)}}.pipPixel_Heart0{transform-origin:12px 12px;animation:pipPixel_Heart0 1.25s ease-in-out}}"}</style><path className="pipPixel_Heart0" d="M12.6 20.6C10 19 3 14.5 2.8 9.5C2.5 4 8.1 2.7 11.6 6.7C14.8 1.8 21.5 3.2 21.3 9C21.1 13.7 15.7 18.2 12.6 20.6Z"/>
          </g>
        ) : (
          <>
            <path d="M12.6 20.6C10 19 3 14.5 2.8 9.5C2.5 4 8.1 2.7 11.6 6.7C14.8 1.8 21.5 3.2 21.3 9C21.1 13.7 15.7 18.2 12.6 20.6Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Heart = HeartIcon;
export default HeartIcon;
