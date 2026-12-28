"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const CoinsIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CoinsIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Coins0{24%{transform:translateY(-2px)}40%{transform:scaleY(.93)}55%{transform:translateY(-.5px)}}.pipPixel_Coins0{transform-origin:9px 21px;animation:pipPixel_Coins0 1.2s ease-in-out}}"}</style><path className="pipPixel_Coins0" d="M3 11C3 7 16 7 16 11C16 15 3 15 3 11ZM3 11V18C3 22 16 22 16 18V11M3 14.5C3 18.5 16 18.5 16 14.5"/><path d="M9 5Q10 3 15 3Q21 3 21 6V13Q21 15 19 15M19 8L21 7M19 11.5L21 10.5"/>
          </g>
        ) : (
          <>
            <path d="M3 11C3 7 16 7 16 11C16 15 3 15 3 11ZM3 11V18C3 22 16 22 16 18V11M3 14.5C3 18.5 16 18.5 16 14.5"/><path d="M9 5Q10 3 15 3Q21 3 21 6V13Q21 15 19 15M19 8L21 7M19 11.5L21 10.5"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Coins = CoinsIcon;
export default CoinsIcon;
