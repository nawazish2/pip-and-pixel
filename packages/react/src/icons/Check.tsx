"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const CheckIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CheckIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Check0{0%{stroke-dashoffset:28}65%{stroke-dashoffset:0;transform:scale(1.06)}100%{stroke-dashoffset:0;transform:scale(1)}}.pipPixel_Check0{stroke-dasharray:28;transform-origin:12px 12px;animation:pipPixel_Check0 .95s ease-out}}"}</style><path className="pipPixel_Check0" d="M3.5 12L9.5 18Q10 18.5 10.5 18L21 5.5"/>
          </g>
        ) : (
          <>
            <path d="M3.5 12L9.5 18Q10 18.5 10.5 18L21 5.5"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Check = CheckIcon;
export default CheckIcon;
