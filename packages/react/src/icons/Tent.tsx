"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const TentIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function TentIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Tent0{45%{transform:scaleX(1.44)}72%{transform:scaleX(.95)}}.pipPixel_Tent0{transform-origin:12px 20px;animation:pipPixel_Tent0 1.25s ease-in-out}}"}</style><path d="M3 20L14 3"/><path d="M21 20L10 3"/><path d="M2 20H22"/><path className="pipPixel_Tent0" d="M8 20L12 13L16 20"/>
          </g>
        ) : (
          <>
            <path d="M3 20L14 3M21 20L10 3M2 20H22M8 20L12 13L16 20"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Tent = TentIcon;
export default TentIcon;
