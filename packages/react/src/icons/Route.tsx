"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const RouteIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function RouteIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Route0{0%{stroke-dasharray:64;stroke-dashoffset:0}14%{stroke-dasharray:64;stroke-dashoffset:64;opacity:0}15%{stroke-dasharray:64;stroke-dashoffset:64;opacity:1}59%{stroke-dasharray:64;stroke-dashoffset:0}}.pipPixel_Route0{transform-origin:12px 12px;animation:pipPixel_Route0 1.25s ease-in-out}@keyframes pipPixel_Route1{36%{transform:none}48%{transform:scale(1.04,.94)}66%{transform:translateY(-1px)}82%{transform:scale(1.03,.96)}96%{transform:none}}.pipPixel_Route1{transform-origin:19px 6px;animation:pipPixel_Route1 1.25s ease-in-out}}"}</style><path d="M2.5 18a2.5 2.5 0 1 0 5.0 0a2.5 2.5 0 1 0 -5.0 0"/><path className="pipPixel_Route1" d="M16.5 6a2.5 2.5 0 1 0 5.0 0a2.5 2.5 0 1 0 -5.0 0"/><path className="pipPixel_Route0" d="M8 18H17A3 3 0 0 0 17 12H7A3 3 0 0 1 7 6H16"/>
          </g>
        ) : (
          <>
            <path d="M2.5 18a2.5 2.5 0 1 0 5.0 0a2.5 2.5 0 1 0 -5.0 0M16.5 6a2.5 2.5 0 1 0 5.0 0a2.5 2.5 0 1 0 -5.0 0M8 18H17A3 3 0 0 0 17 12H7A3 3 0 0 1 7 6H16"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Route = RouteIcon;
export default RouteIcon;
