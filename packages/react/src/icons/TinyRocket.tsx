"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const TinyRocketIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function TinyRocketIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_TinyRocket0{20%{transform:translate(-1px,1px) scale(.94)}42%{transform:translate(1.8px,-1.8px) scale(.92)}66%{transform:translate(.7px,-.7px)}}.pipPixel_TinyRocket0{transform-origin:12px 12px;animation:pipPixel_TinyRocket0 1.25s ease-in-out}@keyframes pipPixel_TinyRocket1{18%{transform:scale(.3)}37%{transform:translate(1px,-1px) scale(1.65)}52%{transform:scale(.45)}64%{transform:scale(1.15)}}.pipPixel_TinyRocket1{transform-origin:6px 18px;animation:pipPixel_TinyRocket1 1.25s ease-in-out}}"}</style><path className="pipPixel_TinyRocket0" d="M6 13Q10 3 21 3Q21 14 11 18Z"/><path className="pipPixel_TinyRocket0" d="M8 10Q4 9 2 15L7 14"/><path className="pipPixel_TinyRocket0" d="M14 16Q15 20 9 22L10 17"/><path className="pipPixel_TinyRocket1" d="M6 18l-3 3"/><path className="pipPixel_TinyRocket0" d="M13.4 9a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0"/>
          </g>
        ) : (
          <>
            <path d="M6 13Q10 3 21 3Q21 14 11 18ZM8 10Q4 9 2 15L7 14M14 16Q15 20 9 22L10 17M6 18l-3 3M13.4 9a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const TinyRocket = TinyRocketIcon;
export default TinyRocketIcon;
