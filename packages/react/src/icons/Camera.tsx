"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const CameraIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CameraIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Camera1{22%{transform:scale(1.06)}33%{transform:scaleY(.08)}50%{transform:scale(1.12)}}.pipPixel_Camera1{transform-origin:12px 13px;animation:pipPixel_Camera1 1.25s ease-in-out}}"}</style><path d="M3 10Q3 7.5 5.5 7.5L7 7.4L9 4.5L14 4L16 6.6L18 6.5Q21 6.2 21 9.5V17Q21 20 18 20H6Q3 20 3 17Z"/><path className="pipPixel_Camera1" d="M15.5 13A3.5 3.5 0 1 1 8.5 13A3.5 3.5 0 1 1 15.5 13Z"/>
          </g>
        ) : (
          <>
            <path d="M3 10Q3 7.5 5.5 7.5L7 7.4L9 4.5L14 4L16 6.6L18 6.5Q21 6.2 21 9.5V17Q21 20 18 20H6Q3 20 3 17Z"/><path d="M15.5 13A3.5 3.5 0 1 1 8.5 13A3.5 3.5 0 1 1 15.5 13Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Camera = CameraIcon;
export default CameraIcon;
