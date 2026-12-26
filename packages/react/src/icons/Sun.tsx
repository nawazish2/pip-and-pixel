"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const SunIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SunIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Sun0{0%{transform:rotate(0deg)}100%{transform:rotate(45deg)}}.pipPixel_Sun0{transform-origin:12px 12px;animation:pipPixel_Sun0 1.3s ease-in-out}@keyframes pipPixel_Sun1{45%{transform:scale(1.08)}100%{transform:scale(1)}}.pipPixel_Sun1{transform-origin:12px 12px;animation:pipPixel_Sun1 1.3s ease-in-out}}"}</style><path className="pipPixel_Sun1" d="M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0Z"/><path className="pipPixel_Sun0" d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>
          </g>
        ) : (
          <>
            <path d="M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0ZM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Sun = SunIcon;
export default SunIcon;
