"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const CompassIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CompassIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Compass0{25%{transform:rotate(-32deg)}58%{transform:rotate(18deg)}82%{transform:rotate(-6deg)}100%{transform:rotate(0deg)}}.pipPixel_Compass0{transform-origin:12px 12px;animation:pipPixel_Compass0 1.3s ease-in-out}}"}</style><path d="M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0Z"/><path className="pipPixel_Compass0" d="M16 8l-2.5 5.5L8 16l2.5-5.5Z"/>
          </g>
        ) : (
          <>
            <path d="M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM16 8l-2.5 5.5L8 16l2.5-5.5Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Compass = CompassIcon;
export default CompassIcon;
