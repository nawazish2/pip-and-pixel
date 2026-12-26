"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const RefreshIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function RefreshIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Refresh0{0%{transform:rotate(0deg)}75%{transform:rotate(372deg)}100%{transform:rotate(360deg)}}.pipPixel_Refresh0{transform-origin:12px 12px;animation:pipPixel_Refresh0 1.1s ease-in-out}}"}</style><path className="pipPixel_Refresh0" d="M20 5.5V10.5H15M4 18.5V13.5H9M5.2 9.5A7.5 7.5 0 0 1 18.3 7.5L20 10.5M18.8 14.5A7.5 7.5 0 0 1 5.7 16.5L4 13.5"/>
          </g>
        ) : (
          <>
            <path d="M20 5.5V10.5H15M4 18.5V13.5H9M5.2 9.5A7.5 7.5 0 0 1 18.3 7.5L20 10.5M18.8 14.5A7.5 7.5 0 0 1 5.7 16.5L4 13.5"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Refresh = RefreshIcon;
export default RefreshIcon;
