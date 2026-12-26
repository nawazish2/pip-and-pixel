"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const StarIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function StarIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Star0{22%{transform:scale(1.16) rotate(-10deg)}52%{transform:scale(.95) rotate(5deg)}78%{transform:scale(1.04) rotate(-2deg)}100%{transform:none}}.pipPixel_Star0{transform-origin:12px 12px;animation:pipPixel_Star0 1.2s ease-in-out}}"}</style><path className="pipPixel_Star0" d="M12 3.2L14.7 8.8L20.8 9.6L16.3 13.9L17.4 20L12 17.1L6.6 20L7.7 13.9L3.2 9.6L9.3 8.8Z"/>
          </g>
        ) : (
          <>
            <path d="M12 3.2L14.7 8.8L20.8 9.6L16.3 13.9L17.4 20L12 17.1L6.6 20L7.7 13.9L3.2 9.6L9.3 8.8Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Star = StarIcon;
export default StarIcon;
