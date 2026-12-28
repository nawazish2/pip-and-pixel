"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const SunriseIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SunriseIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Sunrise1{0%{transform:scaleY(.1)}50%{transform:scaleY(1.1)}}.pipPixel_Sunrise1{transform-origin:12px 17px;animation:pipPixel_Sunrise1 1.2s ease-in-out}@keyframes pipPixel_Sunrise2{0%,24%{opacity:0;transform:scale(.7)}62%{transform:scale(1.06)}}.pipPixel_Sunrise2{transform-origin:12px 17px;animation:pipPixel_Sunrise2 1.2s ease-in-out}}"}</style><path d="M2 17H22M6 21H18"/><path className="pipPixel_Sunrise1" d="M6 17A6 6 0 0 1 18 17"/><path className="pipPixel_Sunrise2" d="M12 3V6M3 8L5 10M21 8L19 10"/>
          </g>
        ) : (
          <>
            <path d="M2 17H22M6 21H18"/><path d="M6 17A6 6 0 0 1 18 17"/><path d="M12 3V6M3 8L5 10M21 8L19 10"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Sunrise = SunriseIcon;
export default SunriseIcon;
